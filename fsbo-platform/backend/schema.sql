-- Listings table
CREATE TABLE IF NOT EXISTS listings (
  id SERIAL PRIMARY KEY,
  user_id UUID NOT NULL,
  address VARCHAR(255) NOT NULL,
  beds INT NOT NULL,
  baths DECIMAL(3,1) NOT NULL,
  sqft INT NOT NULL,
  price_suggested_min INT,
  price_suggested_max INT,
  description TEXT,
  status VARCHAR(50) DEFAULT 'draft',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Inquiries table (Lead inbox)
CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY,
  listing_id INT REFERENCES listings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  status VARCHAR(50) DEFAULT 'new',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Showings table
CREATE TABLE IF NOT EXISTS showings (
  id SERIAL PRIMARY KEY,
  listing_id INT REFERENCES listings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  buyer_name VARCHAR(255),
  buyer_email VARCHAR(255),
  requested_datetime TIMESTAMP,
  status VARCHAR(50) DEFAULT 'pending',
  response_datetime TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Offers table
CREATE TABLE IF NOT EXISTS offers (
  id SERIAL PRIMARY KEY,
  listing_id INT REFERENCES listings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  price DECIMAL(12,2) NOT NULL,
  financing_type VARCHAR(50) NOT NULL,
  down_payment_pct DECIMAL(5,2),
  inspection BOOLEAN DEFAULT FALSE,
  appraisal BOOLEAN DEFAULT FALSE,
  financing BOOLEAN DEFAULT FALSE,
  closing_days INT,
  concessions DECIMAL(12,2) DEFAULT 0,
  earnest_money DECIMAL(12,2),
  buyer_name VARCHAR(255),
  buyer_email VARCHAR(255),
  status VARCHAR(50) DEFAULT 'submitted',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Analyses table
CREATE TABLE IF NOT EXISTS analyses (
  id SERIAL PRIMARY KEY,
  listing_id INT REFERENCES listings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  analysis_data JSONB,
  recommended_offer_id INT REFERENCES offers(id),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Deal progress table
CREATE TABLE IF NOT EXISTS deal_progress (
  id SERIAL PRIMARY KEY,
  listing_id INT REFERENCES listings(id) ON DELETE CASCADE,
  user_id UUID NOT NULL,
  offer_id INT REFERENCES offers(id) ON DELETE CASCADE,
  stage VARCHAR(50) DEFAULT 'offer_submitted',
  stage_completed BOOLEAN DEFAULT FALSE,
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create indices for performance
CREATE INDEX IF NOT EXISTS idx_listings_user_id ON listings(user_id);
CREATE INDEX IF NOT EXISTS idx_inquiries_listing_id ON inquiries(listing_id);
CREATE INDEX IF NOT EXISTS idx_showings_listing_id ON showings(listing_id);
CREATE INDEX IF NOT EXISTS idx_offers_listing_id ON offers(listing_id);
CREATE INDEX IF NOT EXISTS idx_analyses_listing_id ON analyses(listing_id);
CREATE INDEX IF NOT EXISTS idx_deal_progress_listing_id ON deal_progress(listing_id);
