#!/bin/bash
set -euo pipefail
export LC_ALL=en_US.UTF-8
root=$(cd "$(dirname "$0")/.." && pwd)
out=${1:?output directory required}
mkdir -p "$out"
out=$(cd "$out" && pwd)
version=$(tr -d '\r\n' < "$root/macos/version.txt")
[[ "$version" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]
IFS=. read -r major minor patch <<< "$version"
(( minor < 100 && patch < 100 && major < 100 ))
build=$((major*10000 + minor*100 + patch))
bundle="$out/Яйцетаймер.app"
if [[ -e "$bundle" ]]; then echo "Use a fresh output directory" >&2; exit 1; fi
n="$root/macos/native"
cat "$n"/{host,rpc,families,stats,integrations,updater}.js > "$out/main.js"
osacompile -l JavaScript -s -o "$bundle" "$out/main.js"
r="$bundle/Contents/Resources"
mkdir -p "$r"/{web,res,mac}
cp "$root/web/"{index.html,style.css,alert.html,alert.js} "$r/web/"
python3 "$root/macos/prepare-web.py" "$root/web" "$r/web" "$n"
cp "$n"/{alert.js,index.js,auth.rb,auth.html,tabs.js,updater.rb} "$r/mac/"
cp "$root/res/icon-512.png" "$r/res/"
mkdir -p "$out/egg.iconset"
for size in 16 32 128 256 512; do
  sips -z "$size" "$size" "$r/res/icon-512.png" --out "$out/egg.iconset/icon_${size}x${size}.png" >/dev/null
  sips -z "$((2*size))" "$((2*size))" "$r/res/icon-512.png" --out "$out/egg.iconset/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns "$out/egg.iconset" -o "$r/YaytsaTimer.icns"
for stock in Assets.car applet.icns; do
  if [[ -f "$r/$stock" ]]; then mv "$r/$stock" "$out/osa-$stock"; fi
done
plist="$bundle/Contents/Info.plist"
plutil -remove CFBundleIconName "$plist" 2>/dev/null || true
set_value() { plutil -replace "$1" -string "$2" "$plist"; }
set_value CFBundleIconFile YaytsaTimer.icns
set_value CFBundleName Яйцетаймер
set_value CFBundleDisplayName Яйцетаймер
set_value CFBundleIdentifier ru.yaytsa.timer
set_value CFBundleShortVersionString "$version"
set_value CFBundleVersion "$build"
set_value NSAppleEventsUsageDescription 'Для закрытия выбранных вкладок в режиме «Фокус».'
codesign --force --sign - "$bundle"
codesign --verify --deep --strict "$bundle"
architectures=" $(lipo -archs "$bundle/Contents/MacOS/applet") "
[[ "$architectures" == *" x86_64 "* && "$architectures" == *" arm64 "* ]]
ditto -c -k --keepParent "$bundle" "$out/YaytsaTimer-macOS.zip"
unzip -tq "$out/YaytsaTimer-macOS.zip"
