import mongoose from 'mongoose';

const ShopSchema = new mongoose.Schema({
  name: { type: String, required: true },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], required: true } // [longitude, latitude]
  },
  address: { type: String, required: true },
  city: { type: String, required: true },
  category: { type: String, required: true }, // e.g., 'clothing', 'electronics'
  description: { type: String },
  openingHours: { type: String },
  images: [{ type: String }],
  views: { type: Number, default: 0 },
  interestCount: { type: Number, default: 0 }
}, { timestamps: true });

ShopSchema.index({ location: '2dsphere' });

export default mongoose.model('Shop', ShopSchema);
