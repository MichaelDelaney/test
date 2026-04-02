import express from 'express';
import pool from '../db.js';

const router = express.Router();

// POST /offers/create - Create an offer
router.post('/create', async (req, res) => {
  try {
    const {
      listingId,
      userId,
      price,
      financingType,
      downPaymentPct,
      inspection,
      appraisal,
      financing,
      closingDays,
      concessions,
      earnestMoney,
      buyerName,
      buyerEmail,
    } = req.body;

    if (!listingId || !userId || !price || !financingType) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO offers 
       (listing_id, user_id, price, financing_type, down_payment_pct, inspection, appraisal, financing, closing_days, concessions, earnest_money, buyer_name, buyer_email, status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, 'submitted')
       RETURNING *`,
      [
        listingId,
        userId,
        price,
        financingType,
        downPaymentPct || null,
        inspection || false,
        appraisal || false,
        financing || false,
        closingDays || null,
        concessions || 0,
        earnestMoney || null,
        buyerName || null,
        buyerEmail || null,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error creating offer:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /offers - Get offers for listing/user
router.get('/', async (req, res) => {
  try {
    const { listingId, userId } = req.query;

    if (!listingId && !userId) {
      return res.status(400).json({ error: 'listingId or userId required' });
    }

    let query = 'SELECT * FROM offers';
    const params = [];

    if (listingId) {
      query += ' WHERE listing_id = $1';
      params.push(listingId);
    } else if (userId) {
      query += ' WHERE user_id = $1';
      params.push(userId);
    }

    query += ' ORDER BY created_at DESC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /offers/parse - AI parse offer from text (stub)
router.post('/parse', async (req, res) => {
  try {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text required' });
    }

    // Mock parsing - in Phase 5 this will use OpenAI
    const parsedOffer = {
      price: 350000,
      financing_type: 'conventional',
      down_payment_pct: 20,
      inspection: true,
      appraisal: true,
      financing: true,
      closing_days: 30,
      concessions: 5000,
      earnest_money: 10000,
    };

    res.json(parsedOffer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
