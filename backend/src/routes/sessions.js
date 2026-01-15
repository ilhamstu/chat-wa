import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { queryAsync, executeAsync } from '../database/init.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/sessions - Get all chat sessions for current user
router.get('/', authMiddleware, async (req, res) => {
  try {
    const userId = req.user.id;
    
    const sessions = await queryAsync(
      `SELECT * FROM sessions WHERE user_id = ? ORDER BY updated_at DESC`,
      [userId]
    );
    
    res.json({
      success: true,
      data: sessions || [],
    });
  } catch (error) {
    console.error('Error fetching sessions:', error);
    res.status(500).json({ error: error.message });
  }
});

// GET /api/sessions/:id - Get single session
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const sessions = await queryAsync(
      `SELECT * FROM sessions WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    if (sessions.length === 0) {
      return res.status(404).json({ error: 'Session not found' });
    }

    res.json({
      success: true,
      data: sessions[0],
    });
  } catch (error) {
    console.error('Error fetching session:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/sessions - Create or update session
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { phone_number, contact_name, avatar } = req.body;
    const userId = req.user.id;

    if (!phone_number) {
      return res.status(400).json({ error: 'Phone number is required' });
    }

    // Check if session exists
    const existing = await queryAsync(
      `SELECT id FROM sessions WHERE phone_number = ? AND user_id = ?`,
      [phone_number, userId]
    );

    let sessionId;
    if (existing.length > 0) {
      sessionId = existing[0].id;
      // Update existing session
      await executeAsync(
        `UPDATE sessions SET contact_name = ?, updated_at = NOW() WHERE id = ?`,
        [contact_name || 'Unknown', sessionId]
      );
    } else {
      // Create new session
      sessionId = uuidv4();
      await executeAsync(
        `INSERT INTO sessions (id, user_id, phone_number, contact_name, avatar) 
         VALUES (?, ?, ?, ?, ?)`,
        [sessionId, userId, phone_number, contact_name || 'Unknown', avatar || null]
      );
    }

    // Emit realtime event
    const io = req.app.get('io');
    io.emit('session:update', {
      session_id: sessionId,
      phone_number,
      contact_name: contact_name || 'Unknown',
    });

    res.status(201).json({
      success: true,
      data: {
        id: sessionId,
        phone_number,
        contact_name: contact_name || 'Unknown',
        avatar: avatar || null,
      },
    });
  } catch (error) {
    console.error('Error creating/updating session:', error);
    res.status(500).json({ error: error.message });
  }
});

export default router;
