import mongoose from 'mongoose'

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  offerPrice: { type: Number, required: true },
  weight: { type: String, required: true },
  category: { type: String, required: true },
  image1: { type: String, required: true },
  image2: { type: String, required: true },
  date: { type: Date, default: Date.now },
})

export default mongoose.models.Product || mongoose.model('Product', productSchema)
