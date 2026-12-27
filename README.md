# BanaoSite

Form-first website builder for Indian local businesses (Clinics, Medical Stores, Cafes, Portfolios, Salons).

## Projects
- `BanaoSite_backend/` — Express + TypeScript API (local JSON store out of the box, optional MongoDB via `MONGODB_URI`, Cloudinary/local uploads, Email OTP + Demo auth, Razorpay/test checkout).
- `BanaoSite_web/` — Next.js App Router + TypeScript + Tailwind CSS + `@puckeditor/core` + `motion` + `matter-js`.

## Run Locally (Zero Config)

### 1. Start the Backend (`http://localhost:4000`)
```bash
cd BanaoSite_backend
npm run dev
```

### 2. Start the Frontend (`http://localhost:3000`)
```bash
cd BanaoSite_web
npm run dev
```

### Pre-seeded Demo Data
- Demo owner account: `demo@banaosite.in` (1-click sign-in on `/login` or `/dashboard`)
- Pre-published sample sites:
  - `http://localhost:3000/site/citycare` (or `http://citycare.localhost:3000`)
  - `http://localhost:3000/site/banyancafe` (or `http://banyancafe.localhost:3000`)

## Optional Production Credentials
Copy `.env.example` to `.env` in `BanaoSite_backend/` and `.env.local` in `BanaoSite_web/` when ready to connect:
- `MONGODB_URI` (MongoDB Atlas / local MongoDB)
- `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`
- `GOOGLE_CLIENT_ID`
