#!/bin/bash
set -euo pipefail
root=$(cd "$(dirname "$0")/.." && pwd)
bundle=${1:?app bundle required}
[[ "$(plutil -extract CFBundleIdentifier raw "$bundle/Contents/Info.plist")" == ru.yaytsa.timer ]]
n="$root/macos/native"
testroot=$(mktemp -d)
trap 'rm -rf -- "$testroot"' EXIT
resources="$bundle/Contents/Resources"
cp -R "$resources/"{mac,res,web} "$testroot/"
# Use the shipped bridge and assets with a throwaway data folder and hidden windows.
sed -e 's/if(!unwrap(\$.NSProcessInfo.processInfo.arguments).*reveal()/main.orderOut($())/' \
    -e 's/^ popup.orderFrontRegardless$/ if(!test)popup.orderFrontRegardless/' \
    -e '/let cfg=\$.WKWebViewConfiguration.alloc.init/a\
 if(test)cfg.websiteDataStore=\$.WKWebsiteDataStore.nonPersistentDataStore
' "$n/host.js" > "$testroot/smoke.jxa"
sed 1d "$root/web/programs.js" >> "$testroot/smoke.jxa"
cat "$n"/{rpc,families,stats,integrations,updater,test}.js >> "$testroot/smoke.jxa"
EGG_TEST="$testroot" osascript -l JavaScript "$testroot/smoke.jxa" > "$testroot/log" 2>&1 || { cat "$testroot/log"; exit 1; }
cat "$testroot/log"
grep -q 'MAC_SMOKE_OK' "$testroot/log"
test -f "$testroot/test-data/data.json"
