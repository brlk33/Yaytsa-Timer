//go:build windows

package main

import (
	"sort"
	"strconv"
	"strings"

	"golang.org/x/sys/windows/registry"
)

/* Browser policies: the third lock, the one a proxy or VPN cannot step round. Behind a system
   proxy (v2rayN, Happ...) a browser asks the proxy for the address, not Windows, so the hosts file
   is skipped; a URLBlocklist policy is checked by the browser itself. Chromium browsers read it
   from HKCU without admin rights and pick changes up within seconds. Only the values we added
   are taken away again (their names are kept in our own key); a browser's own policies stay. */

var policyPaths = []string{
	`Software\Policies\Google\Chrome\URLBlocklist`,
	`Software\Policies\Microsoft\Edge\URLBlocklist`,
	`Software\Policies\BraveSoftware\Brave\URLBlocklist`,
	`Software\Policies\YandexBrowser\URLBlocklist`,
	`Software\Policies\Chromium\URLBlocklist`,
}

const policyMemo = `Software\YaytsaTimer\FocusPolicy`

var policyLast = "?"

// writePolicies sets our block list (or removes it when domains is empty).
func writePolicies(domains []string) {
	want := strings.Join(domains, ",")
	if want == policyLast {
		return
	}
	memo, _, err := registry.CreateKey(registry.CURRENT_USER, policyMemo, registry.ALL_ACCESS)
	if err != nil {
		logf("focus policy memo: %v", err)
		return
	}
	defer memo.Close()
	for i, p := range policyPaths {
		memoName := strconv.Itoa(i)
		// take ours out first
		if old, _, err := memo.GetStringValue(memoName); err == nil && old != "" {
			if k, err := registry.OpenKey(registry.CURRENT_USER, p, registry.ALL_ACCESS); err == nil {
				for _, n := range strings.Split(old, ",") {
					k.DeleteValue(n)
				}
				left, _ := k.ReadValueNames(0)
				k.Close()
				if len(left) == 0 {
					registry.DeleteKey(registry.CURRENT_USER, p)
				}
			}
			memo.DeleteValue(memoName)
		}
		if len(domains) == 0 {
			continue
		}
		k, _, err := registry.CreateKey(registry.CURRENT_USER, p, registry.ALL_ACCESS)
		if err != nil {
			logf("focus policy %s: %v", p, err)
			continue
		}
		// a list policy is read as values "1", "2", ... in a row: ours go after the browser's own
		names, _ := k.ReadValueNames(0)
		next := 1
		nums := []int{}
		for _, n := range names {
			if v, err := strconv.Atoi(n); err == nil {
				nums = append(nums, v)
			}
		}
		sort.Ints(nums)
		for _, v := range nums {
			if v == next {
				next++
			}
		}
		var ours []string
		for _, d := range domains {
			n := strconv.Itoa(next)
			next++
			if k.SetStringValue(n, d) == nil {
				ours = append(ours, n)
			}
		}
		k.Close()
		memo.SetStringValue(memoName, strings.Join(ours, ","))
	}
	policyLast = want
	logf("focus policy: %d sites", len(domains))
}
