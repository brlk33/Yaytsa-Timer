//go:build windows

package main

import (
	"runtime"
	"strings"
	"sync"
	"time"
	"unsafe"

	"golang.org/x/sys/windows"
)

/* ---------------- Focus: blocked programs (Telegram, Discord) are not let open at all ----------------
   Minimising the window was not enough: the program stayed open for a second or two and, from
   the tray, kept showing who wrote. Now a blocked program is closed outright, two ways at once:
   1. a WinEvent hook hears every new window the moment it is created or shown: the window is
      hidden before it paints, and its process is ended;
   2. a scan of the running processes several times a second ends a blocked program that has no
      window yet, or runs in the tray only (so its notifications stop too).
   Only names from the Focus list are touched, and never Windows itself or a browser. */

var (
	blockMu   sync.Mutex
	blockExes map[string]bool // nil or empty: nothing is blocked
	blockOn   bool            // the scan and the hook are running
	blockTid  uint32          // the hook thread, to stop it
	blockHit  = map[string]time.Time{}

	pidExeMu sync.Mutex
	pidExe   = map[uint32]string{}

	pSetWinEventHook   = user32.NewProc("SetWinEventHook")
	pUnhookWinEvent    = user32.NewProc("UnhookWinEvent")
	pPostThreadMessage = user32.NewProc("PostThreadMessageW")
	winEventCb         = windows.NewCallback(onWinEvent)

	// never ended, whatever the synced list says
	blockNever = map[string]bool{"explorer.exe": true, "svchost.exe": true, "csrss.exe": true, "winlogon.exe": true,
		"lsass.exe": true, "services.exe": true, "smss.exe": true, "wininit.exe": true, "dwm.exe": true, "sihost.exe": true,
		"conhost.exe": true, "taskmgr.exe": true, "yaytsatimer.exe": true, "msedgewebview2.exe": true, "searchhost.exe": true,
		"startmenuexperiencehost.exe": true, "shellexperiencehost.exe": true, "textinputhost.exe": true, "ctfmon.exe": true}
)

// blockable: a plain "name.exe" that is safe to end.
func blockable(exe string) bool {
	if !strings.HasSuffix(exe, ".exe") || len(exe) < 5 || strings.ContainsAny(exe, `\/:`) {
		return false
	}
	return !blockNever[exe] && !focusBrowsers[exe]
}

// setBlockedApps is called with the programs to keep closed (empty: none).
func setBlockedApps(exes map[string]bool) {
	want := map[string]bool{}
	for e, on := range exes {
		if on && blockable(e) {
			want[e] = true
		}
	}
	blockMu.Lock()
	defer blockMu.Unlock()
	blockExes = want
	if len(want) > 0 && !blockOn {
		blockOn = true
		go blockScan()
		go blockHook()
	}
	if len(want) == 0 && blockOn {
		blockOn = false // the scan sees it and stops
		if blockTid != 0 {
			pPostThreadMessage.Call(uintptr(blockTid), 0x0012, 0, 0) // WM_QUIT ends the hook thread
			blockTid = 0
		}
	}
}

func isBlockedExe(exe string) bool {
	blockMu.Lock()
	defer blockMu.Unlock()
	return blockExes[exe]
}

func exeOfPid(pid uint32) string {
	pidExeMu.Lock()
	exe, ok := pidExe[pid]
	pidExeMu.Unlock()
	if ok {
		return exe
	}
	if p := processPath(pid); p != "" {
		exe = strings.ToLower(p[strings.LastIndexAny(p, `\/`)+1:])
	}
	pidExeMu.Lock()
	pidExe[pid] = exe
	pidExeMu.Unlock()
	return exe
}

// endProcess closes a blocked program and tells the page (at most once in a few seconds per program).
func endProcess(pid uint32, exe string) {
	if pid == 0 || pid == uint32(windows.GetCurrentProcessId()) {
		return
	}
	h, err := windows.OpenProcess(windows.PROCESS_TERMINATE, false, pid)
	if err != nil {
		return
	}
	err = windows.TerminateProcess(h, 1)
	windows.CloseHandle(h)
	if err != nil {
		return
	}
	blockMu.Lock()
	quiet := time.Since(blockHit[exe]) < 4*time.Second
	blockHit[exe] = time.Now()
	blockMu.Unlock()
	if !quiet {
		logf("focus: closed %s", exe)
		dispatch(func() { emit("focus-hit", exe) })
	}
}

// The scan: every 250 ms while something is blocked.
func blockScan() {
	defer guard("blockScan")
	for i := 0; ; i++ {
		blockMu.Lock()
		on, want := blockOn, blockExes
		blockMu.Unlock()
		if !on {
			return
		}
		for pid, exe := range runningExes() {
			if want[exe] {
				endProcess(pid, exe)
			}
		}
		if i%120 == 0 { // pids get reused: forget the names now and then
			pidExeMu.Lock()
			pidExe = map[uint32]string{}
			pidExeMu.Unlock()
		}
		time.Sleep(250 * time.Millisecond)
	}
}

// The hook: a thread of its own with a message loop, as out-of-context WinEvent hooks need.
func blockHook() {
	defer guard("blockHook")
	runtime.LockOSThread()
	defer runtime.UnlockOSThread()
	const outOfContext, skipOwnProcess = 0x0000, 0x0002
	const evForeground, evCreate, evShow = 0x0003, 0x8000, 0x8002
	h1, _, _ := pSetWinEventHook.Call(evCreate, evShow, 0, winEventCb, 0, 0, outOfContext|skipOwnProcess)
	h2, _, _ := pSetWinEventHook.Call(evForeground, evForeground, 0, winEventCb, 0, 0, outOfContext|skipOwnProcess)
	blockMu.Lock()
	if !blockOn { // turned off already
		blockMu.Unlock()
		pUnhookWinEvent.Call(h1)
		pUnhookWinEvent.Call(h2)
		return
	}
	blockTid = windows.GetCurrentThreadId()
	blockMu.Unlock()
	var m msgT
	for {
		r, _, _ := pGetMessageW.Call(uintptr(unsafe.Pointer(&m)), 0, 0, 0)
		if int32(r) <= 0 {
			break
		}
		pTranslateMessage.Call(uintptr(unsafe.Pointer(&m)))
		pDispatchMessageW.Call(uintptr(unsafe.Pointer(&m)))
	}
	pUnhookWinEvent.Call(h1)
	pUnhookWinEvent.Call(h2)
}

func onWinEvent(hook, event, hwnd, idObject, idChild, thread, ms uintptr) uintptr {
	if hwnd == 0 || int32(idObject) != 0 || int32(idChild) != 0 { // windows only, not their parts
		return 0
	}
	var pid uint32
	windows.GetWindowThreadProcessId(windows.HWND(hwnd), &pid)
	if pid == 0 {
		return 0
	}
	exe := exeOfPid(pid)
	if exe == "" || !isBlockedExe(exe) {
		return 0
	}
	showWindow(hwnd, 0) // SW_HIDE: not a single frame on screen
	endProcess(pid, exe)
	return 0
}
