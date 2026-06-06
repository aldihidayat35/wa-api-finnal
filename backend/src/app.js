// Express app: middleware, route mounting, dan global error handler.
import express from 'express'
import cors from 'cors'
import { env } from './config/env.js'
import authRoutes from './routes/auth.routes.js'
import sessionRoutes from './routes/session.routes.js'
import messageRoutes from './routes/message.routes.js'
import { authMiddleware } from './middleware/auth.middleware.js'
import { errorResponse } from './utils/response.js'

const app = express()

// Middleware global
app.use(cors({ origin: env.CLIENT_URL, credentials: true }))
app.use(express.json({ limit: '1mb' }))

// Health check (tidak perlu auth)
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'OK', timestamp: new Date().toISOString() })
})

// Public routes
app.use('/api/auth', authRoutes)

// Protected routes
app.use('/api/sessions', authMiddleware, sessionRoutes)
app.use('/api/messages', authMiddleware, messageRoutes)

// 404 handler
app.use((req, res) => {
  return errorResponse(res, `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`, 404)
})

// Global error handler
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error('[error]', err)
  return errorResponse(res, err.message || 'Internal server error', err.status || 500)
})

export default app
