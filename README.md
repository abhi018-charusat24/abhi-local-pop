
# ⚡️ Local Offer Pop

A vibrant, high-contrast local discovery platform. Find local offers on a daily calendar, manage your shop, and use AI to generate marketing copy.

## Features
- **Daily Calendar**: Explore discounts in Surat, Ahmedabad, and more.
- **Shop Dashboard**: Create and manage offers with ease.
- **AI Copywriter**: Use Google Gemini to generate catchy titles and descriptions.
- **Admin Panel**: Verify partners and keep the platform legit.
- **Persistent Storage**: Data stays saved in your browser's LocalStorage.

## Getting Started
1. `npm install`
2. Start MongoDB locally (or via Docker), then open MongoDB Compass and connect to:
   - `mongodb://127.0.0.1:27017`
3. Create `.env` and add:
   - `VITE_API_KEY=your_key`
   - `MONGODB_URI=mongodb://127.0.0.1:27017/local-offer-pop`
4. `npm run dev` (starts frontend + API)

## Tech Stack
- React 19
- Vite
- Tailwind CSS (Neo-brutalism / Pop style)
- Google Gemini API
