import express from 'express';
import { OfferModel, ShopModel, UserModel } from './models.js';

export function createRouter() {
  const router = express.Router();

  // Shops
  router.get('/shops', async (_req, res) => {
    const shops = await ShopModel.find({}).lean();
    res.json(shops);
  });

  router.post('/shops', async (req, res) => {
    const shop = req.body;
    await ShopModel.create(shop);
    res.status(201).json({ ok: true });
  });

  router.patch('/shops/:id/status', async (req, res) => {
    const { id } = req.params;
    const { status } = req.body || {};
    const updated = await ShopModel.findOneAndUpdate(
      { id },
      { $set: { status } },
      { new: true }
    ).lean();
    if (!updated) return res.status(404).json({ error: 'Shop not found' });
    res.json(updated);
  });

  // Offers
  router.get('/offers', async (_req, res) => {
    const offers = await OfferModel.find({}).lean();
    res.json(offers);
  });

  router.post('/offers', async (req, res) => {
    const offer = req.body;
    await OfferModel.create(offer);
    res.status(201).json({ ok: true });
  });

  router.delete('/offers/:id', async (req, res) => {
    const { id } = req.params;
    const deleted = await OfferModel.findOneAndDelete({ id }).lean();
    if (!deleted) return res.status(404).json({ error: 'Offer not found' });
    res.json({ ok: true });
  });

  // Users
  router.get('/users', async (_req, res) => {
    const users = await UserModel.find({}).lean();
    res.json(users);
  });

  router.post('/users', async (req, res) => {
    const user = req.body;
    await UserModel.create(user);
    res.status(201).json({ ok: true });
  });

  router.post('/auth/login', async (req, res) => {
    const { email, password } = req.body || {};
    const user = await UserModel.findOne({ email }).lean();
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });
    if (password && user.password !== password)
      return res.status(401).json({ error: 'Invalid credentials' });
    res.json(user);
  });

  return router;
}
