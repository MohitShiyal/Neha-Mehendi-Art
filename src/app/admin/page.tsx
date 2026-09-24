'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  Sparkles,
  Plus,
  LogOut,
  Calendar,
  AlertTriangle,
  Clock,
  Search,
  CheckCircle2,
  RefreshCw,
  Home,
  UserCheck,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Booking, BookingFormData, BookingStatus } from '@/types/booking';
import { BookingCard } from '@/components/admin/BookingCard';
import { BookingModal } from '@/components/admin/BookingModal';
import { Button } from '@/components/ui/Button';
import { isReminderDue } from '@/lib/reminderUtils';
import { cn } from '@/lib/utils';

export default function AdminDashboardPage() {
  const router = useRouter();

  // Authentication & Data state
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [fetchError, setFetchError] = useState('');

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<'All' | 'RemindersDue' | BookingStatus>('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  // 1. Check Session & Fetch Data
  const fetchBookings = useCallback(async () => {
    setLoading(true);
    setFetchError('');

    try {
      // Check active auth session
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || !session) {
        router.replace('/login');
        return;
      }

      setUserEmail(session.user.email || 'nehashiyal011983@gmail.com');

      // Fetch bookings ordered by event date ASC (upcoming first)
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('event_date', { ascending: true });

      if (error) {
        console.error('Supabase fetch error:', error);
        // If table does not exist yet, explain clearly
        if (error.message.includes('relation "public.bookings" does not exist')) {
          setFetchError(
            'The "bookings" table has not been created in Supabase yet. Please run the provided SQL schema in your Supabase SQL editor.'
          );
        } else {
          setFetchError(error.message);
        }
        return;
      }

      setBookings((data as Booking[]) || []);
    } catch (err: unknown) {
      setFetchError('Failed to load bookings. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  // 2. Action: Log Out
  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.replace('/login');
  };

  // 3. Action: Update Booking Status
  const handleUpdateStatus = async (id: string, newStatus: BookingStatus) => {
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) {
        alert(`Error updating status: ${error.message}`);
        return;
      }

      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // 4. Action: Toggle Reminder Sent
  const handleToggleReminderSent = async (id: string, currentVal: boolean) => {
    const newVal = !currentVal;
    try {
      const { error } = await supabase
        .from('bookings')
        .update({ reminder_sent: newVal, updated_at: new Date().toISOString() })
        .eq('id', id);

      if (error) {
        alert(`Error updating reminder: ${error.message}`);
        return;
      }

      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, reminder_sent: newVal } : b))
      );
    } catch (err) {
      console.error(err);
    }
  };

  // 5. Action: Delete Booking
  const handleDeleteBooking = async (id: string, clientName: string) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete the booking for ${clientName}?`
    );
    if (!confirmed) return;

    try {
      const { error } = await supabase.from('bookings').delete().eq('id', id);
      if (error) {
        alert(`Error deleting booking: ${error.message}`);
        return;
      }

      setBookings((prev) => prev.filter((b) => b.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  // 6. Action: Save (Insert / Update) Booking
  const handleSaveBooking = async (data: BookingFormData, id?: string) => {
    if (id) {
      // Update
      const { error } = await supabase
        .from('bookings')
        .update({
          client_name: data.client_name,
          phone_number: data.phone_number,
          event_date: data.event_date,
          event_time: data.event_time,
          event_type: data.event_type,
          location: data.location,
          requested_service: data.requested_service,
          agreed_price: data.agreed_price,
          status: data.status,
          notes: data.notes,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id);

      if (error) throw error;
    } else {
      // Insert
      const { error } = await supabase.from('bookings').insert([
        {
          client_name: data.client_name,
          phone_number: data.phone_number,
          event_date: data.event_date,
          event_time: data.event_time,
          event_type: data.event_type,
          location: data.location,
          requested_service: data.requested_service,
          agreed_price: data.agreed_price,
          status: data.status,
          reminder_sent: false,
          notes: data.notes,
        },
      ]);

      if (error) throw error;
    }

    await fetchBookings();
  };

  // Calculated Stats
  const stats = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    const upcoming = bookings.filter((b) => b.status === 'Confirmed' && b.event_date >= today).length;
    const remindersDue = bookings.filter((b) =>
      isReminderDue(b.event_date, b.status, b.reminder_sent)
    ).length;
    const pending = bookings.filter((b) => b.status === 'Pending').length;
    const total = bookings.length;

    return { upcoming, remindersDue, pending, total };
  }, [bookings]);

  // Filtered & Searched Bookings
  const filteredBookings = useMemo(() => {
    return bookings.filter((b) => {
      // Search match
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        b.client_name.toLowerCase().includes(query) ||
        b.phone_number.includes(query) ||
        b.location.toLowerCase().includes(query) ||
        b.event_type.toLowerCase().includes(query);

      if (!matchesSearch) return false;

      // Filter match
      if (activeFilter === 'All') return true;
      if (activeFilter === 'RemindersDue') {
        return isReminderDue(b.event_date, b.status, b.reminder_sent);
      }
      return b.status === activeFilter;
    });
  }, [bookings, searchQuery, activeFilter]);

  if (loading && bookings.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-henna-bg">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-henna-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-henna-muted font-medium">Loading Kaki's private bookings...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FDF9F3] text-henna-text pb-16">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-[#FFF8EF]/95 backdrop-blur-md border-b border-[#F1DEC8] shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-18 sm:h-20 gap-3">
            {/* Brand Monogram */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-henna-primary text-white flex items-center justify-center font-serif text-xl font-bold shadow-md shadow-henna-primary/20 shrink-0">
                N
              </div>
              <div>
                <h1 className="font-serif text-lg sm:text-xl font-bold text-henna-text leading-tight">
                  Kaki's Booking Desk
                </h1>
                <p className="text-[11px] text-henna-muted flex items-center gap-1.5 font-medium">
                  <UserCheck className="w-3 h-3 text-emerald-600" />
                  <span className="truncate max-w-[160px] sm:max-w-xs">{userEmail}</span>
                </p>
              </div>
            </div>

            {/* Quick Actions (Add Booking + Logout) */}
            <div className="flex items-center gap-2 sm:gap-3">
              <Button
                variant="primary"
                size="sm"
                onClick={() => {
                  setEditingBooking(null);
                  setIsModalOpen(true);
                }}
                icon={<Plus className="w-4 h-4" />}
                className="shadow-md shadow-henna-primary/15"
              >
                <span className="hidden sm:inline">Add Booking</span>
                <span className="sm:hidden">Add</span>
              </Button>

              <Link
                href="/"
                target="_blank"
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-henna-surface text-henna-muted hover:text-henna-text hover:bg-henna-cream transition-colors text-xs font-semibold flex items-center gap-1.5"
                title="View Public Website"
              >
                <Home className="w-4 h-4 text-henna-gold" />
                <span className="hidden md:inline">Public Site</span>
              </Link>

              <button
                type="button"
                onClick={handleLogout}
                className="p-2 sm:px-3 sm:py-1.5 rounded-xl border border-rose-200 text-rose-600 hover:bg-rose-50 transition-colors text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
                title="Sign Out"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline">Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Error Banner (e.g. Table not created yet) */}
        {fetchError && (
          <div className="mb-6 p-4 sm:p-5 rounded-3xl bg-amber-50 border-2 border-amber-300 text-amber-900 text-xs sm:text-sm space-y-2">
            <div className="flex items-center gap-2 font-bold text-amber-950">
              <AlertTriangle className="w-5 h-5 text-amber-600" />
              <span>Database Notice</span>
            </div>
            <p className="leading-relaxed">{fetchError}</p>
          </div>
        )}

        {/* 3 Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          {/* Card 1: Upcoming */}
          <div className="p-5 rounded-3xl bg-white border border-henna-surface/80 shadow-xs flex items-center justify-between">
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-henna-muted block">
                Upcoming Confirmed
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-henna-primary mt-1 block">
                {stats.upcoming}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-henna-primary/10 text-henna-primary flex items-center justify-center">
              <Calendar className="w-6 h-6" />
            </div>
          </div>

          {/* Card 2: Reminders Due (High priority) */}
          <div
            onClick={() => setActiveFilter('RemindersDue')}
            className={cn(
              'p-5 rounded-3xl border shadow-xs flex items-center justify-between cursor-pointer transition-all duration-200',
              stats.remindersDue > 0
                ? 'bg-amber-500/10 border-amber-400 ring-2 ring-amber-400/20 hover:bg-amber-500/15'
                : 'bg-white border-henna-surface/80'
            )}
          >
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-900 block">
                Reminders Due (30 Days)
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-amber-700 mt-1 block">
                {stats.remindersDue}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-700 flex items-center justify-center">
              <Clock className="w-6 h-6" />
            </div>
          </div>

          {/* Card 3: Pending Confirmation */}
          <div
            onClick={() => setActiveFilter('Pending')}
            className={cn(
              'p-5 rounded-3xl border shadow-xs flex items-center justify-between cursor-pointer transition-all duration-200',
              stats.pending > 0
                ? 'bg-rose-50 border-rose-300 ring-2 ring-rose-300/20'
                : 'bg-white border-henna-surface/80'
            )}
          >
            <div>
              <span className="text-xs uppercase tracking-wider font-semibold text-henna-muted block">
                Pending Token / Confirmation
              </span>
              <span className="font-serif text-3xl sm:text-4xl font-bold text-henna-maroon mt-1 block">
                {stats.pending}
              </span>
            </div>
            <div className="w-12 h-12 rounded-2xl bg-henna-maroon/10 text-henna-maroon flex items-center justify-center">
              <Sparkles className="w-6 h-6" />
            </div>
          </div>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white rounded-3xl border border-henna-surface p-4 sm:p-5 shadow-xs mb-8 space-y-4">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Search Input */}
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-henna-muted">
                <Search className="w-4 h-4" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by bride name, phone, area, or event..."
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-henna-surface/80 text-xs sm:text-sm text-henna-text bg-henna-cream/20 focus:outline-none focus:ring-2 focus:ring-henna-gold"
              />
            </div>

            {/* Refresh button */}
            <button
              type="button"
              onClick={fetchBookings}
              className="p-2.5 rounded-2xl border border-henna-surface text-henna-muted hover:text-henna-text hover:bg-henna-cream transition-colors flex items-center justify-center shrink-0"
              title="Refresh list"
            >
              <RefreshCw className={cn('w-4 h-4', loading && 'animate-spin')} />
            </button>
          </div>

          {/* Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {(
              [
                { id: 'All', label: `All (${stats.total})` },
                { id: 'RemindersDue', label: `Reminders Due (${stats.remindersDue})` },
                { id: 'Confirmed', label: 'Confirmed' },
                { id: 'Pending', label: `Pending (${stats.pending})` },
                { id: 'Completed', label: 'Completed' },
                { id: 'Cancelled', label: 'Cancelled' },
              ] as const
            ).map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all cursor-pointer',
                    isSelected
                      ? 'bg-henna-primary text-white shadow-sm'
                      : 'bg-henna-cream/60 text-henna-muted hover:bg-henna-cream hover:text-henna-text'
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bookings Section Header */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-xl sm:text-2xl font-semibold text-henna-text">
            Client Schedule ({filteredBookings.length})
          </h2>
          <span className="text-xs text-henna-muted">
            Sorted by event date (Earliest first)
          </span>
        </div>

        {/* Bookings List */}
        {filteredBookings.length > 0 ? (
          <div className="space-y-4">
            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onUpdateStatus={handleUpdateStatus}
                onToggleReminderSent={handleToggleReminderSent}
                onEdit={(b) => {
                  setEditingBooking(b);
                  setIsModalOpen(true);
                }}
                onDelete={handleDeleteBooking}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border-2 border-dashed border-henna-surface p-10 text-center bg-white/40">
            <div className="w-14 h-14 rounded-full bg-henna-surface/50 text-henna-muted flex items-center justify-center mx-auto mb-3">
              <Calendar className="w-7 h-7" />
            </div>
            <h3 className="font-serif text-lg font-semibold text-henna-text">
              No bookings found
            </h3>
            <p className="text-xs text-henna-muted max-w-sm mx-auto mt-1 mb-5">
              {searchQuery || activeFilter !== 'All'
                ? 'Try adjusting your search query or filter pills above.'
                : 'Your schedule is currently empty. Tap below to record your first client booking!'}
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setEditingBooking(null);
                setIsModalOpen(true);
              }}
              icon={<Plus className="w-4 h-4" />}
            >
              Add First Booking
            </Button>
          </div>
        )}
      </main>

      {/* Add / Edit Booking Modal */}
      <BookingModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingBooking(null);
        }}
        onSave={handleSaveBooking}
        initialBooking={editingBooking}
      />
    </div>
  );
}
