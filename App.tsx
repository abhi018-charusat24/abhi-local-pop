
import React, { useState, useEffect, useMemo } from 'react';
import { User, UserRole, Shop, Offer, VerificationStatus } from './types';
import { CITIES, CATEGORIES } from './constants';
import { formatDate } from './utils';
import { db } from './lib/db';

// Views
import HomeView from './views/HomeView';
import ShopDashboard from './views/ShopDashboard';
import AdminPanel from './views/AdminPanel';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import OnboardingView from './views/OnboardingView';
import ShopDetailView from './views/ShopDetailView';
import BecomePartnerView from './views/BecomePartnerView';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [shops, setShops] = useState<Shop[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [selectedCityId, setSelectedCityId] = useState<string | null>(CITIES[0].id);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [viewingDate, setViewingDate] = useState<string>(formatDate(new Date()));
  const [view, setView] = useState<'home' | 'dashboard' | 'admin' | 'onboarding' | 'shop-detail' | 'become-partner'>('home');
  const [selectedShopId, setSelectedShopId] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Load initial data from "Database"
  useEffect(() => {
    const loadData = async () => {
      const [dbShops, dbOffers] = await Promise.all([db.getShops(), db.getOffers()]);
      setShops(dbShops);
      setOffers(dbOffers);
      setIsLoading(false);
    };
    loadData();
  }, []);

  const currentShop = useMemo(() => {
    if (!user) return null;
    return shops.find(s => s.ownerId === user.id) || null;
  }, [user, shops]);

  const handleLogin = (role: UserRole) => {
    const mockUser: User = {
      id: role === UserRole.ADMIN ? 'admin1' : (role === UserRole.SHOP_OWNER ? `owner-${Date.now()}` : `user-${Date.now()}`),
      name: role === UserRole.ADMIN ? 'System Admin' : (role === UserRole.SHOP_OWNER ? 'New Partner' : 'Cool Shopper'),
      email: `${role.toLowerCase()}@example.com`,
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${role}-${Date.now()}`
    };
    setUser(mockUser);
    setIsAuthModalOpen(false);
    
    if (role === UserRole.SHOP_OWNER) {
      setView('onboarding');
    } else if (role === UserRole.ADMIN) {
      setView('admin');
    } else {
      setView('home');
    }
  };

  const handlePartnerLogin = async (email: string, pass: string) => {
    const authenticatedUser = await db.authenticate(email, pass);
    if (!authenticatedUser) {
      throw new Error('User not found or password incorrect');
    }

    // After auth, check if the shop exists and its status
    const allShops = await db.getShops();
    const shop = allShops.find(s => s.ownerId === authenticatedUser.id);
    
    setUser(authenticatedUser);
    setIsAuthModalOpen(false);

    if (shop) {
      setShops(allShops);
      setView('dashboard');
    } else {
      setView('onboarding');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setView('home');
  };

  const submitOnboarding = async (shopData: Partial<Shop>, auth: Partial<User>) => {
    // 1. Create User ID
    const userId = `owner-${Date.now()}`;
    
    // 2. Create the persistent user account
    const newUser: User = {
      id: userId,
      email: auth.email || '',
      password: auth.password,
      name: shopData.ownerLegalName || 'New Partner',
      role: UserRole.SHOP_OWNER,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userId}`
    };
    
    // 3. Add to User DB
    await db.addUser(newUser);

    // 4. Create Shop
    const newShop: Shop = {
      id: `shop-${Date.now()}`,
      ownerId: userId,
      ownerLegalName: shopData.ownerLegalName || '',
      ownerAadhaar: shopData.ownerAadhaar || '',
      name: shopData.name || '',
      cityId: shopData.cityId || '',
      categoryId: shopData.categoryId || '',
      address: shopData.address || '',
      gstNumber: shopData.gstNumber || '',
      registrationDocUrl: shopData.registrationDocUrl || '',
      googleMapsUrl: shopData.googleMapsUrl || '',
      status: VerificationStatus.PENDING,
      contact: shopData.contact || '',
      website: shopData.website || '',
      socials: shopData.socials || { instagram: '', facebook: '' },
      location: { lat: 21.17, lng: 72.83 },
      createdAt: new Date().toISOString(),
    };

    // 5. Add to Shop DB
    await db.addShop(newShop);
    
    // 6. Refresh Local State
    const [updatedShops] = await Promise.all([db.getShops()]);
    setShops(updatedShops);
    setUser(newUser);
    setView('dashboard');
  };

  const handleAddOffer = async (offerData: Omit<Offer, 'id'>) => {
    const newOffer = { ...offerData, id: `off-${Date.now()}` };
    await db.addOffer(newOffer);
    setOffers(prev => [...prev, newOffer]);
  };

  const handleDeleteOffer = async (id: string) => {
    await db.deleteOffer(id);
    setOffers(prev => prev.filter(o => o.id !== id));
  };

  const handleVerifyShop = async (shopId: string, status: VerificationStatus) => {
    await db.updateShopStatus(shopId, status);
    setShops(prev => prev.map(s => s.id === shopId ? { ...s, status } : s));
  };

  if (isLoading) {
    return (
      <div className="app-loading">
        <div>
          <div className="app-loading-icon pop-border pop-shadow animate-bounce">
            <i className="fa-solid fa-bolt"></i>
          </div>
          <h1 className="app-loading-text">WAKING UP THE DB...</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="app-wrapper">
      <Navbar 
        user={user} 
        onLogin={() => setIsAuthModalOpen(true)}
        onLogout={handleLogout}
        onLogoClick={() => setView('home')}
        onDashboardClick={() => setView('dashboard')}
        onAdminClick={() => setView('admin')}
        onBecomeOwner={() => {
           if (!user) setView('become-partner');
           else setView(currentShop ? 'dashboard' : 'onboarding');
        }}
      />

      <main className="app-main container">
        {view === 'home' && (
          <HomeView 
            cities={CITIES}
            categories={CATEGORIES}
            shops={shops}
            offers={offers}
            selectedCityId={selectedCityId}
            onCityChange={setSelectedCityId}
            selectedCategoryId={selectedCategoryId}
            onCategoryChange={setSelectedCategoryId}
            viewingDate={viewingDate}
            onDateChange={setViewingDate}
            onShopClick={(id) => { setSelectedShopId(id); setView('shop-detail'); }}
          />
        )}

        {view === 'become-partner' && (
          <BecomePartnerView 
            onJoin={() => setView('onboarding')} 
            onLogin={() => setIsAuthModalOpen(true)}
            onBack={() => setView('home')} 
          />
        )}

        {view === 'shop-detail' && selectedShopId && (
          <ShopDetailView 
            shop={shops.find(s => s.id === selectedShopId)!}
            offers={offers.filter(o => o.shopId === selectedShopId)}
            cities={CITIES}
            onBack={() => setView('home')}
          />
        )}

        {view === 'onboarding' && (
          <OnboardingView 
            cities={CITIES}
            categories={CATEGORIES}
            onSubmit={submitOnboarding}
            onCancel={() => setView('home')}
          />
        )}

        {view === 'dashboard' && user && currentShop && (
          <ShopDashboard 
            user={user}
            shop={currentShop}
            offers={offers.filter(o => o.shopId === currentShop.id)}
            onAddOffer={handleAddOffer}
            onDeleteOffer={handleDeleteOffer}
          />
        )}

        {view === 'admin' && user?.role === UserRole.ADMIN && (
          <AdminPanel 
            shops={shops}
            onVerify={handleVerifyShop}
          />
        )}
      </main>

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        onSelectRole={handleLogin}
        onPartnerLogin={handlePartnerLogin}
        onPartnerRegister={() => { setIsAuthModalOpen(false); setView('onboarding'); }}
      />

      <footer className="app-footer">
        <div className="container">
          <div className="app-footer-socials">
            <i className="fa-brands fa-instagram"></i>
            <i className="fa-brands fa-twitter"></i>
            <i className="fa-brands fa-tiktok"></i>
          </div>
          <p className="app-footer-copyright">&copy; 2024 LOCAL OFFER POP • NO LIMITS</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
