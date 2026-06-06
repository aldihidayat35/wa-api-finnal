// Routes untuk session WhatsApp (semua endpoint dilindungi authMiddleware di app.js).
import { Router } from 'express'
import * as sessionController from '../controllers/session.controller.js'

const router = Router()

router.get('/', sessionController.list)
router.post('/', sessionController.create)
router.post('/:sessionId/reconnect', sessionController.reconnect)
router.delete('/:sessionId', sessionController.remove)

export default router
