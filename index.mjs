import {createServer} from 'node:http'

export function server() {
  return createServer((req, res) => {
    if (req.url !== '/events') return res.writeHead(404).end()
    if (req.method !== 'GET') return res.writeHead(405, {Allow:'GET'}).end()
    const offset = req.headers['last-event-id'] ?? '0'
    if (!/^[0-3]$/.test(offset)) return res.writeHead(400).end('bad offset')
    if (offset === '3') return res.writeHead(204).end()
    let id = Number(offset)
    res.writeHead(200, {'Content-Type':'text/event-stream','Cache-Control':'no-cache'})
    const timer = setInterval(() => {
      id++
      res.write('id: '+id+'\ndata: '+JSON.stringify({step:id})+'\n\n')
      if (id === 3) { clearInterval(timer); res.end() }
    }, 50)
    res.once('close', () => clearInterval(timer))
  })
}
