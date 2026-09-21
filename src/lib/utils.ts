/**
 * Utility helper functions for the Mehendi Portfolio website
 */

/**
 * Builds a formatted WhatsApp click-to-chat URL with pre-filled message text
 * @param phoneNumber International phone number without plus or special chars (e.g., '919876543210')
 * @param message Pre-filled message string
 */
export function buildWhatsAppUrl(phoneNumber: string, message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedText}`;
}

/**
 * Combines class names cleanly
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(' ');
}
