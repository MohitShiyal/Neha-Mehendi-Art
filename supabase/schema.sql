-- Supabase Schema for Neha Mehendi Artist Bookings
-- Run this in Supabase SQL Editor (supabase.com/dashboard/project/anmrdfbjyfgvfzuhbggr/sql)

-- 1. Create the bookings table
CREATE TABLE IF NOT EXISTS public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_name TEXT NOT NULL,
    phone_number TEXT NOT NULL,
    event_date DATE NOT NULL,
    event_time TEXT DEFAULT 'Morning',
    event_type TEXT NOT NULL DEFAULT 'Royal Bridal',
    location TEXT NOT NULL,
    requested_service TEXT NOT NULL DEFAULT 'Royal Bridal Signature',
    agreed_price TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'Confirmed' CHECK (status IN ('Pending', 'Confirmed', 'Completed', 'Cancelled')),
    reminder_sent BOOLEAN NOT NULL DEFAULT false,
    notes TEXT DEFAULT '',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Indexes for fast sorting by event date
CREATE INDEX IF NOT EXISTS idx_bookings_event_date ON public.bookings (event_date ASC);
CREATE INDEX IF NOT EXISTS idx_bookings_status ON public.bookings (status);

-- 3. Enable Row Level Security (RLS)
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- 4. Policy: Only authenticated users (Kaki) can view, insert, update, and delete bookings
CREATE POLICY "Allow authenticated users full access" ON public.bookings
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);
