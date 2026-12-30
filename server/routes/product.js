import { Router } from 'express'
import productModel from '../models/product.js'

const router = Router()

router.get('/list', async (_req, res) => {
  try {
    res.json({ success: true, products: await productModel.find({}) })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.get('/single/:id', async (req, res) => {
  try {
    res.json({ success: true, product: await productModel.findById(req.params.id) })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.post('/add', async (req, res) => {
  try {
    const product = new productModel(req.body)
    await product.save()
    res.json({ success: true, message: 'Product Added', product })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

router.post('/remove/:id', async (req, res) => {
  try {
    await productModel.findByIdAndDelete(req.params.id)
    res.json({ success: true, message: 'Product Removed' })
  } catch (error) {
    res.json({ success: false, message: error.message })
  }
})

export default router
