package main

import (
	"encoding/json"
	"os"
	"path/filepath"
	"testing"
)

// The first start of the compact design shrinks a window saved by the old one, around the same centre;
// after that whatever size you pick is kept.
func TestInitialBoundsCompactOnce(t *testing.T) {
	t.Setenv("APPDATA", t.TempDir())
	if err := os.MkdirAll(dataDir(), 0o755); err != nil {
		t.Fatal(err)
	}
	put := func(m map[string]int32) {
		b, _ := json.Marshal(map[string]any{"nativeWindow": m})
		if err := os.WriteFile(filepath.Join(dataDir(), "data.json"), b, 0o644); err != nil {
			t.Fatal(err)
		}
	}
	s := dpiFor(0)
	w, h := int32(500*s), int32(720*s)
	put(map[string]int32{"x": 100, "y": 60, "width": 900, "height": 800})
	if x, y, gw, gh := initialBounds(); gw != w || gh != h || x != 100+(900-w)/2 || y != 60+(800-h)/2 {
		t.Fatalf("old bounds: got %d %d %d %d", x, y, gw, gh)
	}
	put(map[string]int32{"look": windowLook, "x": 100, "y": 60, "width": 700, "height": 650})
	if x, y, gw, gh := initialBounds(); x != 100 || y != 60 || gw != 700 || gh != 650 {
		t.Fatalf("new bounds must be kept: got %d %d %d %d", x, y, gw, gh)
	}
}

// The window follows the interface scale and stays on the screen.
func TestScaledRect(t *testing.T) {
	wa := rect{0, 0, 1920, 1040}
	if g := scaledRect(rect{800, 200, 1156, 768}, wa, 1.5, 340, 320); g != (rect{711, 58, 1245, 910}) {
		t.Fatalf("grow: %v", g)
	}
	if g := scaledRect(rect{1500, 400, 1900, 1040}, wa, 1.6, 340, 320); g != (rect{1280, 16, 1920, 1040}) {
		t.Fatalf("stay on screen: %v", g)
	}
	if g := scaledRect(rect{0, 0, 356, 568}, wa, 0.5, 340, 320); g.Right-g.Left != 340 || g.Bottom-g.Top != 320 {
		t.Fatalf("minimum: %v", g)
	}
}
