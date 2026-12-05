'use client';

import React, { useState, useEffect } from 'react';
import { X, Mail, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { getSupabaseBrowser, isSupabaseConfigured } from '../lib/supabase';
import { trackEvent } from '../lib/analytics';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export default function AuthModal({ open, onClose }: AuthModalProps) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const configured = isSupabaseConfigured();

  const handleGoogleSignIn = async () => {
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError('Authentication is not configured yet. Add Supabase keys in .env.local.');
      return;
    }
    setLoading(true);
    setError(null);
    trackEvent('auth_google_click');

    const { error: authErr } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });

    if (authErr) {
      setError(authErr.message);
      setLoading(false);
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setError('Authentication is not configured yet. Add Supabase keys in .env.local.');
      return;
    }
    if (!email.trim()) return;

    setLoading(true);
    setError(null);

    const { error: authErr } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: {
        emailRedirectTo: `${window.location.origin}/`,
      },
    });

    setLoading(false);
    if (authErr) {
      setError(authErr.message);
    } else {
      setSent(true);
      trackEvent('auth_magic_link_sent');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in dialog"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mb-5">
          <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm shadow-primary/25">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2
            id="auth-modal-title"
            className="font-heading text-xl font-bold tracking-tight text-foreground"
          >
            Sign in to SKP Downconvert
          </h2>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">
            Sign in free to download converted SKP models, claim 1 free conversion
            daily (up to 20 MB), and sync your 5-Pack, Monthly, or Annual Pro pass.
          </p>
        </div>

        {!configured && (
          <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-5 text-amber-800 dark:text-amber-300">
            <strong>Setup required:</strong> Add{' '}
            <code className="font-mono-tech">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
            <code className="font-mono-tech">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> in{' '}
            <code className="font-mono-tech">.env.local</code> to activate real sign-in.
          </div>
        )}

        {sent ? (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 text-center">
            <CheckCircle2
              className="mx-auto mb-2 h-8 w-8 text-emerald-600 dark:text-emerald-400"
              aria-hidden="true"
            />
            <p className="text-sm font-bold text-foreground">Check your inbox</p>
            <p className="mt-1 text-xs text-muted-foreground">
              We sent a one-click sign-in link to{' '}
              <span className="font-semibold text-foreground">{email}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSent(false);
                setEmail('');
                onClose();
              }}
              className="mt-4 inline-flex h-10 cursor-pointer items-center justify-center rounded-xl border border-border bg-card px-5 text-xs font-bold text-foreground hover:bg-muted"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            <button
              type="button"
              disabled={loading || !configured}
              onClick={handleGoogleSignIn}
              className="flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted/70 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                <path
                  fill="#4285F4"
                  d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                />
                <path
                  fill="#34A853"
                  d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                />
              </svg>
              <span>Continue with Google</span>
            </button>

            <div className="relative flex items-center py-1">
              <div className="flex-grow border-t border-border" />
              <span className="mx-3 shrink-0 font-mono-tech text-[11px] uppercase tracking-wider text-muted-foreground">
                or passwordless email
              </span>
              <div className="flex-grow border-t border-border" />
            </div>

            <form onSubmit={handleMagicLink} className="space-y-3">
              <div>
                <label
                  htmlFor="signin-email"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  Work or personal email
                </label>
                <div className="relative">
                  <Mail
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    id="signin-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="architect@studio.com"
                    className="h-11 w-full rounded-xl border border-input bg-background pl-9 pr-3 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !configured}
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center rounded-xl bg-cta px-4 text-sm font-bold text-cta-foreground shadow-sm shadow-cta/20 transition-colors hover:bg-cta-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? 'Sending magic link...' : 'Email me a sign-in link'}
              </button>
            </form>

            {error && (
              <div
                role="alert"
                className="flex items-start gap-2 rounded-xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{error}</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
