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
} from 'lucide-react';
import { getSupabaseBrowser, isSupabaseConfigured } from '../lib/supabase';
import { BrandCubeMark } from './Navbar';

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

  const maxVersionCount = Math.max(
    1,
    ...(stats?.topTargetVersions.map((v) => v.count) || [1])
  );

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-card/85 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Back to Site
            </Link>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
                <BrandCubeMark className="h-4 w-4" />
              </span>
              <h1 className="font-heading text-sm font-bold sm:text-base">
                SKP Downconvert · Operations Console
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {userEmail && (
              <span className="hidden font-mono-tech text-xs text-muted-foreground sm:inline">
                {userEmail}
              </span>
            )}
            <button
              type="button"
              onClick={fetchStats}
              disabled={loading}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-primary px-3.5 text-xs font-bold text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`}
                aria-hidden="true"
              />
              Refresh
            </button>
          </div>
        </div>
      </header>

      <main className="container space-y-7 py-9">
        {error && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-5 text-sm text-destructive"
          >
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-bold">Access or configuration required</p>
              <p className="mt-1 text-xs leading-5 opacity-90">{error}</p>
            </div>
          </div>
        )}

        {loading && !stats && !error && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((idx) => (
              <div
                key={idx}
                className="h-32 animate-pulse rounded-2xl border border-border bg-card p-5"
              />
            ))}
          </div>
        )}

        {stats && (
          <>
            {/* 4 Key KPI Cards */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="cad-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                  <span>Total Revenue</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                    <DollarSign className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono-tech text-3xl font-bold tracking-tight">
                  ${stats.summary.totalRevenueUsd.toFixed(2)}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {stats.summary.totalOrders} paid orders
                </p>
              </div>

              <div className="cad-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                  <span>Registered Users</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/12 text-primary">
                    <Users className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono-tech text-3xl font-bold tracking-tight">
                  {stats.summary.totalUsers}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Supabase Auth profiles
                </p>
              </div>

              <div className="cad-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                  <span>Total Conversions</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-cta/12 text-cta">
                    <Activity className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono-tech text-3xl font-bold tracking-tight">
                  {stats.summary.totalConversions}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Recent 200 logged jobs
                </p>
              </div>

              <div className="cad-card rounded-2xl p-5">
                <div className="flex items-center justify-between text-xs font-semibold text-muted-foreground">
                  <span>Success Rate</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mt-3 font-mono-tech text-3xl font-bold tracking-tight">
                  {stats.summary.successRate}%
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Oracle SKP engine health
                </p>
              </div>
            </div>

            {/* Visual Horizontal Bar Chart: Top Target Versions */}
            <section className="cad-card rounded-2xl p-6">
              <h2 className="font-heading text-base font-bold">
                Most Requested Target Versions
              </h2>
              <p className="mt-1 text-xs text-muted-foreground">
                Use these conversion counts to prioritize new pSEO landing pages and
                localized guides.
              </p>

              <div className="mt-5 space-y-3">
                {stats.topTargetVersions.length === 0 ? (
                  <p className="text-xs text-muted-foreground">
                    No conversion logs yet.
                  </p>
                ) : (
                  stats.topTargetVersions.map((item) => {
                    const widthPct = Math.max(
                      8,
                      Math.round((item.count / maxVersionCount) * 100)
                    );
                    return (
                      <div key={item.version} className="space-y-1">
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <span className="text-foreground">
                            SketchUp {item.version}
                          </span>
                          <span className="font-mono-tech text-primary">
                            {item.count} jobs
                          </span>
                        </div>
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-primary to-cta transition-all duration-300"
                            style={{ width: `${widthPct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </section>

            {/* Recent Orders & Jobs Side-by-Side */}
            <div className="grid gap-6 lg:grid-cols-2">
              <section className="cad-card overflow-x-auto rounded-2xl p-6">
                <h2 className="mb-4 font-heading text-base font-bold">Recent Orders</h2>
                {stats.recentOrders.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No orders recorded yet.</p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border text-muted-foreground">
                      <tr>
                        <th className="pb-2.5 font-semibold">Customer</th>
                        <th className="pb-2.5 font-semibold">Plan</th>
                        <th className="pb-2.5 font-semibold">Amount</th>
                        <th className="pb-2.5 font-semibold">Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {stats.recentOrders.map((o) => (
                        <tr key={o.id}>
                          <td className="max-w-[160px] truncate py-2.5 pr-3 font-medium">
                            {o.email || 'Guest'}
                          </td>
                          <td className="py-2.5 pr-3 font-mono-tech font-bold uppercase text-primary">
                            {o.plan}
                          </td>
                          <td className="py-2.5 pr-3 font-mono-tech font-bold text-emerald-600 dark:text-emerald-400">
                            ${(o.amount_cents / 100).toFixed(2)}
                          </td>
                          <td className="py-2.5 font-mono-tech text-muted-foreground">
                            {new Date(o.created_at).toLocaleDateString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </section>

              <section className="cad-card overflow-x-auto rounded-2xl p-6">
                <h2 className="mb-4 font-heading text-base font-bold">
                  Recent Conversions
                </h2>
                {stats.recentJobs.length === 0 ? (
                  <p className="text-xs text-muted-foreground">No conversions yet.</p>
                ) : (
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border text-muted-foreground">
                      <tr>
                        <th className="pb-2.5 font-semibold">File</th>
                        <th className="pb-2.5 font-semibold">Target</th>
                        <th className="pb-2.5 font-semibold">Status</th>
                        <th className="pb-2.5 font-semibold">Speed</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {stats.recentJobs.map((j) => (
                        <tr key={j.id}>
                          <td className="max-w-[150px] truncate py-2.5 pr-3 font-medium">
                            {j.file_name}
                          </td>
                          <td className="py-2.5 pr-3 font-mono-tech">
                            v{j.target_version}
                          </td>
                          <td className="py-2.5 pr-3">
                            <span
                              className={`rounded-full px-2 py-0.5 font-mono-tech text-[10px] font-bold ${
                                j.status === 'success'
                                  ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-400'
                                  : 'bg-destructive/12 text-destructive'
                              }`}
                            >
                              {j.status}
                            </span>
                          </td>
                          <td className="py-2.5 font-mono-tech text-muted-foreground">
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
