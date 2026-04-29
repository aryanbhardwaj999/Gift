// WhatsApp Configuration
// Replace with your actual WhatsApp Business number (include country code, no + or spaces)
// Example: 1234567890 (for US) or 919876543210 (for India)
// ⚠️ IMPORTANT: Format should be: CountryCode + Number (no spaces, no + sign)
// Example for India (+91 9828282410): '919828282410'
// Example for US (+1 2345678900): '12345678900'
export const WHATSAPP_NUMBER = '919828282410'; // ⬅️ CHANGE THIS TO YOUR WHATSAPP NUMBER

// Default pre-filled message for WhatsApp
export const DEFAULT_MESSAGE = 'Hello! I\'m interested in your corporate gifting services.';

/**
 * Generate WhatsApp Click to Chat URL
 * @param {string} phoneNumber - Phone number with country code (no + or spaces)
 * @param {string} message - Pre-filled message (optional)
 * @returns {string} WhatsApp URL
 */
export const getWhatsAppUrl = (phoneNumber = WHATSAPP_NUMBER, message = DEFAULT_MESSAGE) => {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Generate WhatsApp URL with custom message
 * @param {string} message - Custom message to pre-fill
 * @returns {string} WhatsApp URL
 */
export const getWhatsAppUrlWithMessage = (message) => {
  return getWhatsAppUrl(WHATSAPP_NUMBER, message);
};
