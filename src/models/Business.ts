import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IBusiness extends Document {
  ownerId: Types.ObjectId;
  businessName: string;
  description?: string;
  gstNumber: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  logo?: string;
  banner?: string;
  rating: number;
  totalReviews: number;
  createdAt: Date;
  updatedAt: Date;
}

const BusinessSchema = new Schema<IBusiness>(
  {
    ownerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    businessName: { type: String, required: true },
    description: { type: String },
    gstNumber: { type: String, required: true, unique: true },
    address: { type: String, required: true },
    city: { type: String, required: true, index: true },
    state: { type: String, required: true },
    pincode: { type: String, required: true },
    logo: { type: String },
    banner: { type: String },
    rating: { type: Number, default: 0 },
    totalReviews: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Business: Model<IBusiness> =
  mongoose.models.Business || mongoose.model<IBusiness>('Business', BusinessSchema);

export default Business;
