import axios from 'axios';

const WHATSAPP_API_URL = process.env.WHATSAPP_API_URL || 'https://graph.instagram.com/v17.0';
const WHATSAPP_API_TOKEN = process.env.WHATSAPP_API_TOKEN;

export async function sendWhatsAppMessage(phoneNumber, message) {
  if (!WHATSAPP_API_TOKEN) {
    console.warn('⚠️  WHATSAPP_API_TOKEN not configured');
    return { success: false, message: 'WhatsApp API token not configured' };
  }

  try {
    const response = await axios.post(
      `${WHATSAPP_API_URL}/send`,
      {
        messaging_product: 'whatsapp',
        to: phoneNumber,
        type: 'text',
        text: {
          preview_url: true,
          body: message,
        },
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return {
      success: true,
      messageId: response.data.messages[0].id,
      data: response.data,
    };
  } catch (error) {
    console.error('WhatsApp API Error:', error.response?.data || error.message);
    return {
      success: false,
      error: error.response?.data || error.message,
    };
  }
}

export async function markMessageAsRead(messageId) {
  if (!WHATSAPP_API_TOKEN) {
    console.warn('⚠️  WHATSAPP_API_TOKEN not configured');
    return { success: false };
  }

  try {
    await axios.post(
      `${WHATSAPP_API_URL}/mark_as_read`,
      {
        messaging_product: 'whatsapp',
        status: 'read',
        message_id: messageId,
      },
      {
        headers: {
          Authorization: `Bearer ${WHATSAPP_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    );

    return { success: true };
  } catch (error) {
    console.error('Error marking message as read:', error.message);
    return { success: false, error: error.message };
  }
}
