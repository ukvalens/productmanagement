import { Schema, model, Document } from 'mongoose';

export interface IProduct extends Document {
  name?: string;
  description?: string;
  price?: number;
  category?: string;
  stock?: number;
  sku?: string;
  brand?: string;
  images?: string[];
  isActive?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const productSchema = new Schema({
  name: { type: String },
  description: { type: String },
  price: { type: Number },
  category: { type: String },
  stock: { type: Number },
   sku: { type: String },
  brand: { type: String },
  images: [{ type: String }],
  isActive: { type: Boolean, default: true }
}, {
  timestamps: true
});

export const Product = model('Product', productSchema);