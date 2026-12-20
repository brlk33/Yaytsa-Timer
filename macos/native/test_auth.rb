require 'net/http'
require 'json'
require 'stringio'
# Simulate the browser locally, without credentials or network access outside loopback.
def system(_, url)
  port, state = url.match(%r{timer-login/p(\d+)/([0-9a-f]+)})[1,2]
  Thread.new do
    http = Net::HTTP.new('127.0.0.1',port.to_i,nil)
    raise unless http.get('/cb').body.include?('location.hash')
    res=http.post('/done',"state=#{state}&rt=test")
    raise unless res.code=='204'
  end
  true
end
ARGV.replace(['a'*32])
$stdout = StringIO.new
begin
  load File.join(__dir__,'auth.rb')
rescue SystemExit
  raise unless JSON.parse($stdout.string)['rt']=='test'
  STDERR.puts 'callback OK'
end
