import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import pool from '../db.js';

const router = express.Router();

// POST /listing/generate - Create listing with AI-generated description
router.post('/generate', async (req, res) => {
  try {
    const { address, beds, baths, sqft, userId } = req.body;

    if (!address || !beds || !baths || !sqft || !userId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    // Mock price range calculation (deterministic)
    const pricePerSqft = 200; // Simple mock logic
    const baseSuggestedPrice = sqft * pricePerSqft;
    const priceSuggestedMin = Math.floor(baseSuggestedPrice * 0.9);
    const priceSuggestedMax = Math.floor(baseSuggestedPrice * 1.1);

    // Mock AI-generated description
    const description = `Beautiful ${beds}/${baths} home with ${sqft} sqft. Located at ${address}. Ready for your family.`;

    const result = await pool.query(
      `INSERT INTO listings (user_id, address, beds, baths, sqft, price_suggested_min, price_suggested_max, description, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'active')
       RETURNING *`,
      [userId, address, beds, baths, sqft, priceSuggestedMin, priceSuggestedMax, description]
    );

    res.json({
      listing: result.rows[0],
      priceRange: { min: priceSuggestedMin, max: priceSuggestedMax },
      description,
    });
  } catch (err) {
    console.error('Error generating listing:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /listing/:id - Get listing by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM listings WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Listing not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
