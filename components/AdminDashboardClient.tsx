'use client';

import React, { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import {
  Users,
  DollarSign,
  Activity,
  CheckCircle2,
  RefreshCw,
  ArrowLeft,
  ShieldAlert,
  Layers,
} from 'lucide-react';
import { getSupabaseBrowser, isSupabaseConfigured } from '../lib/supabase';

interface AdminStats {
  summary: {
    totalUsers: number;
    totalOrders: number;
    totalRevenueUsd: number;
    totalConversions: number;
    successRate: number;
  };
  topTargetVersions: { version: string; count: number }[];
  recentOrders: {
    id: string;
    email: string | null;
    plan: string;
    amount_cents: number;
    credits_granted: number;
    status: string;
    created_at: string;
  }[];
  recentJobs: {
    id: string;
    file_name: string;
    file_size_mb: number | null;
    target_version: string;
    status: string;
    duration_ms: number | null;
    created_at: string;
  }[];
}

export default function AdminDashboardClient() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const fetchStats = useCallback(async () => {
    setLoading(true);
    setError(null);

    if (!isSupabaseConfigured()) {
      setError(
        'Supabase is not configured yet. Add NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY, and ADMIN_EMAILS in .env.local.'
      );
      setLoading(false);
      return;
    }

    const supabase = getSupabaseBrowser();
    if (!supabase) {
      setLoading(false);
      return;
    }

    const { data } = await supabase.auth.getSession();
    const session = data.session;
    if (!session?.access_token) {
      setError('Please sign in on the homepage with an admin email first.');
      setLoading(false);
      return;
    }

    setUserEmail(session.user.email || null);

    try {
      const res = await fetch('/api/admin/stats', {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Failed to load admin metrics.');
      }
      setStats(json);
    } catch (err: any) {
      setError(err.message || 'Unable to load dashboard.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchStats();
  }, [fetchStats]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-semibold text-foreground hover:bg-muted"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Site
            </Link>
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Layers className="h-3.5 w-3.5" />
              </span>
              <h1 className="text-sm font-bold sm:text-base">
                SKP Downconvert · Operations Overview
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {userEmail && (
              <span className="hidden sm:inline text-xs text-muted-foreground">
                {userEmail}
              </span>
            )}
            <button
              type="button"
              onClick={fetchStats}
              disabled={loading}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-primary px-3.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="container py-10 space-y-8">
        {error && (
          <div className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive">
            <ShieldAlert className="h-5 w-5 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">Access or configuration required</p>
              <p className="mt-1 text-xs leading-5 opacity-90">{error}</p>
            </div>
          </div>
        )}

        {stats && (
          <>
            {/* 4 Key KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span>Total Revenue</span>
                  <DollarSign className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight">
                  ${stats.summary.totalRevenueUsd.toFixed(2)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stats.summary.totalOrders} paid orders
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span>Registered Users</span>
                  <Users className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight">
                  {stats.summary.totalUsers}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Supabase Auth profiles
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span>Total Conversions</span>
                  <Activity className="h-4 w-4 text-primary" />
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight">
                  {stats.summary.totalConversions}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Recent 200 logged jobs
                </p>
              </div>

              <div className="rounded-2xl border border-border bg-card p-5 shadow-sm">
                <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
                  <span>Success Rate</span>
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                </div>
                <p className="mt-3 text-3xl font-bold tracking-tight">
                  {stats.summary.successRate}%
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Oracle SKP engine health
                </p>
              </div>
            </div>

            {/* Popular Target Versions (Guides new pSEO pages) */}
            <section className="rounded-2xl border border-border bg-card p-6 shadow-sm">
              <h2 className="text-base font-semibold">
                Most Requested Target Versions
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Use these counts to prioritize new pSEO landing pages and localized guides.
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                {stats.topTargetVersions.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No conversion logs yet.</p>
                ) : (
                  stats.topTargetVersions.map((item) => (
                    <div
                      key={item.version}
                      className="flex items-center gap-2 rounded-lg border border-primary/20 bg-primary/5 px-3.5 py-2 text-xs font-semibold"
                    >
                      <span className="text-primary">SketchUp {item.version}</span>
                      <span className="rounded bg-card px-2 py-0.5 font-mono text-foreground">
                        {item.count}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </section>

            {/* Recent Orders & Jobs Side-by-Side */}
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="rounded-2xl border border-border bg-card p-6 shadow-sm overflow-x-auto">
                <h2 className="text-base font-semibold mb-4">Recent Orders</h2>
                {stats.recentOrders.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No orders recorded yet.</p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border text-muted-foreground">
                      <tr>
                        <th className="pb-2 font-medium">Customer</th>
                        <th className="pb-2 font-medium">Plan</th>
                        <th className="pb-2 font-medium">Amount</th>
                        <th className="pb-2 font-medium">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {stats.recentOrders.map((o) => (
                        <tr key={o.id}>
                          <td className="py-2.5 pr-3 truncate max-w-[160px]">
                            {o.email || 'Guest'}
                          </td>
                          <td className="py-2.5 pr-3 font-medium uppercase">
                            {o.plan}
                          </td>
                          <td className="py-2.5 pr-3 font-mono font-semibold text-emerald-600">
                            ${(o.amount_cents / 100).toFixed(2)}
                          </td>
                          <td className="py-2.5 text-muted-foreground">
                            {new Date(o.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>

              <section className="rounded-2xl border border-border bg-card p-6 shadow-sm overflow-x-auto">
                <h2 className="text-base font-semibold mb-4">Recent Conversions</h2>
                {stats.recentJobs.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No conversions yet.</p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border text-muted-foreground">
                      <tr>
                        <th className="pb-2 font-medium">File</th>
                        <th className="pb-2 font-medium">Target</th>
                        <th className="pb-2 font-medium">Status</th>
                        <th className="pb-2 font-medium">Speed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {stats.recentJobs.map((j) => (
                        <tr key={j.id}>
                          <td className="py-2.5 pr-3 truncate max-w-[150px]">
                            {j.file_name}
                          </td>
                          <td className="py-2.5 pr-3 font-mono">v{j.target_version}</td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                j.status === 'success'
                                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                                  : 'bg-destructive/10 text-destructive'
                              }`}
                            >
                              {j.status}
                            </span>
                          </td>
                          <td className="py-2.5 font-mono text-muted-foreground">
                            {j.duration_ms ? `${(j.duration_ms / 1000).toFixed(1)}s` : '—'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
