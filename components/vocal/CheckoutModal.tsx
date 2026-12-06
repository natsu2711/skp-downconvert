'use client';

import React, { useEffect, useState } from 'react';
import { X, Sparkles, ShieldCheck, Check } from 'lucide-react';

interface CheckoutModalProps {
  open: boolean;
  selectedPlan: 'pack5' | 'monthly' | 'yearly';
  setSelectedPlan: (plan: 'pack5' | 'monthly' | 'yearly') => void;
  accessToken: string | null;
  taskId: string | null;
  onRequireAuth: () => void;
  onClose: () => void;
}

const PLANS: {
  id: 'pack5' | 'monthly' | 'yearly';
  name: string;
  desc: string;
  price: string;
  badge?: string;
}[] = [
  {
    id: 'pack5',
    name: '5-Track Credit Pack',
    desc: '5 Full Songs ($0.98/track) · Up to 100 MB · Never expires',
    price: '$4.90',
  },
  {
    id: 'monthly',
    name: 'Monthly Pro Pass',
    desc: '30 Days Unlimited · 24-bit WAV + MP3 · Priority queue',
    price: '$9.90/mo',
    badge: 'POPULAR',
  },
  {
    id: 'yearly',
    name: 'Annual Pro Pass',
    desc: '365 Days Unlimited ($2.08/mo) · VIP queue · Save 79%',
    price: '$24.90/yr',
    badge: 'BEST VALUE',
  },
];

export default function CheckoutModal({
  open,
  selectedPlan,
  setSelectedPlan,
  accessToken,
  taskId,
  onRequireAuth,
  onClose,
}: CheckoutModalProps) {
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleCheckout = async () => {
    if (!accessToken) {
      onClose();
      onRequireAuth();
      return;
    }

    setLoading(true);
    setNotice(null);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${accessToken}`,
        },
        body: JSON.stringify({ plan: selectedPlan, taskId }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
        return;
      }
      setNotice(data.error || 'Checkout unavailable right now.');
    } catch {
      setNotice('Unable to initiate checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="daw-panel relative w-full max-w-md rounded-2xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close checkout dialog"
          className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        <div className="mb-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-emerald-500 text-white shadow-lg shadow-violet-600/30">
            <Sparkles className="h-6 w-6" aria-hidden="true" />
          </div>
          <h3
            id="checkout-modal-title"
            className="font-heading text-xl font-bold text-white"
          >
            Unlock Lossless Studio Stems
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Upgrade for 100 MB tracks, unlimited exports, and 24-bit 48kHz WAV masters.
          </p>
        </div>

        <div className="mb-6 space-y-2.5">
          {PLANS.map((plan) => {
            const active = selectedPlan === plan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => setSelectedPlan(plan.id)}
                className={`flex min-h-[64px] w-full cursor-pointer items-center justify-between rounded-xl border p-3.5 text-left transition-all ${
                  active
                    ? 'border-emerald-400 bg-emerald-500/10 text-white shadow-md shadow-emerald-950/50'
                    : 'border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25 hover:bg-white/[0.06]'
                }`}
              >
                <div className="pr-3">
                  <div className="flex items-center gap-2 text-xs font-bold">
                    <span>{plan.name}</span>
                    {plan.badge && (
                      <span className="rounded-md bg-violet-500/25 px-1.5 py-0.5 font-mono-daw text-[9px] font-bold text-violet-200">
                        {plan.badge}
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-400">{plan.desc}</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="font-mono-daw text-sm font-extrabold text-emerald-400">
                    {plan.price}
                  </span>
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                      active
                        ? 'border-emerald-400 bg-emerald-400 text-[#05130a]'
                        : 'border-slate-600'
                    }`}
                  >
                    {active && <Check className="h-3 w-3" aria-hidden="true" />}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {notice && (
          <div className="mb-4 rounded-xl border border-amber-500/30 bg-amber-500/15 px-3.5 py-2.5 text-xs font-medium text-amber-200">
            {notice}
          </div>
        )}

        <button
          type="button"
          disabled={loading}
          onClick={handleCheckout}
          className="h-12 w-full cursor-pointer rounded-xl bg-[#22c55e] text-sm font-extrabold text-[#05130a] shadow-lg shadow-emerald-500/25 transition-all hover:-translate-y-0.5 hover:bg-emerald-400 disabled:opacity-60"
        >
          {loading
            ? 'Connecting to Stripe...'
            : accessToken
            ? 'Continue to Instant Checkout'
            : 'Sign In & Continue to Checkout'}
        </button>

        <div className="mt-4 flex items-center justify-center gap-3 font-mono-daw text-[10px] text-slate-400">
          <span className="flex items-center gap-1">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
            SSL Encrypted
          </span>
          <span>·</span>
          <span>Stripe · Apple Pay · Card</span>
        </div>
      </div>
    </div>
  );
}
