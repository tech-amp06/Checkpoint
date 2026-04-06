import { Router } from 'express'
import generateGemini from '../services/geminiApi.js'

const router = Router()

router.post('/gemini', async (req, res) => {
  return generateGemini(req, res)
})

export default router