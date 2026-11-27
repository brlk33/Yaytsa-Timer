//go:build windows

package main

import (
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"sync"
	"syscall"
	"time"
	"unsafe"

	"golang.org/x/sys/windows"
)

/* ---------------- Focus: sites closed while you work ----------------
   The page decides when (timer, schedule, by hand) and sends the list; here it is enforced twice:
   1. the hosts file points the sites at 0.0.0.0, so no browser opens them (Windows asks once for
      the right to change that file: our elevated copy grants it to this user only);
   2. a watcher looks at the window in front: a browser tab whose title names a blocked site gets
      Ctrl+W (that covers tabs that were open before, and connections a browser keeps alive),
      a blocked program is minimised. */

const (
	focusBegin = "# >>> Yaytsa Timer focus (added by the timer, removed when the block ends)"
	focusEnd   = "# <<< Yaytsa Timer focus"
)

var (
	focusMu      sync.Mutex
	focusOn      bool
	focusDomains []string
	focusTitles  []string
	focusExes    map[string]bool
	focusLast    = "?" // hosts section as last written ("?" = not looked yet: the first call cleans up after a crash)
	focusKeep    bool  // strict mode: the block outlives quitting the app
	focusWatchOn bool

	dnsapi                  = windows.NewLazySystemDLL("dnsapi.dll")
	pDnsFlushResolverCache  = dnsapi.NewProc("DnsFlushResolverCache")
	pKeybdEvent             = user32.NewProc("keybd_event")
	pGetWindowTextW         = user32.NewProc("GetWindowTextW")
	focusBrowsers           = map[string]bool{"chrome.exe": true, "msedge.exe": true, "firefox.exe": true, "opera.exe": true, "brave.exe": true, "vivaldi.exe": true, "browser.exe": true, "arc.exe": true, "chromium.exe": true, "librewolf.exe": true, "waterfox.exe": true, "zen.exe": true, "floorp.exe": true, "thorium.exe": true, "yandex.exe": true}
)

func hostsPath() string {
	root := os.Getenv("SystemRoot")
	if root == "" {
		root = `C:\Windows`
	}
	return filepath.Join(root, "System32", "drivers", "etc", "hosts")
}

// The hosts file without our section.
func hostsWithout(b string) string {
	lines := strings.Split(strings.ReplaceAll(b, "\r\n", "\n"), "\n")
	out := make([]string, 0, len(lines))
	skip := false
	for _, l := range lines {
		t := strings.TrimSpace(l)
		if t == focusBegin {
			skip = true
			continue
		}
		if skip {
			if t == focusEnd {
				skip = false
			}
			continue
		}
		out = append(out, l)
	}
	for len(out) > 0 && strings.TrimSpace(out[len(out)-1]) == "" {
		out = out[:len(out)-1]
	}
	return strings.Join(out, "\r\n")
}

func validHost(d string) bool {
	if d == "" || len(d) > 253 || !strings.Contains(d, ".") {
		return false
	}
	for _, r := range d {
		if !(r >= 'a' && r <= 'z' || r >= '0' && r <= '9' || r == '-' || r == '.') {
			return false
		}
	}
	return true
}

// writeHosts puts our section in (or takes it out when domains is empty). "ok", "denied" or "error".
func writeHosts(domains []string) string {
	section := ""
	if len(domains) > 0 {
		var sb strings.Builder
		sb.WriteString(focusBegin + "\r\n")
		for _, d := range domains {
			sb.WriteString("0.0.0.0 " + d + "\r\n:: " + d + "\r\n")
		}
		sb.WriteString(focusEnd + "\r\n")
		section = sb.String()
	}
	if section == focusLast {
		return "ok"
	}
	p := hostsPath()
	b, err := os.ReadFile(p)
	if err != nil {
		return "error"
	}
	text := hostsWithout(string(b))
	if section != "" {
		text += "\r\n\r\n" + section
	} else {
		text += "\r\n"
	}
	if text == string(b) {
		focusLast = section
		return "ok"
	}
	f, err := os.OpenFile(p, os.O_WRONLY|os.O_TRUNC, 0)
	if err != nil {
		if os.IsPermission(err) {
			return "denied"
		}
		logf("focus hosts: %v", err)
		return "error"
	}
	_, err = f.WriteString(text)
	f.Close()
	if err != nil {
		logf("focus hosts write: %v", err)
		return "error"
	}
	focusLast = section
	pDnsFlushResolverCache.Call()
	logf("focus hosts: %d sites", len(domains))
	return "ok"
}

// hostsWritable: whether we may change the hosts file (checked without changing it).
func hostsWritable() bool {
	f, err := os.OpenFile(hostsPath(), os.O_WRONLY, 0)
	if err != nil {
		return false
	}
	f.Close()
	return true
}

type focusReq struct {
	On      bool     `json:"on"`
	Keep    bool     `json:"keep"`
	Domains []string `json:"domains"`
	Titles  []string `json:"titles"`
	Exes    []string `json:"exes"`
}

// setFocus is called by the page whenever the block starts, ends or its list changes.
func setFocus(r focusReq) map[string]any {
	focusMu.Lock()
	focusOn = r.On
	focusKeep = r.On && r.Keep
	focusDomains = focusDomains[:0]
	for _, d := range r.Domains {
		d = strings.ToLower(strings.TrimSpace(d))
		if validHost(d) {
			focusDomains = append(focusDomains, d)
		}
	}
	focusTitles = focusTitles[:0]
	for _, t := range r.Titles {
		if t = strings.ToLower(strings.TrimSpace(t)); len([]rune(t)) >= 2 {
			focusTitles = append(focusTitles, t)
		}
	}
	focusExes = map[string]bool{}
	for _, e := range r.Exes {
		focusExes[strings.ToLower(strings.TrimSpace(e))] = true
	}
	var want []string
	if focusOn {
		want = append(want, focusDomains...)
	}
	res := writeHosts(want)
	writePolicies(want)
	startWatch := focusOn && !focusWatchOn
	if startWatch {
		focusWatchOn = true
	}
	focusMu.Unlock()
	if startWatch {
		go focusWatch()
	}
	return map[string]any{"hosts": res, "writable": res == "ok" || hostsWritable()}
}

// Ask Windows once (UAC) to let this user change the hosts file: our own exe, elevated, runs icacls.
func focusGrant() {
	tok := windows.GetCurrentProcessToken()
	u, err := tok.GetTokenUser()
	if err != nil {
		emit("focus-perm", false)
		return
	}
	sid := u.User.Sid.String()
	exe, _ := os.Executable()
	verb, _ := windows.UTF16PtrFromString("runas")
	file, _ := windows.UTF16PtrFromString(exe)
	args, _ := windows.UTF16PtrFromString("--grant-hosts " + sid)
	if err := windows.ShellExecute(0, verb, file, args, nil, 0); err != nil {
		logf("focus grant: %v", err) // the user said no
		emit("focus-perm", false)
		return
	}
	go func() {
		for i := 0; i < 120; i++ {
			time.Sleep(500 * time.Millisecond)
			if hostsWritable() {
				focusMu.Lock()
				focusLast = "-" // write again now that we may
				var want []string
				if focusOn {
					want = append(want, focusDomains...)
				}
				writeHosts(want)
				focusMu.Unlock()
				dispatch(func() { emit("focus-perm", true) })
				return
			}
		}
		dispatch(func() { emit("focus-perm", false) })
	}()
}

// Runs in the elevated copy: modify rights on the hosts file for one user SID, nothing else.
func grantHostsMain(sid string) {
	if _, err := windows.StringToSid(sid); err != nil {
		os.Exit(2)
	}
	cmd := exec.Command(filepath.Join(os.Getenv("SystemRoot"), "System32", "icacls.exe"), hostsPath(), "/grant", "*"+sid+":(M)")
	cmd.SysProcAttr = &syscall.SysProcAttr{HideWindow: true}
	if cmd.Run() != nil {
		os.Exit(1)
	}
	os.Exit(0)
}

// Uninstall (or a manual "--unblock"): take our lines out of hosts.
func unblockMain() {
	writeHosts(nil)
	writePolicies(nil)
	os.Exit(0)
}

func windowTitle(h uintptr) string {
	n, _, _ := pGetWindowTextLength.Call(h)
	if n == 0 {
		return ""
	}
	buf := make([]uint16, n+1)
	pGetWindowTextW.Call(h, uintptr(unsafe.Pointer(&buf[0])), n+1)
	return windows.UTF16ToString(buf)
}

func pressCtrlW() {
	const vkControl, vkW, up = 0x11, 0x57, 0x2
	pKeybdEvent.Call(vkControl, 0, 0, 0)
	pKeybdEvent.Call(vkW, 0, 0, 0)
	pKeybdEvent.Call(vkW, 0, up, 0)
	pKeybdEvent.Call(vkControl, 0, up, 0)
}

// Looks at the window in front once a second while the block lasts.
func focusWatch() {
	defer guard("focusWatch")
	names := map[uint32]string{}
	for {
		time.Sleep(time.Second)
		focusMu.Lock()
		on, titles, exes := focusOn, focusTitles, focusExes
		if !on {
			focusWatchOn = false
			focusMu.Unlock()
			return
		}
		focusMu.Unlock()
		h, _, _ := pGetForegroundWindow.Call()
		if h == 0 || h == mainHwnd || h == alertHwnd {
			continue
		}
		var pid uint32
		windows.GetWindowThreadProcessId(windows.HWND(h), &pid)
		exe, ok := names[pid]
		if !ok {
			exe = strings.ToLower(filepath.Base(processPath(pid)))
			names[pid] = exe
		}
		if exes[exe] {
			showWindow(h, 6) // SW_MINIMIZE
			hit := exe
			dispatch(func() { emit("focus-hit", hit) })
			time.Sleep(1500 * time.Millisecond)
			continue
		}
		if !focusBrowsers[exe] {
			continue
		}
		title := strings.ToLower(windowTitle(h))
		for _, t := range titles {
			if strings.Contains(title, t) {
				pressCtrlW()
				hit := t
				dispatch(func() { emit("focus-hit", hit) })
				time.Sleep(1500 * time.Millisecond)
				break
			}
		}
	}
}

// On a normal exit the sites open again, unless the block is strict.
func focusQuit() {
	focusMu.Lock()
	defer focusMu.Unlock()
	if focusOn && !focusKeep {
		writeHosts(nil)
		writePolicies(nil)
	}
}
