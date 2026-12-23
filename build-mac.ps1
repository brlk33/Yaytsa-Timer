# Mac installer: YaytsaTimer-Mac-Installer.zip. The .app itself can only be assembled on a Mac, so the
# archive holds the prepared files and install.sh, which does it there with tools that come with macOS.
$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
$top = 'YaytsaTimer-Mac'
$out = "$PSScriptRoot\YaytsaTimer-Mac-Installer.zip"
$files = @{ 'macos/install.sh' = 'install.sh'; 'macos/READ-ME-FIRST.txt' = 'READ-ME-FIRST.txt'; 'res/icon-512.png' = 'res/icon-512.png' }
foreach ($f in 'build.sh', 'smoke.sh', 'version.txt') { $files["macos/$f"] = "macos/$f" }
foreach ($f in 'index.html', 'style.css', 'app.js', 'sync.js', 'programs.js', 'alert.html', 'alert.js') { $files["web/$f"] = "web/$f" }
Get-ChildItem macos\native -File | Where-Object { $_.Name -notlike '*.test.*' -and $_.Name -notlike 'test_*' } | ForEach-Object { $files["macos/native/$($_.Name)"] = "macos/native/$($_.Name)" }
if (Test-Path $out) { Remove-Item $out }
$zip = [IO.Compression.ZipFile]::Open($out, 'Create')
foreach ($k in $files.Keys | Sort-Object) { [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, "$PSScriptRoot\$($k.Replace('/', '\'))", "$top/$($files[$k])") }
$zip.Dispose()
Get-Item $out | Select-Object Name, Length