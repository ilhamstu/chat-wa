import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import { queryAsync, executeAsync } from '../database/init.js';

const router = express.Router();

// POST /api/webhook/whatsapp - Receive incoming messages from WhatsApp (daak.my.id format)
router.post('/whatsapp', async (req, res) => {
  try {
    const io = req.app.get('io');
    
    // Parse incoming webhook from whatsapp.daak.my.id
    const {
      device,
      message,
      from,
      name,
      participant,
      ppUrl,
      media
    } = req.body;

    console.log(`📨 WhatsApp Webhook: From ${from} (${name})`);
    console.log(`   Message: ${message.substring(0, 50)}${message.length > 50 ? '...' : ''}`);
    if (media) console.log(`   Media: ${media.length} file(s)`);

    // Get first user (or you could match by device/number if multi-user)
    const users = await queryAsync('SELECT id FROM users LIMIT 1');
    const defaultUserId = users.length > 0 ? users[0].id : null;

    if (!defaultUserId) {
      console.warn('⚠️  No users found for webhook processing');
      return res.status(200).json({
        success: true,
        message: 'Webhook received but no users configured'
      });
    }

    // Determine session - use participant if group, else use from
    const sessionPhone = participant || from;
    const sessionName = participant ? `${name} (Group)` : name;

    try {
      // Check if session exists
      let sessions = await queryAsync(
        `SELECT id FROM sessions WHERE phone_number = ? AND user_id = ?`,
        [sessionPhone, defaultUserId]
      );

      let sessionId;
      if (sessions.length === 0) {
        // Create new session
        sessionId = uuidv4();
        await executeAsync(
          `INSERT INTO sessions (id, user_id, phone_number, contact_name)
           VALUES (?, ?, ?, ?)`,
          [sessionId, defaultUserId, sessionPhone, sessionName]
        );
        console.log(`✅ New session created: ${sessionPhone}`);
      } else {
        sessionId = sessions[0].id;
      }

      // Process message content
      const messageId = uuidv4();
      const timestamp = new Date().toISOString();
      let messageContent = message;
      let messageType = 'text';
      let mediaData = null;

      // Handle media if present
      if (media && media.length > 0) {
        messageType = 'media';
        
        for (const mediaItem of media) {
          const {
            caption,
            fileName,
            stream,
            mimetype
          } = mediaItem;

          // Store media metadata
          mediaData = {
            fileName,
            mimetype,
            caption: caption || messageContent,
            size: stream?.length || null
          };

          // Log media
          console.log(`   📎 Media: ${fileName} (${mimetype})`);
          
          // If caption provided, use as message content
          if (caption) {
            messageContent = caption;
          }
        }
      }

      // Save message to database
      await executeAsync(
        `INSERT INTO messages (id, session_id, sender, content, message_type, status, timestamp, external_id)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          messageId,
          sessionId,
          from,
          messageContent,
          messageType,
          'received',
          timestamp,
          `${device}-${Date.now()}` // Generate external_id from device
        ]
      );

      // Update session last message
      await executeAsync(
        `UPDATE sessions SET last_message = ?, last_message_time = ? WHERE id = ?`,
        [messageContent.substring(0, 100), timestamp, sessionId]
      );

      // Emit realtime event via Socket.IO
      io.emit('message:new', {
        id: messageId,
        session_id: sessionId,
        sender_type: 'whatsapp',
        sender: from,
        sender_name: name,
        content: messageContent,
        message_type: messageType,
        media: mediaData,
        timestamp: timestamp,
        status: 'received'
      });

      console.log(`✅ Message saved: ${messageId}`);

      // Return success
      return res.status(200).json({
        success: true,
        message: 'Message received and processed',
        messageId: messageId,
        sessionId: sessionId
      });

    } catch (error) {
      console.error('❌ Error processing message:', error);
      return res.status(500).json({
        success: false,
        error: error.message
      });
    }

  } catch (error) {
    console.error('❌ Webhook error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to process webhook'
    });
  }
});

export default router;
