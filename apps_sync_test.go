//go:build windows

package main

import (
	"encoding/json"
	"testing"
)

const cloudSample = `[{"exe":"Adobe Premiere Pro.exe","name":"Premiere","added":100,
 "recent":[{"day":"2026-12-01","run":7200,"active":3600},{"day":"2026-12-02","run":0,"active":0}],
 "activityHistory":[{"day":"2026-12-01","active":3600,"activity":[[36000,39600],[5,1]]},{"day":"2026-08-01","active":60}],
 "activityDay":"2026-12-03","today":{"run":900,"active":600.5},"activity":[[10,610]]},
 {"exe":"..\\evil.exe","name":"x"},{"exe":"notes","name":"y"}]`

func cloudList(t *testing.T) []cloudApp {
	t.Helper()
	var l []cloudApp
	if err := json.Unmarshal([]byte(cloudSample), &l); err != nil {
		t.Fatal(err)
	}
	return l
}

// A fresh Windows gets the programs and their history back; the second merge changes nothing.
func TestMergeCloudAppsFresh(t *testing.T) {
	s, exe := appsStore{}, "adobe premiere pro.exe"
	if n, ch := mergeCloudApps(&s, cloudList(t), nil, map[string]string{exe: `E:\p.exe`}); n != 1 || !ch {
		t.Fatalf("added %d, changed %v", n, ch)
	}
	if len(s.Tracked) != 1 || s.Tracked[0].Exe != exe || s.Tracked[0].Path != `E:\p.exe` {
		t.Fatalf("tracked %+v", s.Tracked)
	}
	d := s.Days["2026-12-01"][exe]
	if d == nil || d.Run != 7200 || d.Active != 3600 || len(d.Activity) != 1 {
		t.Fatalf("day %+v", d)
	}
	if s.Days["2026-12-02"] != nil || s.Days["2026-08-01"][exe].Active != 60 || s.Days["2026-12-03"][exe].Active != 600.5 {
		t.Fatalf("days %+v", s.Days)
	}
	if n, ch := mergeCloudApps(&s, cloudList(t), nil, nil); n != 0 || ch {
		t.Fatalf("second merge: added %d, changed %v", n, ch)
	}
}

// An empty or poorer cloud copy never takes away what was counted here.
func TestMergeCloudAppsKeepsLocal(t *testing.T) {
	exe := "adobe premiere pro.exe"
	s := appsStore{Tracked: []appInfo{{Exe: exe, Name: "Mine"}, {Exe: "figma.exe"}},
		Days: map[string]map[string]*appTimes{"2026-12-01": {exe: {Run: 9000, Active: 8000}}}}
	if _, ch := mergeCloudApps(&s, nil, nil, nil); ch {
		t.Fatal("empty cloud changed something")
	}
	mergeCloudApps(&s, cloudList(t), nil, nil)
	if len(s.Tracked) != 2 || s.Tracked[0].Name != "Mine" || s.Days["2026-12-01"][exe].Active != 8000 {
		t.Fatalf("%+v", s)
	}
}

// Removed programs do not come back, unless they were added again later.
func TestMergeCloudAppsRemoved(t *testing.T) {
	exe := "adobe premiere pro.exe"
	s := appsStore{Removed: map[string]int64{exe: 200}}
	if n, _ := mergeCloudApps(&s, cloudList(t), nil, nil); n != 0 {
		t.Fatal("came back after removal")
	}
	s = appsStore{Removed: map[string]int64{exe: 50}}
	if n, _ := mergeCloudApps(&s, cloudList(t), nil, nil); n != 1 {
		t.Fatal("a later addition was ignored")
	}
	if mergeCloudApps(&s, nil, map[string]int64{exe: 150}, nil); len(s.Tracked) != 0 || s.Days["2026-12-01"][exe] == nil {
		t.Fatal("removal on another PC: gone from the list, history stays")
	}
	s = appsStore{Tracked: []appInfo{{Exe: exe, Added: 300}}}
	if mergeCloudApps(&s, nil, map[string]int64{exe: 150}, nil); len(s.Tracked) != 1 {
		t.Fatal("an older removal won over a newer addition")
	}
}

// Open time travels with the account: ranges out of the 10-minute counts and back again.
func TestOpenTimeRoundTrip(t *testing.T) {
	d := &appTimes{Run: 1900, Active: 60, MRun: make([]float64, 144)}
	d.MRun[60], d.MRun[61], d.MRun[62], d.MRun[70] = 200, 598, 500, 600
	h := activitySnapshot("2026-12-01", d)
	want := [][2]int{{36400, 37700}, {42000, 42600}}
	if h.OpenRough || h.Run != 1900 || len(h.Open) != 2 || h.Open[0] != want[0] || h.Open[1] != want[1] {
		t.Fatalf("%+v", h)
	}
	got := cloudDays(cloudApp{ActivityHistory: []activityDay{h}})["2026-12-01"]
	if got.Run != 1900 || got.Active != 60 || got.MRun[60] != 200 || got.MRun[61] != 600 || got.MRun[62] != 500 || got.HRun[10] != 1300 {
		t.Fatalf("%+v", got)
	}
	if o, rough := openRanges(&appTimes{HRun: append(make([]float64, 23), 1800)}); !rough || len(o) != 1 || o[0] != [2]int{82800, 84600} {
		t.Fatal(o, rough)
	}
}
