import express from 'express';
import pool from '../db.js';

const router = express.Router();

// POST /showings/request - Request a showing
router.post('/request', async (req, res) => {
  try {
    const { listingId, userId, buyerName, buyerEmail, requestedDateTime } = req.body;

    if (!listingId || !userId || !requestedDateTime) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO showings (listing_id, user_id, buyer_name, buyer_email, requested_datetime, status)
       VALUES ($1, $2, $3, $4, $5, 'pending')
       RETURNING *`,
      [listingId, userId, buyerName || null, buyerEmail || null, requestedDateTime]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error creating showing request:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST /showings/respond - Seller responds to showing request
router.post('/respond', async (req, res) => {
  try {
    const { showingId, status } = req.body;

    if (!showingId || !['accepted', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid showing ID or status' });
    }

    const result = await pool.query(
      `UPDATE showings SET status = $1, response_datetime = NOW() WHERE id = $2 RETURNING *`,
      [status, showingId]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /showings - Get all showings for listing/user
router.get('/', async (req, res) => {
  try {
    const { listingId, userId } = req.query;

    if (!listingId && !userId) {
      return res.status(400).json({ error: 'listingId or userId required' });
    }

    let query = 'SELECT * FROM showings';
    const params = [];

    if (listingId) {
      query += ' WHERE listing_id = $1';
      params.push(listingId);
    } else if (userId) {
      query += ' WHERE user_id = $1';
      params.push(userId);
    }

    query += ' ORDER BY requested_datetime ASC';

    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
