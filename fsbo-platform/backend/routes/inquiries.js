import express from 'express';
import pool from '../db.js';

const router = express.Router();

// POST /inquiries/create - Create inquiry/message
router.post('/create', async (req, res) => {
  try {
    const { listingId, name, email, message, userId } = req.body;

    if (!name || !email || !message || !userId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = await pool.query(
      `INSERT INTO inquiries (listing_id, user_id, name, email, message, status)
       VALUES ($1, $2, $3, $4, $5, 'new')
       RETURNING *`,
      [listingId || null, userId, name, email, message]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error('Error creating inquiry:', err);
    res.status(500).json({ error: err.message });
  }
});

// GET /inquiries - Get all inquiries for user
router.get('/', async (req, res) => {
  try {
    const { userId } = req.query;

    if (!userId) {
      return res.status(400).json({ error: 'userId required' });
    }

    const result = await pool.query(
      `SELECT * FROM inquiries WHERE user_id = $1 ORDER BY created_at DESC`,
      [userId]
    );

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /inquiries/:id - Update inquiry status
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const result = await pool.query(
      `UPDATE inquiries SET status = $1 WHERE id = $2 RETURNING *`,
      [status, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
