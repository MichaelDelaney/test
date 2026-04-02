import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import pool from './db.js';
import listingRoutes from './routes/listings.js';
import inquiryRoutes from './routes/inquiries.js';
import showingRoutes from './routes/showings.js';
import offerRoutes from './routes/offers.js';
import analysisRoutes from './routes/analysis.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// API Routes
app.use('/api/listing', listingRoutes);
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/showings', showingRoutes);
app.use('/api/offers', offerRoutes);
app.use('/api/analysis', analysisRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

export default app;
