#!/bin/bash
# Installs Яйцетаймер on this Mac: builds the app from the files next to this script with tools that
# come with macOS, tests it in a throwaway folder, backs up the old app and data, then replaces it.
# Run in Terminal:  bash install.sh      (--skip-test: install even if the self-test fails)
set -euo pipefail
export LC_ALL=en_US.UTF-8
say() { printf '\n%s\n' "$1"; }
stop() { printf '\n%s\n' "$1" >&2; exit 1; }
[[ "$(uname)" == Darwin ]] || stop 'This installer is for a Mac.'
[[ "$(id -u)" != 0 ]] || stop 'Run it without sudo.'
here=$(cd "$(dirname "$0")" && pwd)
[[ -f "$here/macos/build.sh" ]] || here=$(cd "$here/.." && pwd)
[[ -f "$here/macos/build.sh" && -f "$here/web/app.js" ]] || stop 'Files are missing next to install.sh. Unpack the whole ZIP first.'
id=ru.yaytsa.timer
version=$(tr -d '\r\n' < "$here/macos/version.txt")
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT

say "1/4  Building Яйцетаймер $version"
mkdir "$work/src"
cp -R "$here/macos" "$here/web" "$here/res" "$work/src/"
xattr -dr com.apple.quarantine "$work/src" 2>/dev/null || true
bash "$work/src/macos/build.sh" "$work/out" > "$work/build.log" 2>&1 || { cat "$work/build.log" >&2; stop 'The build failed. Nothing on this Mac was changed. Please send me the text above.'; }
new="$work/out/Яйцетаймер.app"

say '2/4  Testing it (up to half a minute)'
if ! bash "$work/src/macos/smoke.sh" "$new" > "$work/smoke.log" 2>&1; then
  tail -n 40 "$work/smoke.log" >&2
  [[ "${1:-}" == --skip-test ]] || stop 'The self-test did not pass. Nothing on this Mac was changed. Please send me the text above.'
fi

# Where it lives now; a copy outside the Applications folders is left alone
bundle_id() { plutil -extract CFBundleIdentifier raw -o - "$1/Contents/Info.plist" 2>/dev/null || true; }
target=''
for a in "/Applications/Яйцетаймер.app" "$HOME/Applications/Яйцетаймер.app"; do
  if [[ -d "$a" && "$(bundle_id "$a")" == "$id" ]]; then target=$a; break; fi
done
if [[ -z "$target" ]]; then
  while IFS= read -r a; do
    case "$a" in
      /Applications/*|"$HOME/Applications/"*) [[ -d "$a" ]] && target=$a && break ;;
    esac
  done < <(mdfind "kMDItemCFBundleIdentifier == '$id'" 2>/dev/null || true)
fi
if [[ -z "$target" ]]; then
  if [[ -w /Applications ]]; then target="/Applications/Яйцетаймер.app"
  else mkdir -p "$HOME/Applications"; target="$HOME/Applications/Яйцетаймер.app"; fi
fi
[[ -w "$(dirname "$target")" ]] || stop "No permission to write to $(dirname "$target"). Nothing was changed."

say '3/4  Closing the running copy and making a backup'
osascript -l JavaScript -e 'ObjC.import("AppKit"); var a=$.NSRunningApplication.runningApplicationsWithBundleIdentifier("ru.yaytsa.timer"); for(var i=0;i<a.count;i++)a.objectAtIndex(i).terminate; ""' >/dev/null
running() { osascript -l JavaScript -e 'ObjC.import("AppKit"); Number($.NSRunningApplication.runningApplicationsWithBundleIdentifier("ru.yaytsa.timer").count)'; }
for _ in 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20; do
  [[ "$(running)" == 0 ]] && break
  sleep 1
done
[[ "$(running)" == 0 ]] || stop 'Яйцетаймер is still open. Quit it from its menu bar icon and run this again. Nothing was changed.'
support="$HOME/Library/Application Support"
backup="$support/YaytsaTimer backup $(date +%Y-%m-%d-%H%M%S)"
mkdir -p "$backup"
if [[ -d "$support/YaytsaTimer" ]]; then ditto "$support/YaytsaTimer" "$backup/data"; fi
if [[ -d "$target" ]]; then ditto -c -k --keepParent "$target" "$backup/old-app.zip"; fi

say "4/4  Installing to $target"
old="$work/old.app"
if [[ -d "$target" ]]; then
  mv "$target" "$old" || stop 'macOS did not let Terminal replace the app. Allow Terminal in System Settings > Privacy & Security > App Management and run this again. The old version is untouched.'
fi
if ! ditto "$new" "$target" || ! codesign --verify --deep --strict "$target"; then
  rm -rf -- "$target"
  if [[ -d "$old" ]]; then ditto "$old" "$target"; fi
  stop 'Could not install. The old version is back in place.'
fi
open "$target"
say "Done: Яйцетаймер $version is open. Backup: $backup"
