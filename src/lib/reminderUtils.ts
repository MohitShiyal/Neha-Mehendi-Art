import { Booking } from '@/types/booking';

/**
 * Checks if a booking's reminder is due (within 30 days of the event and not yet sent)
 */
export function isReminderDue(eventDateStr: string, status: string, reminderSent: boolean): boolean {
  if (status !== 'Confirmed' || reminderSent) return false;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const eventDate = new Date(eventDateStr);
  eventDate.setHours(0, 0, 0, 0);

  const diffTime = eventDate.getTime() - today.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Reminder due if event is within 30 days (1 month) and has not already passed
  return diffDays >= 0 && diffDays <= 30;
}

/**
 * Calculates days remaining until the event
 */
export function getDaysUntilEvent(eventDateStr: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const eventDate = new Date(eventDateStr);
  eventDate.setHours(0, 0, 0, 0);

  const diffTime = eventDate.getTime() - today.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Formats a date string (YYYY-MM-DD) into Indian readable format (e.g., "18 Nov 2026")
 */
export function formatDisplayDate(dateStr: string): string {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const year = parseInt(parts[0], 10);
    const month = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);
    const dateObj = new Date(year, month, day);
    if (!isNaN(dateObj.getTime())) {
      return dateObj.toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });
    }
  }
  return dateStr;
}

/**
 * Builds the WhatsApp reminder click-to-chat URL with a pre-filled, polite message for Kaki
 */
export function buildReminderWhatsAppUrl(booking: Booking): string {
  const formattedDate = formatDisplayDate(booking.event_date);
  const timePart = booking.event_time ? ` at ${booking.event_time}` : '';

  const message = `Namaste ${booking.client_name} ji 🙏

Warm greetings from Neha Mehendi Artist!

This is a gentle reminder regarding your upcoming mehendi appointment:
📅 Event Date: ${formattedDate}${timePart}
✨ Occasion: ${booking.event_type}
📍 Location: ${booking.location}
🎨 Service: ${booking.requested_service}

Please let me know if there are any timing adjustments or special design requests for your celebration. Looking forward to adorning your hands with pure organic henna! 🌿`;

  const cleanPhone = booking.phone_number.replace(/[^0-9]/g, '');
  const finalPhone = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;

  return `https://wa.me/${finalPhone}?text=${encodeURIComponent(message)}`;
}
