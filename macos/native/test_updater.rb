require_relative 'updater'
require 'tmpdir'
require 'fileutils'

def assert(condition, note)
  raise note unless condition
end

def rejects(note)
  begin
    yield
  rescue StandardError
    return
  end
  raise "accepted #{note}"
end

U = YaytsaUpdate
bundle, archive = ARGV.map { |p| File.realpath(p) }
next_version = U.plist(bundle, 'CFBundleShortVersionString')
old = '2.23.1'
url = "https://github.com/#{U::REPO}/releases/download/macos-v#{next_version}/#{U::ZIP}"
sha = Digest::SHA256.file(archive).hexdigest
asset = {'name'=>U::ZIP, 'browser_download_url'=>url, 'digest'=>"sha256:#{sha}", 'size'=>File.size(archive), 'state'=>'uploaded'}
release = {'tag_name'=>"macos-v#{next_version}", 'draft'=>false, 'prerelease'=>false, 'assets'=>[asset]}
meta = U.release(JSON.generate(release), old)
assert(meta['version'] == next_version, 'new release missing')
assert(U.release(JSON.generate(release), next_version).nil?, 'same release offered')
assert(U.release(JSON.generate(release), '99.0.0').nil?, 'downgrade offered')
rejects('draft') { U.release(JSON.generate(release.merge('draft'=>true)), old) }
rejects('non-GitHub archive') do
  U.release(JSON.generate(release.merge('assets'=>[asset.merge('browser_download_url'=>'https://example.invalid/evil.zip')])), old)
end
rejects('missing digest') { U.release(JSON.generate(release.merge('assets'=>[asset.merge('digest'=>nil)])), old) }

Dir.mktmpdir do |box|
  app = File.join(box, 'Test Timer.app')
  FileUtils.cp_r(bundle, app)
  assert(system('/usr/bin/plutil','-replace','CFBundleShortVersionString','-string',old,"#{app}/Contents/Info.plist"), 'fixture version')
  assert(system('/usr/bin/codesign','--force','--sign','-',app), 'fixture signature')
  state = File.join(box, 'data.json')
  File.write(state, '{"sessions":[{"id":"test","seconds":123}],"settings":{"lang":"ru"}}')
  saved = File.binread(state)
  copy = ->(path) { FileUtils.cp(archive, path) }
  rejects('wrong digest') { U.prepare(app, old, meta.merge('sha'=>'0'*64), copy) }
  assert(Dir.glob(File.join(box,'.yaytsa-update-*')).empty?, 'failed verification left staging folder')
  stage = U.prepare(app, old, meta, copy)
  assert(U.plist(app,'CFBundleShortVersionString') == old, 'preparation touched installed app')
  rejects('failed relaunch') { U.apply(app, old, next_version, stage, ->(_) { false }) }
  assert(U.plist(app,'CFBundleShortVersionString') == old, 'rollback did not restore old app')
  assert(U.apply(app, old, next_version, stage, ->(target) { target==File.realpath(app) }), 'could not apply update')
  assert(U.valid_bundle(app, next_version), 'new installed signature')
  assert(U.valid_bundle(File.join(stage,'candidate.app'), old), 'backup not kept until health check')
  assert(File.binread(state) == saved, 'settings/history changed')
  U.finish(app, next_version, stage)
  assert(!File.exist?(stage), 'verified backup not cleaned up')
end
puts 'PASS: trusted release, no downgrade, bad hash, atomic swap, failed launch rollback, data untouched'
