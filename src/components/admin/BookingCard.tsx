'use client';

import React, { useState } from 'react';
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Tag,
  IndianRupee,
  MessageCircle,
  CheckCircle2,
  AlertTriangle,
  MoreVertical,
  Trash2,
  Edit2,
  Check,
  X,
} from 'lucide-react';
import { Booking, BookingStatus } from '@/types/booking';
import {
  formatDisplayDate,
  isReminderDue,
  getDaysUntilEvent,
  buildReminderWhatsAppUrl,
} from '@/lib/reminderUtils';
import { cn } from '@/lib/utils';

interface BookingCardProps {
  booking: Booking;
  onUpdateStatus: (id: string, status: BookingStatus) => Promise<void>;
  onToggleReminderSent: (id: string, currentVal: boolean) => Promise<void>;
  onEdit: (booking: Booking) => void;
  onDelete: (id: string, name: string) => Promise<void>;
}

export const BookingCard: React.FC<BookingCardProps> = ({
  booking,
  onUpdateStatus,
  onToggleReminderSent,
  onEdit,
  onDelete,
}) => {
  const [updating, setUpdating] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const reminderDue = isReminderDue(booking.event_date, booking.status, booking.reminder_sent);
  const daysUntil = getDaysUntilEvent(booking.event_date);
  const whatsAppReminderUrl = buildReminderWhatsAppUrl(booking);

  const handleStatusChange = async (newStatus: BookingStatus) => {
    setUpdating(true);
    await onUpdateStatus(booking.id, newStatus);
    setUpdating(false);
    setShowMenu(false);
  };

  const handleReminderToggle = async () => {
    setUpdating(true);
    await onToggleReminderSent(booking.id, booking.reminder_sent);
    setUpdating(false);
  };

  const statusStyles: Record<BookingStatus, { bg: string; text: string; border: string }> = {
    Confirmed: {
      bg: 'bg-emerald-50',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
    },
    Pending: {
      bg: 'bg-amber-50',
      text: 'text-amber-800',
      border: 'border-amber-200',
    },
    Completed: {
      bg: 'bg-blue-50',
      text: 'text-blue-700',
      border: 'border-blue-200',
    },
    Cancelled: {
      bg: 'bg-rose-50',
      text: 'text-rose-700',
      border: 'border-rose-200',
    },
  };

  const currentStatusStyle = statusStyles[booking.status] || statusStyles.Confirmed;

  return (
    <div
      className={cn(
        'rounded-3xl border-2 transition-all duration-200 bg-white p-5 sm:p-6 relative overflow-hidden',
        reminderDue
          ? 'border-henna-gold shadow-lg shadow-henna-gold/10 ring-2 ring-henna-gold/30'
          : 'border-henna-surface hover:border-henna-gold/50 shadow-sm'
      )}
    >
      {/* 1-Month Reminder Due Banner */}
      {reminderDue && (
        <div className="mb-4 -mx-5 -mt-5 sm:-mx-6 sm:-mt-6 bg-gradient-to-r from-amber-500 to-henna-gold text-white px-5 py-2.5 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
            </span>
            <span>Reminder Due — Event in {daysUntil} {daysUntil === 1 ? 'day' : 'days'}!</span>
          </div>
          <span className="text-[11px] uppercase tracking-wider bg-black/20 px-2 py-0.5 rounded-full font-mono">
            30-Day Window
          </span>
        </div>
      )}

      {/* Card Header: Client Name, Status Badge, & Menu */}
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-serif text-xl sm:text-2xl font-semibold text-henna-text leading-tight">
              {booking.client_name}
            </h3>
            <span
              className={cn(
                'text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border',
                currentStatusStyle.bg,
                currentStatusStyle.text,
                currentStatusStyle.border
              )}
            >
              {booking.status}
            </span>
          </div>

          <div className="flex items-center gap-3 mt-1.5 text-xs text-henna-muted flex-wrap">
            <a
              href={`tel:${booking.phone_number}`}
              className="inline-flex items-center gap-1 hover:text-henna-primary font-medium transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-henna-gold" />
              <span>{booking.phone_number}</span>
            </a>
            <span className="text-henna-surface">•</span>
            <span className="inline-flex items-center gap-1 font-medium text-henna-text">
              <Tag className="w-3.5 h-3.5 text-henna-primary" />
              <span>{booking.event_type}</span>
            </span>
          </div>
        </div>

        {/* Action Menu (Edit / Delete) */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu(!showMenu)}
            className="p-2 rounded-xl text-henna-muted hover:bg-henna-cream hover:text-henna-text transition-colors cursor-pointer"
            aria-label="Booking options"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-10 w-44 rounded-2xl bg-white border border-henna-surface shadow-xl z-20 py-1.5 animate-in fade-in zoom-in-95 duration-150">
              <button
                type="button"
                onClick={() => {
                  setShowMenu(false);
                  onEdit(booking);
                }}
                className="w-full text-left px-4 py-2 text-xs font-medium text-henna-text hover:bg-henna-cream flex items-center gap-2"
              >
                <Edit2 className="w-3.5 h-3.5 text-henna-gold" />
                <span>Edit Details</span>
              </button>

              <div className="border-t border-henna-surface/60 my-1" />

              <button
                type="button"
                onClick={() => {
                  setShowMenu(false);
                  onDelete(booking.id, booking.client_name);
                }}
                className="w-full text-left px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 flex items-center gap-2"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Booking</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Key Booking Details Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-y border-henna-surface/80 text-xs sm:text-sm">
        <div className="flex items-center gap-2.5 text-henna-text">
          <Calendar className="w-4 h-4 text-henna-primary shrink-0" />
          <span>
            <strong className="font-semibold">{formatDisplayDate(booking.event_date)}</strong>
            {booking.event_time && ` (${booking.event_time})`}
          </span>
        </div>

        <div className="flex items-center gap-2.5 text-henna-text">
          <MapPin className="w-4 h-4 text-henna-olive shrink-0" />
          <span className="truncate">{booking.location}</span>
        </div>

        <div className="flex items-center gap-2.5 text-henna-text">
          <span className="text-henna-gold font-bold">🎨</span>
          <span className="truncate">{booking.requested_service}</span>
        </div>

        <div className="flex items-center gap-2.5 text-henna-text">
          <IndianRupee className="w-4 h-4 text-henna-maroon shrink-0" />
          <span>
            Agreed Price:{' '}
            <strong className="font-bold text-henna-primary">
              {booking.agreed_price ? booking.agreed_price : 'Pending / Disclosed in chat'}
            </strong>
          </span>
        </div>
      </div>

      {/* Notes (if any) */}
      {booking.notes && (
        <div className="mt-3 p-3 rounded-xl bg-henna-cream/40 border border-henna-surface/60 text-xs text-henna-muted">
          <span className="font-semibold text-henna-text">Notes:</span> {booking.notes}
        </div>
      )}

      {/* Footer Actions: WhatsApp Reminder & Status Controller */}
      <div className="mt-4 pt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* WhatsApp Reminder Button */}
        <div className="flex items-center gap-2 flex-wrap">
          <a
            href={whatsAppReminderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-henna-whatsapp hover:bg-[#20bd5a] text-white text-xs sm:text-sm font-semibold shadow-md shadow-henna-whatsapp/20 transition-all duration-200 hover:scale-102 active:scale-98"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Prepare WhatsApp Reminder</span>
          </a>

          {/* Mark Reminder Sent Toggle */}
          <button
            type="button"
            onClick={handleReminderToggle}
            disabled={updating}
            className={cn(
              'inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl border text-xs font-semibold transition-all cursor-pointer',
              booking.reminder_sent
                ? 'bg-emerald-50 border-emerald-300 text-emerald-700 hover:bg-emerald-100'
                : 'bg-white border-henna-surface text-henna-muted hover:bg-henna-cream'
            )}
          >
            {booking.reminder_sent ? (
              <>
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                <span>Reminder Sent</span>
              </>
            ) : (
              <span>Mark Reminder as Sent</span>
            )}
          </button>
        </div>

        {/* Quick Status Toggles */}
        <div className="flex items-center gap-1.5 self-end sm:self-center">
          {booking.status === 'Pending' && (
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStatusChange('Confirmed')}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Confirm</span>
            </button>
          )}

          {booking.status === 'Confirmed' && (
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStatusChange('Completed')}
              className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Mark Completed
            </button>
          )}

          {booking.status !== 'Cancelled' && (
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStatusChange('Cancelled')}
              className="px-3 py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors cursor-pointer"
            >
              Cancel
            </button>
          )}

          {booking.status === 'Cancelled' && (
            <button
              type="button"
              disabled={updating}
              onClick={() => handleStatusChange('Confirmed')}
              className="px-3 py-1.5 rounded-xl border border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs font-semibold transition-colors cursor-pointer"
            >
              Reactivate
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
