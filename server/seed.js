import { UserModel, ShopModel, OfferModel } from './models.js';

const getDate = (offset) => {
  const d = new Date();
  d.setDate(d.getDate() + offset);
  return d.toISOString().split('T')[0];
};

const INITIAL_SHOPS = [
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
    status: 'VERIFIED',
    contact: '0261-1234567',
    location: { lat: 21.1702, lng: 72.8311 },
    createdAt: new Date().toISOString(),
  },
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
    status: 'VERIFIED',
    contact: '079-22334455',
    location: { lat: 23.0225, lng: 72.5714 },
    createdAt: new Date().toISOString(),
  },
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
    status: 'PENDING',
    contact: '02692-221133',
    location: { lat: 22.5645, lng: 72.9289 },
    createdAt: new Date().toISOString(),
  },
];

const INITIAL_OFFERS = [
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

export async function seedIfEmpty() {
  const [usersCount, shopsCount, offersCount] = await Promise.all([
    UserModel.countDocuments({}),
    ShopModel.countDocuments({}),
    OfferModel.countDocuments({}),
  ]);

  if (usersCount === 0) {
    await UserModel.insertMany([
      {
        id: 'admin1',
        name: 'System Admin',
        email: 'admin@localpop.com',
        role: 'ADMIN',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=admin',
      },
      {
        id: 'owner1',
        name: 'Raj Patel',
        email: 'raj@shop.com',
        password: 'password123',
        role: 'SHOP_OWNER',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=raj',
      },
    ]);
  }

  if (shopsCount === 0) {
    await ShopModel.insertMany(INITIAL_SHOPS);
  }

  if (offersCount === 0) {
    await OfferModel.insertMany(INITIAL_OFFERS);
  }
}

