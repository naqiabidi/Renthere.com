import mongoose, { Schema, Document, Model } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  image?: string;
  role: 'user' | 'admin' | 'CUSTOMER' | 'BUSINESS' | 'ADMIN';
  mobileNumber?: string;
  rolePreference?: 'customer' | 'business';
  
  // B2B Enterprise specific fields
  companyName?: string;
  companyEmail?: string;
  companyPhone?: string;
  gstNumber?: string;
  businessRegistrationNumber?: string;
  businessAddress?: string;
  city?: string;
  state?: string;
  pincode?: string;
  contactPersonName?: string;
  designation?: string;
  contactPersonMobileNumber?: string;
  verificationStatus?: 'Pending' | 'Approved' | 'Rejected' | 'Suspended';
  
  createdAt: Date;
  updatedAt: Date;
}

const UserSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String },
    image: { type: String },
    role: { type: String, enum: ['user', 'admin', 'CUSTOMER', 'BUSINESS', 'ADMIN'], default: 'CUSTOMER' },
    mobileNumber: { type: String },
    rolePreference: { type: String, enum: ['customer', 'business'], default: 'customer' },
    
    // B2B Enterprise fields
    companyName: { type: String },
    companyEmail: { type: String },
    companyPhone: { type: String },
    gstNumber: { type: String },
    businessRegistrationNumber: { type: String },
    businessAddress: { type: String },
    city: { type: String },
    state: { type: String },
    pincode: { type: String },
    contactPersonName: { type: String },
    designation: { type: String },
    contactPersonMobileNumber: { type: String },
    verificationStatus: { 
      type: String, 
      enum: ['Pending', 'Approved', 'Rejected', 'Suspended'], 
      default: 'Pending' 
    },
  },
  { timestamps: true }
);

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
