
import { City, Category, Shop, Offer, User, UserRole, VerificationStatus } from './types';

export const CITIES: City[] = [
  { id: '1', name: 'Surat', state: 'Gujarat' },
  { id: '2', name: 'Ahmedabad', state: 'Gujarat' },
  { id: '3', name: 'Nadiad', state: 'Gujarat' },
  { id: '4', name: 'Anand', state: 'Gujarat' },
  { id: '5', name: 'Vidyanagar', state: 'Gujarat' },
];

export const CATEGORIES: Category[] = [
  { id: 'cat1', name: 'Food & Dining', icon: 'fa-utensils' },
  { id: 'cat2', name: 'Fashion & Clothing', icon: 'fa-shirt' },
  { id: 'cat3', name: 'Electronics', icon: 'fa-laptop' },
  { id: 'cat4', name: 'Spa & Salon', icon: 'fa-spa' },
  { id: 'cat5', name: 'Grocery', icon: 'fa-cart-shopping' },
  { id: 'cat6', name: 'Jewelry', icon: 'fa-gem' },
];

// Helper to generate a date relative to today
const getDate = (offset: number) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
};

export const INITIAL_SHOPS: Shop[] = [
  // Fixed: Added ownerLegalName and ownerAadhaar to match the Shop interface
  {
    id: 'shop1',
    ownerId: 'owner1',
    ownerLegalName: 'Raj Patel',
    ownerAadhaar: '123456789012',
    name: 'Surat Diamond Foods',
    cityId: '1',
    categoryId: 'cat1',
    address: 'Vesu Main Road, Surat',
    gstNumber: '24AAAAA0000A1Z5',
    status: VerificationStatus.VERIFIED,
    contact: '0261-1234567',
    location: { lat: 21.1702, lng: 72.8311 },
    createdAt: new Date().toISOString(),
  },
  // Fixed: Added ownerLegalName and ownerAadhaar to match the Shop interface
  {
    id: 'shop2',
    ownerId: 'owner2',
    ownerLegalName: 'Sanjay Shah',
    ownerAadhaar: '987654321098',
    name: 'Ahmedabad Heritage Silks',
    cityId: '2',
    categoryId: 'cat2',
    address: 'C.G. Road, Ahmedabad',
    gstNumber: '24BBBBB1111B2Z6',
    status: VerificationStatus.VERIFIED,
    contact: '079-22334455',
    location: { lat: 23.0225, lng: 72.5714 },
    createdAt: new Date().toISOString(),
  },
  // Fixed: Added ownerLegalName and ownerAadhaar to match the Shop interface
  {
    id: 'shop3',
    ownerId: 'owner3',
    ownerLegalName: 'Amit Desai',
    ownerAadhaar: '555566667777',
    name: 'Anand Dairy Hub',
    cityId: '4',
    categoryId: 'cat5',
    address: 'Amul Dairy Road, Anand',
    gstNumber: '24CCCCC2222C3Z7',
    status: VerificationStatus.PENDING,
    contact: '02692-221133',
    location: { lat: 22.5645, lng: 72.9289 },
    createdAt: new Date().toISOString(),
  },
];

export const INITIAL_OFFERS: Offer[] = [
  {
    id: 'off1',
    shopId: 'shop1',
    title: 'Buy 1 Get 1 Free Thali',
    description: 'Special weekend offer on all Gujarati Thalis.',
    discountValue: '50%',
    startDate: getDate(-2),
    endDate: getDate(5),
    imageUrl: 'https://picsum.photos/seed/food/400/300',
  },
  {
    id: 'off2',
    shopId: 'shop2',
    title: 'Wedding Collection 20% Off',
    description: 'Exclusive discounts on ethnic wear for the wedding season.',
    discountValue: '20%',
    startDate: getDate(0),
    endDate: getDate(10),
    imageUrl: 'https://picsum.photos/seed/fashion/400/300',
  },
  {
    id: 'off3',
    shopId: 'shop1',
    title: 'Free Dessert',
    description: 'Free sizzling brownie with orders above ₹500.',
    discountValue: '₹150 Value',
    startDate: getDate(-5),
    endDate: getDate(2),
    imageUrl: 'https://picsum.photos/seed/dessert/400/300',
  },
];
