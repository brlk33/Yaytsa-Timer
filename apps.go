//go:build windows

package main

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"sort"
	"strings"
	"sync"
	"time"
	"unsafe"

	"golang.org/x/sys/windows"
	"golang.org/x/sys/windows/registry"
)

/*
App time tracking, Steam-style: for every program the user picked we count
  run    — seconds the program was open (any process with that exe name exists),
  active — seconds its window was in the foreground while the user was at the PC.
Stored per local day in %APPDATA%\YaytsaTimer\apps.json (owned by this file only,
so it never races with the page's data.json writes).
*/

type appInfo struct {
	Exe  string `json:"exe"` // lower-case base name, e.g. "afterfx.exe"
	Name string `json:"name"`
	Path string `json:"path"`
	Icon string `json:"icon,omitempty"` // filled for the page only, never saved
	// when the user added it, ms (0 in lists from before 2.24): settles add/remove between PCs
	Added int64 `json:"added,omitempty"`
}

type appTimes struct {
	Run    float64 `json:"run"`
	Active float64 `json:"active"`
	// the same split by hour of the day (24 slots), for the hour-by-hour chart; empty in older days
	HRun []float64 `json:"hr,omitempty"`
	HAct []float64 `json:"ha,omitempty"`
	// and by 10 minutes (144 slots), for a closer look at today
	MRun []float64 `json:"mr,omitempty"`
	MAct []float64 `json:"ma,omitempty"`
	// Intervals of active use in local seconds since midnight (end excluded).
	Activity      [][2]int `json:"activity,omitempty"`
	ActivitySince *int     `json:"activitySince,omitempty"`
}

func (t *appTimes) addActivity(start, end int) {
	if end <= start {
		return
	}
	if n := len(t.Activity); n > 0 {
		last := &t.Activity[n-1]
		if start >= last[0] && start <= last[1] {
			last[1] = max(last[1], end)
			return
		}
	}
	t.Activity = append(t.Activity, [2]int{start, end})
}

// addHour puts dt seconds into slot h, growing the slices on first use.
func (t *appTimes) addHour(h int, run, act float64) {
	if len(t.HRun) != 24 {
		t.HRun = make([]float64, 24)
	}
	if len(t.HAct) != 24 {
		t.HAct = make([]float64, 24)
	}
	t.HRun[h] += run
	t.HAct[h] += act
}

// addSlot puts dt seconds into the 10-minute slot s (0..143).
func (t *appTimes) addSlot(s int, run, act float64) {
	if len(t.MRun) != 144 {
		t.MRun = make([]float64, 144)
	}
	if len(t.MAct) != 144 {
		t.MAct = make([]float64, 144)
	}
	t.MRun[s] += run
	t.MAct[s] += act
}

type appsStore struct {
	Tracked []appInfo                       `json:"tracked"`
	Days    map[string]map[string]*appTimes `json:"days"`
	Removed map[string]int64                `json:"removed,omitempty"` // exe -> when it was removed, ms
}

const (
	appTick     = 5 * time.Second
	appIdleSecs = 5 * 60
)

var (
	apps      = appsStore{Days: map[string]map[string]*appTimes{}}
	appsMu    sync.Mutex
	appsDirty bool
	appsLast  string // exe names running at the last sample, for the UI

	// a run of work in one tracked program: active seconds, gaps under two minutes do not break it
	streakExe  string
	streakPID  uint32
	streakSec  float64
	streakLast time.Time

	pGetForegroundWindow = user32.NewProc("GetForegroundWindow")
	pGetLastInputInfo    = user32.NewProc("GetLastInputInfo")
	pGetWindow           = user32.NewProc("GetWindow")
	pGetWindowLongPtrW   = user32.NewProc("GetWindowLongPtrW")
	pGetWindowTextLength = user32.NewProc("GetWindowTextLengthW")
	pGetTickCount        = kernel32.NewProc("GetTickCount")
	pDwmGetWindowAttr    = dwmapi.NewProc("DwmGetWindowAttribute")
)

func appsFile() string { return filepath.Join(dataDir(), "apps.json") }

func loadApps() {
	appsMu.Lock()
	defer appsMu.Unlock()
	b, err := os.ReadFile(appsFile())
	if err != nil {
		return
	}
	var s appsStore
	if json.Unmarshal(b, &s) == nil {
		if s.Days == nil {
			s.Days = map[string]map[string]*appTimes{}
		}
		apps = s
	}
}

func saveApps() {
	appsMu.Lock()
	if !appsDirty {
		appsMu.Unlock()
		return
	}
	b, err := json.Marshal(apps)
	appsDirty = false
	appsMu.Unlock()
	if err != nil {
		return
	}
	_ = writeFileSync(appsFile(), b)
}

func dayKeyOf(t time.Time) string { return t.Format("2006-01-02") }

/* ---------------- sampling ---------------- */

// runningExes maps pid -> lower-case exe base name for all processes.
func runningExes() map[uint32]string {
	out := map[uint32]string{}
	snap, err := windows.CreateToolhelp32Snapshot(windows.TH32CS_SNAPPROCESS, 0)
	if err != nil {
		return out
	}
	defer windows.CloseHandle(snap)
	var e windows.ProcessEntry32
	e.Size = uint32(unsafe.Sizeof(e))
	for err = windows.Process32First(snap, &e); err == nil; err = windows.Process32Next(snap, &e) {
		out[e.ProcessID] = strings.ToLower(windows.UTF16ToString(e.ExeFile[:]))
	}
	return out
}

func foregroundPid() uint32 {
	h, _, _ := pGetForegroundWindow.Call()
	if h == 0 {
		return 0
	}
	var pid uint32
	windows.GetWindowThreadProcessId(windows.HWND(h), &pid)
	return pid
}

func idleSeconds() uint32 {
	var li struct{ Size, Time uint32 }
	li.Size = 8
	if r, _, _ := pGetLastInputInfo.Call(uintptr(unsafe.Pointer(&li))); r == 0 {
		return 0
	}
	now, _, _ := pGetTickCount.Call()
	return (uint32(now) - li.Time) / 1000
}

func sampleApps(dt float64) {
	appsMu.Lock()
	n := len(apps.Tracked)
	appsMu.Unlock()
	if n == 0 {
		return
	}
	procs := runningExes()
	running := map[string]bool{}
	for _, exe := range procs {
		running[exe] = true
	}
	pid := foregroundPid()
	fg := procs[pid]
	away := idleSeconds() >= appIdleSecs

	appsMu.Lock()
	defer appsMu.Unlock()
	nowT := time.Now()
	hour := nowT.Hour()
	endSecond := hour*3600 + nowT.Minute()*60 + nowT.Second()
	startSecond := max(0, endSecond-int(dt+0.5))
	slot := hour*6 + nowT.Minute()/10
	day := dayKeyOf(nowT)
	d := apps.Days[day]
	if d == nil {
		d = map[string]*appTimes{}
		apps.Days[day] = d
	}
	var names []string
	for i, a := range apps.Tracked {
		if !running[a.Exe] {
			continue
		}
		// a program that updated itself may have moved (Claude, Store apps): follow it, so its icon stays
		if _, err := os.Stat(a.Path); a.Path == "" || err != nil {
			for pid, exe := range procs {
				if exe == a.Exe {
					if p := processPath(pid); p != "" {
						apps.Tracked[i].Path = p
						appsDirty = true
					}
					break
				}
			}
		}
		names = append(names, a.Exe)
		t := d[a.Exe]
		if t == nil {
			t = &appTimes{}
			d[a.Exe] = t
		}
		if t.ActivitySince == nil {
			// Empty days have no legacy activity to reconstruct.
			since := 0
			if t.Active > 0 {
				since = startSecond
			}
			t.ActivitySince = &since
		}
		t.Run += dt
		act := 0.0
		if fg == a.Exe && !away {
			t.Active += dt
			act = dt
			t.addActivity(startSecond, endSecond)
		}
		t.addHour(hour, dt, act)
		t.addSlot(slot, dt, act)
		appsDirty = true
	}
	if fg != "" && !away && running[fg] && isTracked(fg) {
		if fg != streakExe || nowT.Sub(streakLast) > 2*time.Minute {
			streakExe, streakSec = fg, 0
		}
		streakSec += dt
		streakLast = nowT
		streakPID = pid
	}
	appsLast = strings.Join(names, "|")
}

// The program you are working in right now and for how long (for "start the timer?"); nothing if idle
func appsNow() map[string]any {
	pid := foregroundPid()
	appsMu.Lock()
	defer appsMu.Unlock()
	if pid == 0 || pid != streakPID || streakExe == "" || !isTracked(streakExe) ||
		time.Since(streakLast) > 2*appTick || idleSeconds() >= appIdleSecs {
		return map[string]any{"streak": 0}
	}
	name := streakExe
	for _, a := range apps.Tracked {
		if a.Exe == streakExe && a.Name != "" {
			name = a.Name
		}
	}
	return map[string]any{"exe": streakExe, "name": name, "streak": int(streakSec), "since": streakLast.Add(-time.Duration(streakSec) * time.Second).UnixMilli()}
}

func isTracked(exe string) bool {
	for _, a := range apps.Tracked {
		if a.Exe == exe {
			return true
		}
	}
	return false
}

func appTrackLoop() {
	defer guard("apps")
	last := time.Now()
	lastSave := last
	for {
		time.Sleep(appTick)
		now := time.Now()
		dt := now.Sub(last)
		last = now
		if dt > 3*appTick { // sleep / hibernation: don't count the gap
			dt = appTick
		}
		sampleApps(dt.Seconds())
		// every 30 s: program time to disk and a sign of life (see crash.go)
		if now.Sub(lastSave) >= 30*time.Second {
			saveApps()
			heartbeat()
			lastSave = now
		}
	}
}

/* ---------------- bridge ---------------- */

type appStat struct {
	appInfo
	Running bool       `json:"running"`
	Today   appTimes   `json:"today"`
	Week    appTimes   `json:"week"`
	Month   appTimes   `json:"month"`
	Quarter appTimes   `json:"quarter"` // last 90 days
	Total   appTimes   `json:"total"`
	Days    int        `json:"days"`   // days with any use
	Recent  []dayTimes `json:"recent"` // the last 90 days, oldest first (for the detail card)
	// today hour by hour, seconds: open and active (24 slots each)
	HoursRun    []int `json:"hoursRun"`
	HoursActive []int `json:"hoursActive"`
	// today by 10 minutes, seconds (144 slots each)
	SlotsRun        []int         `json:"slotsRun"`
	SlotsActive     []int         `json:"slotsActive"`
	Activity        [][2]int      `json:"activity,omitempty"`
	ActivitySince   *int          `json:"activitySince,omitempty"`
	ActivityDay     string        `json:"activityDay"`
	ActivityHistory []activityDay `json:"activityHistory,omitempty"`
}

type dayTimes struct {
	Day    string  `json:"day"`
	Run    float64 `json:"run"`
	Active float64 `json:"active"`
}

type activityDay struct {
	Day           string    `json:"day"`
	Run           float64   `json:"run,omitempty"`
	Open          [][2]int  `json:"open,omitempty"`      // when it was open, local seconds
	OpenRough     bool      `json:"openRough,omitempty"` // known by the hour only
	Active        float64   `json:"active"`
	Activity      [][2]int  `json:"activity,omitempty"`
	ActivitySince *int      `json:"activitySince,omitempty"`
	HoursActive   []float64 `json:"hoursActive,omitempty"`
	SlotsActive   []float64 `json:"slotsActive,omitempty"`
}

// openRanges turns "seconds open in every 10 minutes (or hour)" into ranges: full pieces join, a part of a
// piece leans towards its neighbour. The page and the Mac do the same (openRanges in web/programs.js).
func openRanges(t *appTimes) (out [][2]int, rough bool) {
	v, step := t.MRun, 600
	if len(v) != 144 {
		v, step = t.HRun, 3600
	}
	for i := range v {
		n, at := int(v[i]+0.5), i*step
		if n <= 0 {
			continue
		}
		if v[i] >= float64(step)*0.98 {
			n = step
		}
		if n < step && (i == 0 || v[i-1] < 0.5) && i+1 < len(v) && v[i+1] >= 0.5 {
			at += step - n
		}
		if k := len(out); k > 0 && out[k-1][1] == at {
			out[k-1][1] = at + n
		} else {
			out = append(out, [2]int{at, at + n})
		}
	}
	return out, step == 3600 && len(out) > 0
}

func activitySnapshot(day string, t *appTimes) activityDay {
	open, rough := openRanges(t)
	d := activityDay{Day: day, Run: t.Run, Open: open, OpenRough: rough, Active: t.Active, Activity: append([][2]int(nil), t.Activity...), ActivitySince: t.ActivitySince}
	if t.Active > 0 && (t.ActivitySince == nil || *t.ActivitySince > 0) {
		// Keep the finer legacy bins when present. They predate exact intervals.
		if len(t.MAct) == 144 {
			d.SlotsActive = append([]float64(nil), t.MAct...)
		} else {
			d.HoursActive = append([]float64(nil), t.HAct...)
		}
	}
	return d
}

func appsStats() []appStat {
	appsMu.Lock()
	defer appsMu.Unlock()
	now := time.Now()
	today := dayKeyOf(now)
	weekFrom := dayKeyOf(now.AddDate(0, 0, -6))
	monthFrom := dayKeyOf(now.AddDate(0, 0, -29))
	quarterFrom := dayKeyOf(now.AddDate(0, 0, -89))
	running := map[string]bool{}
	for _, e := range strings.Split(appsLast, "|") {
		running[e] = true
	}
	out := make([]appStat, 0, len(apps.Tracked))
	for _, a := range apps.Tracked {
		s := appStat{appInfo: a, Running: running[a.Exe], ActivityDay: today}
		s.HoursRun, s.HoursActive = make([]int, 24), make([]int, 24)
		if t := apps.Days[today][a.Exe]; t != nil {
			s.Activity = append([][2]int(nil), t.Activity...)
			if t.ActivitySince != nil {
				since := *t.ActivitySince
				s.ActivitySince = &since
			}
			for h := 0; h < 24; h++ {
				if h < len(t.HRun) {
					s.HoursRun[h] = int(t.HRun[h] + 0.5)
				}
				if h < len(t.HAct) {
					s.HoursActive[h] = int(t.HAct[h] + 0.5)
				}
			}
			if len(t.MAct) == 144 {
				s.SlotsRun, s.SlotsActive = make([]int, 144), make([]int, 144)
				for i := 0; i < 144; i++ {
					s.SlotsRun[i] = int(t.MRun[i] + 0.5)
					s.SlotsActive[i] = int(t.MAct[i] + 0.5)
				}
			}
		}
		s.Icon = appIconFor(a)
		for day, m := range apps.Days {
			t := m[a.Exe]
			if t == nil {
				continue
			}
			add := func(x *appTimes) { x.Run += t.Run; x.Active += t.Active }
			add(&s.Total)
			if t.Run >= 60 {
				s.Days++
			}
			if day >= quarterFrom {
				add(&s.Quarter)
			}
			if day >= monthFrom {
				add(&s.Month)
			}
			if day >= weekFrom {
				add(&s.Week)
			}
			if day == today {
				add(&s.Today)
			} else {
				s.ActivityHistory = append(s.ActivityHistory, activitySnapshot(day, t))
			}
		}
		sort.Slice(s.ActivityHistory, func(i, j int) bool { return s.ActivityHistory[i].Day < s.ActivityHistory[j].Day })
		for i := 89; i >= 0; i-- {
			day := dayKeyOf(now.AddDate(0, 0, -i))
			d := dayTimes{Day: day}
			if t := apps.Days[day][a.Exe]; t != nil {
				d.Run, d.Active = t.Run, t.Active
			}
			s.Recent = append(s.Recent, d)
		}
		out = append(out, s)
	}
	return out
}

func trackApp(a appInfo) {
	a.Exe = strings.ToLower(filepath.Base(a.Exe))
	a.Icon = ""
	if a.Exe == "" || a.Exe == "." {
		return
	}
	if a.Name == "" {
		a.Name = strings.TrimSuffix(a.Exe, ".exe")
	}
	appsMu.Lock()
	for _, t := range apps.Tracked {
		if t.Exe == a.Exe {
			appsMu.Unlock()
			return
		}
	}
	a.Added = time.Now().UnixMilli()
	delete(apps.Removed, a.Exe)
	apps.Tracked = append(apps.Tracked, a)
	appsDirty = true
	appsMu.Unlock()
	saveApps()
	go sampleApps(0) // refresh "running" right away
}

// untrackApp stops tracking; the history stays, so adding it back restores the hours.
func untrackApp(exe string) {
	appsMu.Lock()
	kept := apps.Tracked[:0]
	for _, t := range apps.Tracked {
		if t.Exe != exe {
			kept = append(kept, t)
		}
	}
	apps.Tracked = kept
	if apps.Removed == nil {
		apps.Removed = map[string]int64{}
	}
	apps.Removed[exe] = time.Now().UnixMilli()
	appsDirty = true
	appsMu.Unlock()
	saveApps()
}

/* ---------------- candidates: programs with a window open now ---------------- */

var (
	enumCb    = windows.NewCallback(enumWindowProc)
	enumPids  map[uint32]bool
	enumMutex sync.Mutex
)

func enumWindowProc(h uintptr, _ uintptr) uintptr {
	if !isVisible(h) {
		return 1
	}
	if owner, _, _ := pGetWindow.Call(h, 4); owner != 0 { // GW_OWNER
		return 1
	}
	ex, _, _ := pGetWindowLongPtrW.Call(h, ^uintptr(19)) // GWL_EXSTYLE (-20)
	if ex&wsExToolWindow != 0 {
		return 1
	}
	if n, _, _ := pGetWindowTextLength.Call(h); n == 0 {
		return 1
	}
	var cloaked uint32
	if pDwmGetWindowAttr.Find() == nil {
		pDwmGetWindowAttr.Call(h, 14, uintptr(unsafe.Pointer(&cloaked)), 4) // DWMWA_CLOAKED
	}
	if cloaked != 0 {
		return 1
	}
	var pid uint32
	windows.GetWindowThreadProcessId(windows.HWND(h), &pid)
	enumPids[pid] = true
	return 1
}

func processPath(pid uint32) string {
	h, err := windows.OpenProcess(windows.PROCESS_QUERY_LIMITED_INFORMATION, false, pid)
	if err != nil {
		return ""
	}
	defer windows.CloseHandle(h)
	buf := make([]uint16, 1024)
	n := uint32(len(buf))
	if windows.QueryFullProcessImageName(h, 0, &buf[0], &n) != nil {
		return ""
	}
	return windows.UTF16ToString(buf[:n])
}

func fileDescription(path string) string {
	var zero windows.Handle
	size, err := windows.GetFileVersionInfoSize(path, &zero)
	if err != nil || size == 0 {
		return ""
	}
	buf := make([]byte, size)
	if windows.GetFileVersionInfo(path, 0, size, unsafe.Pointer(&buf[0])) != nil {
		return ""
	}
	var p unsafe.Pointer
	var l uint32
	if windows.VerQueryValue(unsafe.Pointer(&buf[0]), `\VarFileInfo\Translation`, unsafe.Pointer(&p), &l) != nil || l < 4 {
		return ""
	}
	lang, cp := *(*uint16)(p), *(*uint16)(unsafe.Add(p, 2))
	key := fmt.Sprintf(`\StringFileInfo\%04x%04x\FileDescription`, lang, cp)
	if windows.VerQueryValue(unsafe.Pointer(&buf[0]), key, unsafe.Pointer(&p), &l) != nil || l == 0 {
		return ""
	}
	return strings.TrimSpace(windows.UTF16PtrToString((*uint16)(p)))
}

func appCandidates() []appInfo {
	enumMutex.Lock()
	enumPids = map[uint32]bool{}
	_ = windows.EnumWindows(enumCb, nil)
	pids := enumPids
	enumMutex.Unlock()

	self := uint32(os.Getpid())
	appsMu.Lock()
	tracked := map[string]bool{}
	for _, t := range apps.Tracked {
		tracked[t.Exe] = true
	}
	appsMu.Unlock()

	seen := map[string]bool{}
	var out []appInfo
	for pid := range pids {
		if pid == self {
			continue
		}
		p := processPath(pid)
		if p == "" {
			continue
		}
		exe := strings.ToLower(filepath.Base(p))
		if seen[exe] || tracked[exe] || exe == "explorer.exe" || exe == "applicationframehost.exe" || exe == "textinputhost.exe" {
			continue
		}
		seen[exe] = true
		name := fileDescription(p)
		if name == "" {
			name = strings.TrimSuffix(filepath.Base(p), filepath.Ext(p))
		}
		out = append(out, appInfo{Exe: exe, Name: name, Path: p})
	}
	sort.Slice(out, func(i, j int) bool { return strings.ToLower(out[i].Name) < strings.ToLower(out[j].Name) })
	return out
}

/* ---------------- launch with Windows ---------------- */

const runKey = `Software\Microsoft\Windows\CurrentVersion\Run`
const runValue = "YaytsaTimer"

// Launch with Windows is on by default: the first start of this version turns it on once
// (starting hidden in the tray). If the user turns it off later, it stays off.
func autostartDefault() {
	k, _, err := registry.CreateKey(registry.CURRENT_USER, `Software\YaytsaTimer`, registry.QUERY_VALUE|registry.SET_VALUE)
	if err != nil {
		return
	}
	defer k.Close()
	if v, _, err := k.GetIntegerValue("AutostartDefault"); err == nil && v == 1 {
		return
	}
	if setAutostart(true) {
		k.SetDWordValue("AutostartDefault", 1)
		logf("autostart turned on by default")
	}
}

func autostartEnabled() bool {
	k, err := registry.OpenKey(registry.CURRENT_USER, runKey, registry.QUERY_VALUE)
	if err != nil {
		return false
	}
	defer k.Close()
	_, _, err = k.GetStringValue(runValue)
	return err == nil
}

func setAutostart(on bool) bool {
	k, _, err := registry.CreateKey(registry.CURRENT_USER, runKey, registry.SET_VALUE)
	if err != nil {
		return false
	}
	defer k.Close()
	if !on {
		err = k.DeleteValue(runValue)
		return err == nil || err == registry.ErrNotExist
	}
	exe, err := os.Executable()
	if err != nil {
		return false
	}
	return k.SetStringValue(runValue, `"`+exe+`" --hidden`) == nil
}
