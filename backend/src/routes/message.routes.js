// Routes untuk pesan (dilindungi authMiddleware di app.js).
import { Router } from 'express'
import * as messageController from '../controllers/message.controller.js'

const router = Router()

router.post('/send-test', messageController.sendTest)

export default router
