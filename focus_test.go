//go:build windows

package main

import "testing"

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
