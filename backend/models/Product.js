import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  shop: { type: mongoose.Schema.Types.ObjectId, ref: 'Shop', required: true },
  price: { type: Number, required: true },
  description: { type: String },
  category: { type: String },
  images: [{ type: String }],
  stock: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  views: { type: Number, default: 0 }
}, { timestamps: true });

export default mongoose.model('Product', ProductSchema);
