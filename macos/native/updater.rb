# macOS update transport: fixed GitHub repo, HTTPS and the release asset digest.
require 'json'
require 'digest'
require 'tmpdir'
require 'fileutils'
require 'open3'
require 'fiddle'

module YaytsaUpdate
  REPO = 'brlk33/Yaytsa-Timer'.freeze
  API = "https://api.github.com/repos/#{REPO}/releases/latest".freeze
  ZIP = 'YaytsaTimer-macOS.zip'.freeze
  ID = 'ru.yaytsa.timer'.freeze
  MAX = 32 * 1024 * 1024

  def self.version(s)
    m = /\A(0|[1-9]\d{0,3})\.(0|[1-9]\d?)\.(0|[1-9]\d?)\z/.match(s.to_s)
    raise 'invalid version' unless m
    m.captures.map(&:to_i)
  end

  def self.newer?(a, b)
    (version(a) <=> version(b)) == 1
  end

  def self.release(raw, current)
    doc = JSON.parse(raw)
    raise 'unexpected release metadata' unless doc.is_a?(Hash) && doc['draft'] == false && doc['prerelease'] == false
    return nil unless doc['tag_name'].to_s.start_with?('macos-v')
    ver = doc['tag_name'].delete_prefix('macos-v')
    return nil unless newer?(ver, current)
    assets = Array(doc['assets']).select { |x| x.is_a?(Hash) && x['name'] == ZIP }
    raise 'missing or duplicate Mac archive' unless assets.length == 1
    row = assets.first
    url = "https://github.com/#{REPO}/releases/download/macos-v#{ver}/#{ZIP}"
    sha, size = row.values_at('digest', 'size')
    unless row['browser_download_url'] == url && row['state'] == 'uploaded' &&
           /\Asha256:[a-f0-9]{64}\z/.match?(sha.to_s) && size.is_a?(Integer) && size.between?(1, MAX)
      raise 'untrusted Mac archive metadata'
    end
    { 'version' => ver, 'url' => url, 'sha' => sha.delete_prefix('sha256:'), 'size' => size }
  end

  def self.curl(url, max_size, *extra)
    out, _err, status = Open3.capture3('/usr/bin/curl', '--disable', '--fail', '--silent', '--show-error',
      '--location', '--max-redirs', '4', '--proto', '=https', '--proto-redir', '=https',
      '--connect-timeout', '8', '--max-time', '45', '--max-filesize', max_size.to_s,
      '--user-agent', 'YaytsaTimer-macOS', *extra, url)
    raise 'GitHub request failed' unless status.success?
    out
  end

  def self.check(current)
    release(curl(API, 1_048_576, '-H', 'Accept: application/vnd.github+json'), current)
  end

  def self.plist(app, key)
    value, _err, status = Open3.capture3('/usr/bin/plutil', '-extract', key, 'raw', '-o', '-', "#{app}/Contents/Info.plist")
    raise 'invalid app metadata' unless status.success?
    value.strip
  end

  def self.valid_bundle(app, ver)
    raise 'unexpected app bundle' unless app.end_with?('.app') && File.directory?(app) && !File.symlink?(app)
    raise 'unexpected bundle identifier' unless plist(app, 'CFBundleIdentifier') == ID
    raise 'unexpected bundle version' unless plist(app, 'CFBundleShortVersionString') == ver
    raise 'invalid app signature' unless system('/usr/bin/codesign', '--verify', '--deep', '--strict',
      app, out: File::NULL, err: File::NULL)
    true
  end

  def self.destination(app, ver)
    raise 'invalid installation path' unless app.start_with?('/') && !File.symlink?(app)
    target = File.realpath(app)
    valid_bundle(target, ver)
    raise 'install folder is read-only' unless File.writable?(File.dirname(target))
    target
  end

  def self.prepare(app, current, meta, fetcher = nil)
    target = destination(app, current)
    ver = meta.fetch('version')
    raise 'cannot downgrade' unless newer?(ver, current)
    stage = Dir.mktmpdir('.yaytsa-update-', File.dirname(target))
    begin
      archive = File.join(stage, ZIP)
      if fetcher
        fetcher.call(archive)
      else
        curl(meta.fetch('url'), meta.fetch('size'), '--output', archive)
      end
      raise 'archive size mismatch' unless File.size(archive) == meta.fetch('size')
      raise 'archive hash mismatch' unless Digest::SHA256.file(archive).hexdigest == meta.fetch('sha')
      unpack = File.join(stage, 'unpacked')
      raise 'cannot unpack archive' unless system('/usr/bin/ditto', '-x', '-k', archive, unpack,
        out: File::NULL, err: File::NULL)
      entries = Dir.children(unpack).reject { |name| name == '__MACOSX' }
      raise 'unexpected contents of archive' unless entries.length == 1
      app_path = File.join(unpack, entries.first)
      valid_bundle(app_path, ver)
      File.rename(app_path, File.join(stage, 'candidate.app'))
      File.unlink(archive)
      stage
    rescue StandardError
      FileUtils.remove_entry_secure(stage)
      raise
    end
  end

  def self.validate_stage(target, stage)
    raise 'invalid staging folder' unless File.dirname(stage) == File.dirname(target) &&
      /\A\.yaytsa-update-[a-zA-Z0-9-]+\z/.match?(File.basename(stage)) &&
      !File.symlink?(stage) && File.directory?(stage) && File.stat(stage).uid == Process.uid &&
      (File.stat(stage).mode & 0o077).zero?
  end

  # macOS atomic directory exchange (RENAME_SWAP). The old bundle is retained
  # until the new app reports that it initialized successfully.
  def self.swap(old_app, new_app)
    fn = Fiddle::Function.new(Fiddle.dlopen(nil)['renamex_np'],
      [Fiddle::TYPE_VOIDP, Fiddle::TYPE_VOIDP, Fiddle::TYPE_INT], Fiddle::TYPE_INT)
    raise 'atomic replacement failed' unless fn.call(old_app, new_app, 2).zero?
  end

  def self.wait_to_quit(pid)
    raise 'invalid app process' unless pid.is_a?(Integer) && pid > 1
    expires = Process.clock_gettime(Process::CLOCK_MONOTONIC) + 35
    loop do
      begin
        Process.kill(0, pid)
      rescue Errno::ESRCH
        return
      end
      raise 'app did not quit' if Process.clock_gettime(Process::CLOCK_MONOTONIC) >= expires
      sleep(0.25)
    end
  end

  def self.apply(app, old, newer, stage, opener)
    target = File.realpath(app)
    lock_dir = File.realpath(Dir.tmpdir)
    lock = File.join(lock_dir, ".yaytsa-update-#{Process.uid}-#{Digest::SHA256.hexdigest(target)[0,24]}.lock")
    File.open(lock, File::RDWR | File::CREAT | File::NOFOLLOW, 0o600) do |file|
      raise 'another update is in progress' unless file.stat.uid == Process.uid && file.flock(File::LOCK_EX | File::LOCK_NB)
      raise 'invalid update path' unless target == destination(app, old)
      validate_stage(target, stage)
      raise 'cannot downgrade' unless newer?(newer, old)
      candidate = File.join(stage, 'candidate.app')
      valid_bundle(candidate, newer)
      swap(target, candidate)
      begin
        raise 'cannot relaunch updated app' unless opener.call(target)
      rescue StandardError
        swap(target, candidate)
        raise
      end
    end
    true
  end

  def self.finish(app, current, stage)
    target = destination(app, current)
    validate_stage(target, stage)
    backup = File.join(stage, 'candidate.app')
    old = plist(backup, 'CFBundleShortVersionString')
    raise 'backup is not an older build' unless newer?(current, old)
    valid_bundle(backup, old)
    FileUtils.remove_entry_secure(stage)
  end

  def self.entry(args)
    action, *argv = args
    case action
    when 'check'
      meta = check(argv.fetch(0))
      puts JSON.generate(meta ? { 'status' => 'available', 'version' => meta['version'] } : { 'status' => 'current' })
    when 'stage'
      app, old, expected = argv
      meta = check(old)
      raise 'release changed; check again' unless meta && meta['version'] == expected
      puts JSON.generate('status' => 'staged', 'stage' => prepare(app, old, meta))
    when 'apply'
      app, old, newer, stage, pid = argv
      wait_to_quit(Integer(pid))
      apply(app, old, newer, stage, ->(path) { system('/usr/bin/open', '-n', path, '--args', '--update-backup', stage) })
    when 'finish'
      finish(*argv)
    else
      raise 'unknown update command'
    end
  rescue StandardError => e
    puts JSON.generate('status' => 'error', 'reason' => e.message) unless action == 'finish'
    if action == 'apply' && argv[0] && File.directory?(argv[0])
      system('/usr/bin/open', '-n', argv[0], '--args', '--update-failed')
    end
    exit 1
  end
end

YaytsaUpdate.entry(ARGV) if $PROGRAM_NAME == __FILE__
