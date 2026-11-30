//go:build windows

package main

import (
	"os"
	"os/exec"
	"testing"
	"time"
)

// Our hosts section comes out whole and nothing else is touched.
func TestHostsWithout(t *testing.T) {
	in := "127.0.0.1 localhost\r\n# mine\r\n\r\n" + focusBegin + "\r\n0.0.0.0 youtube.com\r\n:: youtube.com\r\n" + focusEnd + "\r\n"
	if got := hostsWithout(in); got != "127.0.0.1 localhost\r\n# mine" {
		t.Fatalf("got %q", got)
	}
	if got := hostsWithout("a\nb\n"); got != "a\r\nb" {
		t.Fatalf("plain: %q", got)
	}
}

func TestValidHost(t *testing.T) {
	for _, d := range []string{"youtube.com", "m.vk.ru", "web.telegram.org"} {
		if !validHost(d) {
			t.Errorf("%s should pass", d)
		}
	}
	for _, d := range []string{"", "localhost", "evil.com\r\n1.2.3.4 bank.com", "a b.com", "ПИКАБУ.рф"} {
		if validHost(d) {
			t.Errorf("%q should not pass", d)
		}
	}
}

// Windows itself and browsers are never ended, whatever the synced list says.
func TestBlockable(t *testing.T) {
	for _, e := range []string{"telegram.exe", "ayugram.exe", "discord.exe"} {
		if !blockable(e) {
			t.Errorf("%s should be blockable", e)
		}
	}
	for _, e := range []string{"explorer.exe", "chrome.exe", "yaytsatimer.exe", "telegram", `c:\x\telegram.exe`, ".exe"} {
		if blockable(e) {
			t.Errorf("%q should not be blockable", e)
		}
	}
}

// Live check (YAYTSA_LIVE=1): a blocked program is ended as soon as it starts.
func TestBlockLive(t *testing.T) {
	if os.Getenv("YAYTSA_LIVE") == "" {
		t.Skip("set YAYTSA_LIVE=1")
	}
	setBlockedApps(map[string]bool{"charmap.exe": true})
	defer setBlockedApps(nil)
	time.Sleep(300 * time.Millisecond)
	start := time.Now()
	cmd := exec.Command("charmap.exe")
	if err := cmd.Start(); err != nil {
		t.Skip(err)
	}
	done := make(chan error, 1)
	go func() { done <- cmd.Wait() }()
	select {
	case <-done:
		t.Logf("ended after %v", time.Since(start))
	case <-time.After(3 * time.Second):
		cmd.Process.Kill()
		t.Fatal("still running after 3 s")
	}
}
