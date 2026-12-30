import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import userModel from '../models/user.js'

const router = Router()

router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body
    if (await userModel.findOne({ email })) {
      return res.json({ success: false, message: 'User already exists' })
    }
    const hashed = await bcrypt.hash(password, 10)
    const user = await userModel.create({ name, email, password: hashed })
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' })
    res.json({ success: true, token, user: { name, email } })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await userModel.findOne({ email })
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.json({ success: false, message: 'Invalid credentials' })
    }
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || 'secret', { expiresIn: '30d' })
    res.json({ success: true, token, user: { name: user.name, email } })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.get('/list', async (_req, res) => {
  try {
    res.json({ success: true, users: await userModel.find({}, '-password') })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

export default router
