//go:build windows

package main

import (
	"path/filepath"
	"strings"
	"time"
)

/*
Tracked programs follow the account. The page hands over what the cloud holds (sent by another PC,
or by this one before Windows was reinstalled) and it is merged into apps.json:
  - a program missing here is added, unless it was removed here after it was added there;
  - a program removed on another PC after it was added here is removed here too;
  - of two copies of one day the fuller one stays, so merging the same data twice changes nothing.
Time already counted is never deleted.
*/

type cloudApp struct {
	Exe             string        `json:"exe"`
	Name            string        `json:"name"`
	Added           int64         `json:"added"`
	Today           dayTimes      `json:"today"`
	Recent          []dayTimes    `json:"recent"`
	ActivityDay     string        `json:"activityDay"`
	Activity        [][2]int      `json:"activity"`
	ActivitySince   *int          `json:"activitySince"`
	HoursRun        []float64     `json:"hoursRun"`
	HoursActive     []float64     `json:"hoursActive"`
	SlotsRun        []float64     `json:"slotsRun"`
	SlotsActive     []float64     `json:"slotsActive"`
	ActivityHistory []activityDay `json:"activityHistory"`
}

// cleanExe accepts only a plain "name.exe" and returns it in lower case.
func cleanExe(s string) string {
	s = strings.ToLower(strings.TrimSpace(s))
	if len(s) > 120 || filepath.Base(s) != s || !strings.HasSuffix(s, ".exe") || s == ".exe" {
		return ""
	}
	return s
}

func cleanSeconds(v float64) float64 {
	if !(v > 0) {
		return 0
	}
	return min(v, 86400)
}

func ofLen(v []float64, n int) []float64 {
	if len(v) != n {
		return nil
	}
	return append([]float64(nil), v...)
}

func cleanActivity(in [][2]int) [][2]int {
	var out [][2]int
	for _, r := range in {
		if r[0] >= 0 && r[1] <= 86400 && r[1] > r[0] {
			out = append(out, r)
		}
	}
	return out
}

// openPieces is openRanges backwards: seconds open in each of n equal pieces of the day.
func openPieces(open [][2]int, n int) []float64 {
	if len(open) == 0 {
		return nil
	}
	out, step := make([]float64, n), 86400/n
	for _, r := range open {
		for i := r[0] / step; i < n && i*step < r[1]; i++ {
			out[i] = min(float64(step), out[i]+float64(min(r[1], (i+1)*step)-max(r[0], i*step)))
		}
	}
	return out
}

// cloudDays gathers everything the cloud knows about a program, day by day.
func cloudDays(c cloudApp) map[string]*appTimes {
	out := map[string]*appTimes{}
	at := func(day string) *appTimes {
		if _, err := time.Parse("2006-01-02", day); err != nil {
			return &appTimes{} // a broken date: filled in and thrown away
		}
		if out[day] == nil {
			out[day] = &appTimes{}
		}
		return out[day]
	}
	grow := func(t *appTimes, run, active float64) {
		t.Active = max(t.Active, cleanSeconds(active))
		t.Run = max(t.Run, cleanSeconds(run), t.Active)
	}
	for _, d := range c.Recent {
		if d.Run > 0 || d.Active > 0 {
			grow(at(d.Day), d.Run, d.Active)
		}
	}
	for _, d := range c.ActivityHistory {
		if d.Active <= 0 && d.Run <= 0 && len(d.Activity) == 0 {
			continue
		}
		t := at(d.Day)
		grow(t, d.Run, d.Active)
		if open := cleanActivity(d.Open); d.OpenRough {
			t.HRun = openPieces(open, 24)
		} else {
			t.MRun, t.HRun = openPieces(open, 144), openPieces(open, 24)
		}
		t.Activity, t.ActivitySince = cleanActivity(d.Activity), d.ActivitySince
		t.HAct, t.MAct = ofLen(d.HoursActive, 24), ofLen(d.SlotsActive, 144)
	}
	if c.ActivityDay != "" && (c.Today.Run > 0 || c.Today.Active > 0) {
		t := at(c.ActivityDay)
		grow(t, c.Today.Run, c.Today.Active)
		t.Activity, t.ActivitySince = cleanActivity(c.Activity), c.ActivitySince
		t.HRun, t.HAct = ofLen(c.HoursRun, 24), ofLen(c.HoursActive, 24)
		t.MRun, t.MAct = ofLen(c.SlotsRun, 144), ofLen(c.SlotsActive, 144)
	}
	return out
}

// mergeCloudApps updates s and returns how many programs were added and whether anything changed.
func mergeCloudApps(s *appsStore, list []cloudApp, removed map[string]int64, paths map[string]string) (added int, changed bool) {
	if s.Days == nil {
		s.Days = map[string]map[string]*appTimes{}
	}
	if s.Removed == nil {
		s.Removed = map[string]int64{}
	}
	for raw, at := range removed {
		exe := cleanExe(raw)
		if exe == "" || at <= s.Removed[exe] {
			continue
		}
		newer := false // added here again after that
		kept := make([]appInfo, 0, len(s.Tracked))
		for _, t := range s.Tracked {
			if t.Exe != exe {
				kept = append(kept, t)
			} else if t.Added > at {
				kept = append(kept, t)
				newer = true
			}
		}
		if !newer {
			s.Tracked, s.Removed[exe], changed = kept, at, true
		}
	}
	tracked := map[string]bool{}
	for _, t := range s.Tracked {
		tracked[t.Exe] = true
	}
	for _, c := range list {
		exe := cleanExe(c.Exe)
		if exe == "" {
			continue
		}
		if !tracked[exe] {
			if at := s.Removed[exe]; at > 0 && c.Added <= at {
				continue
			}
			name := strings.TrimSpace(c.Name)
			if name == "" || len(name) > 300 {
				name = strings.TrimSuffix(exe, ".exe")
			}
			s.Tracked = append(s.Tracked, appInfo{Exe: exe, Name: name, Path: paths[exe], Added: c.Added})
			delete(s.Removed, exe)
			tracked[exe] = true
			added++
			changed = true
		}
		for day, t := range cloudDays(c) {
			cur := s.Days[day][exe]
			if cur != nil {
				if t.Active < cur.Active || t.Active == cur.Active && t.Run <= cur.Run {
					continue
				}
				t.Run = max(t.Run, cur.Run)
				if len(t.MRun) == 0 && len(cur.MRun) > 0 { // the hours it was open stay known
					t.MRun, t.HRun = cur.MRun, cur.HRun
				}
			}
			if s.Days[day] == nil {
				s.Days[day] = map[string]*appTimes{}
			}
			s.Days[day][exe] = t
			changed = true
		}
	}
	return added, changed
}

func importApps(list []cloudApp, removed map[string]int64) int {
	paths := map[string]string{}
	for _, p := range installedApps() {
		paths[p.Exe] = p.Path
	}
	appsMu.Lock()
	added, changed := mergeCloudApps(&apps, list, removed, paths)
	if changed {
		appsDirty = true
	}
	appsMu.Unlock()
	if changed {
		saveApps()
		go sampleApps(0)
	}
	return added
}

func removedApps() map[string]int64 {
	appsMu.Lock()
	defer appsMu.Unlock()
	out := map[string]int64{}
	for exe, at := range apps.Removed {
		out[exe] = at
	}
	return out
}
