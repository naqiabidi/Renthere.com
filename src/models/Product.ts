import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IProduct extends Document {
  businessId: Types.ObjectId;
  categoryId: Types.ObjectId;
  title: string;
  description: string;
  images: string[];
  pricePerDay: number;
  securityDeposit: number;
  availableQuantity: number;
  city: string;
  address: string;
  specifications?: any;
  availabilityCalendar: Date[]; // Dates that are blocked/unavailable
  rating: number;
  totalReviews: number;
  status: 'active' | 'inactive';
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', required: true, index: true },
    categoryId: { type: Schema.Types.ObjectId, ref: 'Category', required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    pricePerDay: { type: Number, required: true },
    securityDeposit: { type: Number, required: true },
    availableQuantity: { type: Number, required: true, default: 1 },
    city: { type: String, required: true, index: true },
    address: { type: String, required: true },
    specifications: { type: Schema.Types.Map, of: String, default: {} },
    availabilityCalendar: { type: [Date], default: [] },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'inactive'], default: 'active', index: true },
  },
  { timestamps: true }
);

const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);

export default Product;
