export type BookingStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  client_name: string;
  phone_number: string;
  event_date: string; // YYYY-MM-DD
  event_time: string;
  event_type: string;
  location: string;
  requested_service: string;
  agreed_price: string;
  status: BookingStatus;
  reminder_sent: boolean;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface BookingFormData {
  client_name: string;
  phone_number: string;
  event_date: string;
  event_time: string;
  event_type: string;
  location: string;
  requested_service: string;
  agreed_price: string;
  status: BookingStatus;
  notes?: string;
}
