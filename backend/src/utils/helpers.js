import { v4 as uuidv4 } from 'uuid';

export function generateId() {
  return uuidv4();
}

export function formatPhoneNumber(phone) {
  // Remove all non-digit characters
  const cleaned = phone.replace(/\D/g, '');
  
  // Add country code if not present (assuming Indonesia)
  if (!cleaned.startsWith('62') && !cleaned.startsWith('+')) {
    return '62' + cleaned.substring(1);
  }
  
  return cleaned;
}

export function isValidPhoneNumber(phone) {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10;
}

export function formatTimestamp(date = new Date()) {
  return date.toISOString();
}

export function parseWebhookPayload(payload) {
  // Parse WhatsApp webhook payload
  try {
    if (typeof payload === 'string') {
      return JSON.parse(payload);
    }
    return payload;
  } catch (error) {
    console.error('Error parsing webhook:', error);
    return null;
  }
}
