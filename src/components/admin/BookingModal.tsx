'use client';

import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, MapPin, IndianRupee, FileText, CheckCircle2, Clock, Sparkles } from 'lucide-react';
import { Booking, BookingFormData, BookingStatus } from '@/types/booking';
import { Button } from '@/components/ui/Button';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: BookingFormData, id?: string) => Promise<void>;
  initialBooking?: Booking | null;
}

const eventTypes = [
  'Royal Bridal',
  'Classic Bridal',
  'Sangeet & Bridesmaids',
  'Baby Shower (Godh Bharai)',
  'Festive / Karwa Chauth',
  'Family Gathering / Guests',
];

const serviceOptions = [
  'Royal Bridal Signature (Full Arms & Feet)',
  'Classic Bridal Elegance (Forearms & Payal Feet)',
  'Sangeet Group Package (Hourly / Guest Hands)',
  'Festive & Baby Shower Auspicious Motifs',
  'Minimalist / Arabic Designer Trails',
  'Custom Bespoke Design',
];

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialBooking,
}) => {
  const isEditing = Boolean(initialBooking);

  const [formData, setFormData] = useState<BookingFormData>({
    client_name: '',
    phone_number: '',
    event_date: '',
    event_time: 'Morning (10:00 AM)',
    event_type: 'Royal Bridal',
    location: '',
    requested_service: 'Royal Bridal Signature (Full Arms & Feet)',
    agreed_price: '',
    status: 'Confirmed',
    notes: '',
  });

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (initialBooking) {
      setFormData({
        client_name: initialBooking.client_name,
        phone_number: initialBooking.phone_number,
        event_date: initialBooking.event_date,
        event_time: initialBooking.event_time || 'Morning',
        event_type: initialBooking.event_type,
        location: initialBooking.location,
        requested_service: initialBooking.requested_service,
        agreed_price: initialBooking.agreed_price || '',
        status: initialBooking.status,
        notes: initialBooking.notes || '',
      });
    } else {
      setFormData({
        client_name: '',
        phone_number: '',
        event_date: '',
        event_time: 'Morning (10:00 AM)',
        event_type: 'Royal Bridal',
        location: '',
        requested_service: 'Royal Bridal Signature (Full Arms & Feet)',
        agreed_price: '',
        status: 'Confirmed',
        notes: '',
      });
    }
    setErrorMsg('');
  }, [initialBooking, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.client_name.trim() || !formData.phone_number.trim() || !formData.event_date) {
      setErrorMsg('Please enter client name, phone number, and event date.');
      return;
    }

    setSaving(true);
    try {
      await onSave(formData, initialBooking?.id);
      onClose();
    } catch (err: unknown) {
      setErrorMsg('Error saving booking. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div className="relative w-full max-w-lg bg-white rounded-3xl border-2 border-henna-gold/40 shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="p-5 sm:p-6 bg-henna-cream border-b border-henna-surface flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-henna-primary text-white flex items-center justify-center font-bold text-sm">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-semibold text-henna-text leading-tight">
                {isEditing ? 'Edit Booking Details' : 'Add New Booking'}
              </h3>
              <p className="text-xs text-henna-muted mt-0.5">
                {isEditing ? 'Update client details and pricing' : 'Record booking from phone, WhatsApp, or relative'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-henna-muted hover:bg-henna-surface/60 hover:text-henna-text transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 max-h-[75vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-700">
              {errorMsg}
            </div>
          )}

          {/* Client Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Client / Bride Name *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-henna-muted">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.client_name}
                  onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
                  placeholder="e.g. Ananya Shah"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                WhatsApp Phone *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-henna-muted">
                  <Phone className="w-4 h-4" />
                </div>
                <input
                  type="tel"
                  required
                  value={formData.phone_number}
                  onChange={(e) => setFormData({ ...formData, phone_number: e.target.value })}
                  placeholder="e.g. 9833442974"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
                />
              </div>
            </div>
          </div>

          {/* Event Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Event Date *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-henna-muted">
                  <Calendar className="w-4 h-4" />
                </div>
                <input
                  type="date"
                  required
                  value={formData.event_date}
                  onChange={(e) => setFormData({ ...formData, event_date: e.target.value })}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Preferred Time
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-henna-muted">
                  <Clock className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={formData.event_time}
                  onChange={(e) => setFormData({ ...formData, event_time: e.target.value })}
                  placeholder="e.g. Morning (11:00 AM) or 4 PM"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
                />
              </div>
            </div>
          </div>

          {/* Event Type & Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Event Type
              </label>
              <select
                value={formData.event_type}
                onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
                className="w-full px-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text bg-white focus:outline-none focus:ring-2 focus:ring-henna-gold"
              >
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Status
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as BookingStatus })}
                className="w-full px-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text bg-white focus:outline-none focus:ring-2 focus:ring-henna-gold"
              >
                <option value="Confirmed">Confirmed</option>
                <option value="Pending">Pending (Token Awaited)</option>
                <option value="Completed">Completed</option>
                <option value="Cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Location & Agreed Price */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Location / Venue *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-henna-muted">
                  <MapPin className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Borivali West, Mumbai"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
                Agreed Price (₹)
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-henna-muted">
                  <IndianRupee className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={formData.agreed_price}
                  onChange={(e) => setFormData({ ...formData, agreed_price: e.target.value })}
                  placeholder="e.g. ₹15,000"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
                />
              </div>
            </div>
          </div>

          {/* Requested Service */}
          <div>
            <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
              Service / Coverage
            </label>
            <select
              value={formData.requested_service}
              onChange={(e) => setFormData({ ...formData, requested_service: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text bg-white focus:outline-none focus:ring-2 focus:ring-henna-gold"
            >
              {serviceOptions.map((svc) => (
                <option key={svc} value={svc}>
                  {svc}
                </option>
              ))}
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1">
              Special Notes (Optional)
            </label>
            <textarea
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g. Bride requested elephant cuff motifs, family wants 6 guest cones"
              className="w-full px-3 py-2.5 rounded-xl border border-henna-surface text-sm text-henna-text focus:outline-none focus:ring-2 focus:ring-henna-gold"
            />
          </div>

          {/* Modal Footer Buttons */}
          <div className="pt-3 border-t border-henna-surface flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-henna-muted hover:bg-henna-surface/50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <Button type="submit" variant="primary" size="md" disabled={saving}>
              {saving ? 'Saving...' : isEditing ? 'Update Booking' : 'Save Booking'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
