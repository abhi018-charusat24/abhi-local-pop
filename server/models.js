import mongoose from 'mongoose';

const { Schema } = mongoose;

const UserSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String },
    role: { type: String, required: true, enum: ['USER', 'SHOP_OWNER', 'ADMIN'] },
    avatar: { type: String },
  },
  { timestamps: true }
);

const ShopSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    ownerId: { type: String, required: true, index: true },
    ownerLegalName: { type: String, required: true },
    ownerAadhaar: { type: String, required: true },
    name: { type: String, required: true },
    cityId: { type: String, required: true, index: true },
    categoryId: { type: String, required: true, index: true },
    address: { type: String, required: true },
    gstNumber: { type: String, required: true },
    registrationDocUrl: { type: String },
    googleMapsUrl: { type: String },
    status: { type: String, required: true, enum: ['PENDING', 'VERIFIED', 'REJECTED'], index: true },
    contact: { type: String, required: true },
    website: { type: String },
    socials: {
      instagram: { type: String },
      facebook: { type: String },
    },
    location: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    createdAt: { type: String, required: true },
  },
  { timestamps: true }
);

const OfferSchema = new Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    shopId: { type: String, required: true, index: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    discountValue: { type: String, required: true },
    startDate: { type: String, required: true, index: true },
    endDate: { type: String, required: true, index: true },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export const UserModel = mongoose.model('User', UserSchema);
export const ShopModel = mongoose.model('Shop', ShopSchema);
export const OfferModel = mongoose.model('Offer', OfferSchema);
