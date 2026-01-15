import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { queryAsync, executeAsync } from '../database/init.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = express.Router();

// GET /api/messages?session_id=xxx - Get messages for a session
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { session_id } = req.query;
    const userId = req.user.id;

    if (!session_id) {
      return res.status(400).json({ error: 'session_id is required' });
    }

    // Verify user owns this session
    const sessions = await queryAsync(
      'SELECT id FROM sessions WHERE id = ? AND user_id = ?',
      [session_id, userId]
    );

    if (sessions.length === 0) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const messages = await queryAsync(
      `SELECT * FROM messages WHERE session_id = ? ORDER BY timestamp ASC`,
      [session_id]
    );

    res.json({
      success: true,
      data: messages || [],
    });
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST /api/messages/send - Send message via WhatsApp
router.post('/send', authMiddleware, async (req, res) => {
  try {
    const io = req.app.get('io');
    const { session_id, phone_number, content } = req.body;
    const userId = req.user.id;

    if (!session_id || !phone_number || !content) {
      return res.status(400).json({
        error: 'session_id, phone_number, and content are required',
      });
    }

    // Verify user owns this session
    const sessions = await queryAsync(
      'SELECT id FROM sessions WHERE id = ? AND user_id = ?',
      [session_id, userId]
    );

    if (sessions.length === 0) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const messageId = uuidv4();
    const timestamp = new Date().toISOString();

    // Save message to database
    await executeAsync(
      `INSERT INTO messages (id, session_id, sender, content, message_type, status, timestamp)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [messageId, session_id, 'admin', content, 'text', 'sent', timestamp]
    );

    // Emit realtime event for sent message
    io.emit('message:sent', {
      id: messageId,
      session_id,
      sender: 'admin',
      content,
      timestamp,
    });

    // TODO: Send to WhatsApp API
    sendToWhatsApp(phone_number, content).catch((error) => {
      console.error('WhatsApp send error:', error);
      // Update message status to failed
      executeAsync(
        `UPDATE messages SET status = ? WHERE id = ?`,
        ['failed', messageId]
      );
      io.emit('message:status', {
        id: messageId,
        status: 'failed',
      });
    });

    res.status(201).json({
      success: true,
      data: {
        id: messageId,
        session_id,
        sender: 'admin',
        content,
        status: 'sent',
        timestamp,
      },
    });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ error: error.message });
  }
});

// Helper function to send message to WhatsApp API
async function sendToWhatsApp(phoneNumber, content) {
  // This is a placeholder - implement actual WhatsApp API integration
  console.log(`Sending message to ${phoneNumber}: ${content}`);
  // const response = await axios.post(
  //   process.env.WHATSAPP_API_URL,
  //   {
  //     to: phoneNumber,
  //     message: content,
  //   },
  //   {
  //     headers: {
  //       Authorization: `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
  //     },
  //   }
  // );
  // return response.data;
}

export default router;
