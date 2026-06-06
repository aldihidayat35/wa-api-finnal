// Server bootstrap: HTTP + Socket.IO + restore sessions dari disk.
import http from 'node:http'
import { Server as SocketIOServer } from 'socket.io'
import app from './app.js'
import { env } from './config/env.js'
import * as baileysService from './services/baileys.service.js'

const server = http.createServer(app)

const io = new SocketIOServer(server, {
  cors: {
    origin: env.CLIENT_URL,
    methods: ['GET', 'POST'],
    credentials: true,
  },
})

// Share io ke controllers via app.locals
app.locals.io = io

io.on('connection', (socket) => {
  console.log(`[socket] client connected: ${socket.id}`)
  socket.on('disconnect', (reason) => {
    console.log(`[socket] client disconnected: ${socket.id} (${reason})`)
  })
})

const start = async () => {
  try {
    // Restore session dari folder sebelum listen, supaya client yang baru connect
    // langsung mendapat status real (bukan "kosong") via GET /api/sessions.
    await baileysService.init(io)
  } catch (err) {
    console.error('[start] gagal restore sessions:', err.message)
  }

  server.listen(env.PORT, () => {
    console.log(`[server] listening on http://localhost:${env.PORT}`)
    console.log(`[server] CORS origin: ${env.CLIENT_URL}`)
  })
}

start()
