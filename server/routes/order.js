import { Router } from 'express'
import orderModel from '../models/order.js'

const router = Router()

router.post('/place', async (req, res) => {
  try {
    const { userId, items, address, paymentMethod, amount } = req.body
    const order = await orderModel.create({ userId, items, address, paymentMethod, amount })
    res.json({ success: true, message: 'Order Placed', order })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.get('/list', async (_req, res) => {
  try {
    res.json({ success: true, orders: await orderModel.find({}) })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.get('/userorders/:userId', async (req, res) => {
  try {
    res.json({ success: true, orders: await orderModel.find({ userId: req.params.userId }) })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.post('/status', async (req, res) => {
  try {
    const { orderId, status } = req.body
    await orderModel.findByIdAndUpdate(orderId, { status })
    res.json({ success: true, message: 'Status Updated' })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

export default router
