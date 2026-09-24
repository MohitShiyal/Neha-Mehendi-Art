'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock, Mail, Eye, EyeOff, Sparkles, AlertCircle, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('nehashiyal011983@gmail.com');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [checkingAuth, setCheckingAuth] = useState(true);

  // Check if Kaki is already logged in
  useEffect(() => {
    async function checkSession() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session) {
          router.replace('/admin');
        }
      } catch (err) {
        console.error('Session check error:', err);
      } finally {
        setCheckingAuth(false);
      }
    }
    checkSession();
  }, [router]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password: password,
      });

      if (error) {
        if (error.message.includes('Invalid login credentials')) {
          setErrorMsg('Incorrect password. Please verify the password set for your admin account.');
        } else {
          setErrorMsg(error.message);
        }
        return;
      }

      if (data.session) {
        router.replace('/admin');
      }
    } catch (err: unknown) {
      setErrorMsg('An unexpected error occurred. Please check your internet connection.');
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-henna-bg">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-henna-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-xs text-henna-muted">Checking authentication...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col justify-between bg-henna-bg py-10 px-4 sm:px-6 lg:px-8">
      {/* Top Bar Link */}
      <div className="max-w-md w-full mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-henna-muted hover:text-henna-primary transition-colors font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Public Website</span>
        </Link>
      </div>

      {/* Login Card */}
      <div className="max-w-md w-full mx-auto my-auto">
        <div className="bg-white rounded-3xl border-2 border-henna-gold/40 p-7 sm:p-9 shadow-xl shadow-henna-primary/5">
          {/* Header Monogram & Title */}
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-full bg-henna-primary text-white flex items-center justify-center font-serif text-2xl font-bold mx-auto mb-3 shadow-md shadow-henna-primary/20">
              N
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-henna-gold/15 text-[#9A7326] text-[11px] font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3 h-3" />
              Private Admin Portal
            </div>
            <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-henna-text">
              Kaki's Booking Desk
            </h1>
            <p className="text-xs text-henna-muted mt-1">
              Sign in with your private credentials to manage your client calendar and send reminders.
            </p>
          </div>

          {/* Error Banner */}
          {errorMsg && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start gap-3 text-xs text-rose-700 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{errorMsg}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email Field */}
            <div>
              <label
                htmlFor="email"
                className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-henna-muted">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-henna-surface bg-henna-cream/30 text-henna-text text-sm focus:outline-none focus:ring-2 focus:ring-henna-gold focus:border-transparent transition-all"
                  placeholder="nehashiyal011983@gmail.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label
                htmlFor="password"
                className="block text-xs font-semibold text-henna-text uppercase tracking-wider mb-1.5"
              >
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-henna-muted">
                  <Lock className="w-4 h-4" />
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-11 py-3 rounded-2xl border border-henna-surface bg-white text-henna-text text-sm focus:outline-none focus:ring-2 focus:ring-henna-gold focus:border-transparent transition-all"
                  placeholder="Enter your private password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-henna-muted hover:text-henna-text transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <Button
                type="submit"
                variant="primary"
                size="lg"
                disabled={loading}
                className="w-full justify-center shadow-lg shadow-henna-primary/20"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  'Sign In to Bookings'
                )}
              </Button>
            </div>
          </form>

          {/* Security note */}
          <div className="mt-6 pt-5 border-t border-henna-surface/70 text-center">
            <p className="text-[11px] text-henna-muted flex items-center justify-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-henna-olive" />
              <span>Protected Admin Area • Strictly confidential client data</span>
            </p>
          </div>
        </div>
      </div>

      {/* Footer copyright */}
      <div className="max-w-md w-full mx-auto text-center mt-6">
        <p className="text-[11px] text-henna-muted">
          © {new Date().getFullYear()} Neha Mehendi Artist • Private Portal
        </p>
      </div>
    </div>
  );
}
