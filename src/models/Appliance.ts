import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IAppliance extends Document {
  owner: Types.ObjectId;
  title: string;
  description: string;
  category: string;
  price: number;
  location: string;
  images: string[];
  availability: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ApplianceSchema = new Schema<IAppliance>(
  {
    owner: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    price: { type: Number, required: true },
    location: { type: String, required: true, index: true },
    images: { type: [String], default: [] },
    availability: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Appliance: Model<IAppliance> =
  mongoose.models.Appliance || mongoose.model<IAppliance>('Appliance', ApplianceSchema);

export default Appliance;
