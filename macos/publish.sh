#!/bin/bash
set -euo pipefail
out=${1:?release directory required}
repo=brlk33/Yaytsa-Timer
version=$(tr -d '\r\n' < macos/version.txt)
[[ "$version" =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ ]]
tag="macos-v$version"
sha=$(git rev-parse HEAD)
# Don't publish a superseded commit or take over an unrelated release.
head=$(gh api "repos/$repo/branches/main" --jq .commit.sha)
[[ "$head" == "$sha" ]] || { echo "main has advanced; rerun from its new tip." >&2; exit 1; }
(
  cd "$out"
  shasum -a 256 -c SHA256SUMS.txt
  unzip -tq YaytsaTimer-macOS.zip
)
# An identical version is immutable. A repeat request can verify it, never replace it.
if [[ "$(gh release view "$tag" --repo "$repo" --json isDraft,assets --jq   '.isDraft == false and ([.assets[].name]|index("YaytsaTimer-macOS.zip")!=null)' 2>/dev/null || true)" == true ]]; then
  echo "Already published: $tag. Bump macos/version.txt for a new build."
  exit 0
fi
export YAYTSA_VERSION="$version"
gh api --paginate --slurp "repos/$repo/releases?per_page=100" | python3 -c '
import json,os,re,sys
incoming=tuple(map(int,os.environ["YAYTSA_VERSION"].split(".")))
for page in json.load(sys.stdin):
    for release in page:
        tag=release["tag_name"]
        m=re.fullmatch(r"macos-v(\d+)\.(\d+)\.(\d+)",tag)
        if m and (tuple(map(int,m.groups()))>=incoming):
            sys.exit("A Mac release with this or a newer version already exists.")
'
gh release create "$tag" "$out/YaytsaTimer-macOS.zip" "$out/SHA256SUMS.txt" \
  --repo "$repo" --target "$sha" --latest --title "Яйцетаймер $version для macOS" \
  --notes "macOS (Apple Silicon / Intel). ZIP, ad-hoc signature, no Apple notarization. Windows and Android distribution are unchanged."
test "$(gh release view "$tag" --repo "$repo" --json isDraft,assets --jq   '.isDraft == false and ([.assets[].name]|index("YaytsaTimer-macOS.zip")!=null)')" = true
