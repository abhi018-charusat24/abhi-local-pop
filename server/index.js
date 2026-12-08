import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

import { seedIfEmpty } from './seed.js';
import { createRouter } from './router.js';

const PORT = Number(process.env.PORT || 5174);
const MONGODB_URI =
  process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/local-offer-pop';

const app = express();

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

await mongoose.connect(MONGODB_URI);
await seedIfEmpty();

app.use('/api', createRouter());

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${PORT}`);
});

