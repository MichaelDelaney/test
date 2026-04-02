# FSBO Platform - AI-Powered Home Selling MVP

An AI-assisted platform for homeowners to sell their properties without a realtor.

## Project Structure

```
fsbo-platform/
├── backend/
│   ├── routes/
│   │   ├── listings.js       (Feature 1: Listing Setup)
│   │   ├── inquiries.js      (Feature 3: Lead Inbox)
│   │   ├── showings.js       (Feature 4: Showing Scheduler)
│   │   ├── offers.js         (Feature 5: Offer Intake)
│   │   └── analysis.js       (Feature 6: Offer Analyzer)
│   ├── utils/
│   │   └── analyzer.js       (Deterministic offer ranking logic)
│   ├── server.js
│   ├── db.js
│   ├── schema.sql
│   └── package.json
└── frontend/
    └── [Next.js app - to be built in Phase 3]
```

## Phase 1: Backend Setup & APIs ✅ COMPLETE

### What's been created:

1. **Express server** with CORS and JSON middleware
2. **PostgreSQL schema** with 6 tables:
   - `listings` - Property listings
   - `inquiries` - Buyer messages
   - `showings` - Showing requests
   - `offers` - Buyer offers
   - `analyses` - Offer analysis results
   - `deal_progress` - Deal tracking

3. **API Endpoints** (all ready to test):

#### Feature 1: Listing Setup
- `POST /api/listing/generate` - Create listing with suggested price & description
- `GET /api/listing/:id` - Get listing details

#### Feature 3: Lead Inbox
- `POST /api/inquiries/create` - Add inquiry
- `GET /api/inquiries` - List all inquiries
- `PUT /api/inquiries/:id` - Update inquiry status

#### Feature 4: Showing Scheduler
- `POST /api/showings/request` - Request a showing
- `POST /api/showings/respond` - Accept/reject showing
- `GET /api/showings` - List showings

#### Feature 5: Offer Intake
- `POST /api/offers/create` - Submit an offer
- `GET /api/offers` - List offers
- `POST /api/offers/parse` - Parse offer from text (stub for AI)

#### Feature 6: Offer Analyzer
- `POST /api/analysis/run` - Analyze & rank offers using deterministic logic

4. **Offer Analyzer Logic** (deterministic - no AI needed):
   - Calculates net price after concessions and fees
   - Risk scoring based on financing type & contingencies
   - Ranks offers by score = net - (risk × $2,000)

## Setup Instructions

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Setup PostgreSQL Database

You have two options:

**Option A: Local PostgreSQL (recommended for dev)**
```bash
# Install PostgreSQL locally, then:
createdb fsbo_platform

# Apply schema
psql fsbo_platform < schema.sql
```

**Option B: Supabase (cloud option)**
- Go to https://supabase.com
- Create new project
- Get connection string
- Apply schema via Supabase SQL editor

### 3. Configure Environment

```bash
# Copy and edit .env
cp .env.example .env

# Edit .env with your DATABASE_URL and OPENAI_API_KEY
```

### 4. Start Server

```bash
npm run dev
```

Server will run on `http://localhost:3001`

### 5. Test a Listing Creation

```bash
curl -X POST http://localhost:3001/api/listing/generate \
  -H "Content-Type: application/json" \
  -d '{
    "address": "123 Main St, Austin, TX",
    "beds": 3,
    "baths": 2,
    "sqft": 2000,
    "userId": "user-123"
  }'
```

---

## Next Steps

**Phase 2: Offer Analyzer Logic** ✅ (Already implemented in Phase 1)
- Deterministic ranking system
- Risk scoring

**Phase 3: Frontend Basic Pages** (Ready to build)
- `/dashboard` - Overview
- `/listing` - Create listing
- `/offers` - View & manage offers
- `/analysis` - Analyze offers
- `/messages` - Inquiry inbox
- `/showings` - Showing scheduler

**Phase 4: Connect Frontend to Backend**

**Phase 5: Add AI Features**
- AI-generated descriptions
- AI offer parsing
- Counter-offer generation

---

## API Response Examples

### Create Listing
```json
{
  "listing": {
    "id": 1,
    "user_id": "user-123",
    "address": "123 Main St, Austin, TX",
    "beds": 3,
    "baths": 2,
    "sqft": 2000,
    "price_suggested_min": 360000,
    "price_suggested_max": 440000,
    "description": "Beautiful 3/2 home with 2000 sqft...",
    "status": "active"
  },
  "priceRange": { "min": 360000, "max": 440000 },
  "description": "Beautiful 3/2 home with 2000 sqft..."
}
```

### Analyze Offers
```json
{
  "analysis": [
    {
      "id": 1,
      "price": 420000,
      "net": 410000,
      "riskScore": 4,
      "rankingScore": 402000,
      "financingType": "cash"
    }
  ],
  "recommended": {
    "id": 1,
    "rankingScore": 402000
  }
}
```

---

## Summary

✅ Complete backend with all APIs
✅ PostgreSQL schema ready
✅ Deterministic offer analyzer
✅ Mock data endpoints ready
✅ Next.js frontend with 6 pages
✅ Tailwind CSS styling
✅ Mock data throughout UI

## Frontend Pages (Phase 3) ✅

All 6 pages fully built with clean UX:

1. **Dashboard** - Overview stats & quick actions
2. **Listing** - Create property with AI-generated description
3. **Offers** - Manage offers with detailed tracking
4. **Analysis** - Comparison table with risk scoring
5. **Messages** - Inquiry inbox with reply interface
6. **Showings** - Scheduler with acceptance/rejection

**Ready for Phase 4: Backend-Frontend Integration**

