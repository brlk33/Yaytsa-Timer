require 'socket'
require 'timeout'
require 'uri'
require 'json'
state = ARGV.fetch(0)
exit unless /\A[a-f0-9]{16,64}\z/.match?(state)
server = TCPServer.new('127.0.0.1', 0)
port = server.addr[1]
system('/usr/bin/open', "https://fggtf24-cyber.github.io/yaytsa-cloud/#timer-login/p#{port}/#{state}") or exit 1
page = File.binread(File.join(__dir__, 'auth.html'))
deadline = Time.now + 900
while Time.now < deadline && IO.select([server],nil,nil,deadline-Time.now)
  client = server.accept
  begin
    Timeout.timeout(4) do
      head = client.gets("\r\n\r\n",16384)
      next unless head && head.match?(/^Host: 127\.0\.0\.1:#{port}\r$/i)
      if head.start_with?('GET /cb ')
        client.write("HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nCache-Control: no-store\r\nConnection: close\r\nContent-Length: #{page.bytesize}\r\n\r\n"+page)
      elsif head.start_with?('POST /done ')
        n = head[/^Content-Length: (\d+)/i,1].to_i
        next unless (1..8192).include?(n)
        q = URI.decode_www_form(client.read(n)).to_h
        next unless q['state']==state && !q['rt'].to_s.empty?
        client.write("HTTP/1.1 204 No Content\r\nConnection: close\r\n\r\n")
        puts JSON.generate(state:state,rt:q['rt'])
        exit
      end
    end
  rescue StandardError
  ensure
    client.close
  end
end
