export enum UserRole {
  USER = 'USER',
  SHOP_OWNER = 'SHOP_OWNER',
  ADMIN = 'ADMIN'
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  REJECTED = 'REJECTED'
}

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string; // New: For partner login
  role: UserRole;
  avatar?: string;
}

export interface City {
  id: string;
  name: string;
  state: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface Shop {
  id: string;
  ownerId: string;
  ownerLegalName: string;
  ownerAadhaar: string;
  name: string;
  cityId: string;
  categoryId: string;
  address: string;
  gstNumber: string;
  registrationDocUrl?: string;
  googleMapsUrl?: string;
  status: VerificationStatus;
  contact: string;
  website?: string;
  socials?: {
    instagram?: string;
    facebook?: string;
  };
  location: {
    lat: number;
    lng: number;
  };
  createdAt: string;
}

export interface Offer {
  id: string;
  shopId: string;
  title: string;
  description: string;
  discountValue: string;
  startDate: string;
  endDate: string;
  imageUrl?: string;
}

export interface AppState {
  currentUser: User | null;
  cities: City[];
  categories: Category[];
  shops: Shop[];
  offers: Offer[];
  selectedCityId: string | null;
  selectedCategoryId: string | null;
  viewingDate: string;
}
