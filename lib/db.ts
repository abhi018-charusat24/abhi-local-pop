import { Shop, Offer, User, VerificationStatus } from '../types';

async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init,
  });
  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      message = body?.error || message;
    } catch {
      // ignore
    }
    throw new Error(message);
  }
  return (await res.json()) as T;
}

export const db = {
  getShops: async (): Promise<Shop[]> => {
    return await api<Shop[]>('/shops');
  },
  
  getOffers: async (): Promise<Offer[]> => {
    return await api<Offer[]>('/offers');
  },

  getUsers: async (): Promise<User[]> => {
    return await api<User[]>('/users');
  },
  
  addShop: async (shop: Shop): Promise<void> => {
    await api<{ ok: true }>('/shops', { method: 'POST', body: JSON.stringify(shop) });
  },
  
  addUser: async (user: User): Promise<void> => {
    await api<{ ok: true }>('/users', { method: 'POST', body: JSON.stringify(user) });
  },
  
  updateShopStatus: async (id: string, status: VerificationStatus): Promise<void> => {
    await api<Shop>(`/shops/${encodeURIComponent(id)}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  },
  
  addOffer: async (offer: Offer): Promise<void> => {
    await api<{ ok: true }>('/offers', { method: 'POST', body: JSON.stringify(offer) });
  },
  
  deleteOffer: async (id: string): Promise<void> => {
    await api<{ ok: true }>(`/offers/${encodeURIComponent(id)}`, { method: 'DELETE' });
  },

  authenticate: async (email: string, password?: string): Promise<User | null> => {
    try {
      return await api<User>('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      });
    } catch {
      return null;
    }
  }
};
