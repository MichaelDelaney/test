# FSBO Platform Frontend

Next.js 14 frontend for AI-powered FSBO home selling platform.

## Setup

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`

## Pages

- **Dashboard** (`/dashboard`) - Overview of listings, offers, messages, showings
- **Listing** (`/listing`) - Create new property listing with AI-generated description & price
- **Offers** (`/offers`) - View, create, and manage buyer offers
- **Analysis** (`/analysis`) - AI-powered offer ranking and recommendation
- **Messages** (`/messages`) - Inquiry inbox with buyer communications
- **Showings** (`/showings`) - Manage showing requests and availability

## Features

- Clean SaaS-style UI with Tailwind CSS
- Responsive design
- Form handling for all core features
- Mock data for demonstration
- Connected to backend API (configurable)

## Environment

Create `.env.local`:

```
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

## File Structure

```
frontend/
├── app/
│   ├── components/
│   ├── lib/
│   │   ├── api.js       (Backend API calls)
│   │   └── constants.js (Enums & constants)
│   ├── dashboard/
│   ├── listing/
│   ├── offers/
│   ├── analysis/
│   ├── messages/
│   ├── showings/
│   ├── layout.js        (Root layout with nav)
│   └── globals.css      (Tailwind styles)
├── package.json
├── next.config.js
└── tailwind.config.js
```

## Preview

The frontend includes:
- Interactive dashboard with stats
- Listing form with mock price calculation
- Offer management with details tracking
- Offer analysis with deterministic ranking
- Message inbox with reply interface
- Showing scheduler with availability management

All components use mock data initially - connect to backend in Phase 4.
