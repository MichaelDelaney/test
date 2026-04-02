import express from 'express';
import pool from '../db.js';
import { analyzeOffers } from '../utils/analyzer.js';

const router = express.Router();

// POST /analysis/run - Analyze offers for a listing
router.post('/run', async (req, res) => {
  try {
    const { listingId, userId } = req.body;

    if (!listingId || !userId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Get all offers for the listing
    const offersResult = await pool.query(
      'SELECT * FROM offers WHERE listing_id = $1 ORDER BY created_at ASC',
      [listingId]
    );

    const offers = offersResult.rows;

    if (offers.length === 0) {
      return res.status(400).json({ error: 'No offers to analyze' });
    }

    // Run analysis
    const analysis = analyzeOffers(offers);

    // Store analysis
    const result = await pool.query(
      `INSERT INTO analyses (listing_id, user_id, analysis_data, recommended_offer_id)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [listingId, userId, JSON.stringify(analysis), analysis.recommendedOfferId]
    );

    res.json({
      analysis: analysis.rankedOffers,
      recommended: analysis.recommended,
      analysisId: result.rows[0].id,
    });
  } catch (err) {
    console.error('Error running analysis:', err);
    res.status(500).json({ error: err.message });
  }
});

export default router;
