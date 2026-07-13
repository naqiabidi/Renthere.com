import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IBooking extends Document {
  customerId: Types.ObjectId;
  productId: Types.ObjectId;
  businessId: Types.ObjectId;
  startDate: Date;
  endDate: Date;
  totalDays: number;
  subtotal: number;
  deposit: number;
  totalAmount: number;
  bookingStatus: 'pending' | 'accepted' | 'rejected' | 'cancelled' | 'active' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded' | 'failed';
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema = new Schema<IBooking>(
  {
    customerId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    productId: { type: Schema.Types.ObjectId, ref: 'Product', required: true, index: true },
    businessId: { type: Schema.Types.ObjectId, ref: 'Business', required: true, index: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    totalDays: { type: Number, required: true },
    subtotal: { type: Number, required: true },
    deposit: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    bookingStatus: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'cancelled', 'active', 'completed'],
      default: 'pending',
      index: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'paid', 'refunded', 'failed'],
      default: 'pending',
      index: true,
    },
    razorpayOrderId: { type: String },
    razorpayPaymentId: { type: String },
  },
  { timestamps: true }
);

const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>('Booking', BookingSchema);

export default Booking;
