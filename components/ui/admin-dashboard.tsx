"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { formatDate, formatNumber } from "@/lib/utils";
import type { AnalyticsSummary, LeadRecord } from "@/types/api";

type DashboardState = {
  analytics: AnalyticsSummary | null;
  leads: LeadRecord[];
  loading: boolean;
  error: string | null;
};

export function AdminDashboard() {
  const router = useRouter();
  const [state, setState] = useState<DashboardState>({
    analytics: null,
    leads: [],
    loading: true,
    error: null
  });
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [analyticsResponse, leadsResponse] = await Promise.all([
          fetch("/api/analytics", { cache: "no-store" }),
          fetch("/api/admin/leads", { cache: "no-store" })
        ]);

        if (!analyticsResponse.ok || !leadsResponse.ok) {
          throw new Error("Unable to load admin data.");
        }

        const analytics = (await analyticsResponse.json()) as AnalyticsSummary;
        const leadsPayload = (await leadsResponse.json()) as { leads: LeadRecord[] };

        setState({
          analytics,
          leads: leadsPayload.leads,
          loading: false,
          error: null
        });
      } catch (error) {
        setState({
          analytics: null,
          leads: [],
          loading: false,
          error:
            error instanceof Error ? error.message : "Unable to load dashboard data."
        });
      }
    };

    void loadDashboard();
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      await fetch("/api/admin/logout", { method: "POST" });
      router.refresh();
    } finally {
      setLoggingOut(false);
    }
  };

  if (state.loading) {
    return (
      <div className="section-frame p-8 text-sm text-mist">
        Loading dashboard data...
      </div>
    );
  }

  if (state.error || !state.analytics) {
    return (
      <div className="section-frame p-8 text-sm text-red-200">
        {state.error ?? "Dashboard data is unavailable."}
      </div>
    );
  }

  return (
    <div className="grid gap-6">
      <div className="section-frame p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="gold-label">Admin Overview</p>
            <h1 className="mt-4 font-display text-4xl text-ink sm:text-5xl">
              Live portfolio funnel dashboard
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-mist">
              Review lead activity and page demand signals from the live site.
            </p>
          </div>
          <Button variant="secondary" onClick={handleLogout} disabled={loggingOut}>
            {loggingOut ? "Signing out..." : "Sign Out"}
          </Button>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">Total Visits</p>
            <p className="mt-3 font-display text-4xl text-ink">
              {formatNumber(state.analytics.totalVisits)}
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">Total Leads</p>
            <p className="mt-3 font-display text-4xl text-ink">
              {formatNumber(state.analytics.totalLeads)}
            </p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5">
            <p className="text-xs uppercase tracking-[0.3em] text-mist">Top Page</p>
            <p className="mt-3 font-display text-3xl text-ink">
              {state.analytics.perPage[0]?.page ?? "/"}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="section-frame p-6 sm:p-8">
          <p className="gold-label">Page Demand</p>
          <div className="mt-6 space-y-3">
            {state.analytics.perPage.length ? (
              state.analytics.perPage.map((page) => (
                <div
                  key={page.page}
                  className="flex items-center justify-between rounded-2xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-mist"
                >
                  <span>{page.page}</span>
                  <span className="font-mono text-goldSoft">{formatNumber(page.visits)}</span>
                </div>
              ))
            ) : (
              <p className="text-sm text-mist">No page visits recorded yet.</p>
            )}
          </div>

          <p className="gold-label mt-8">Recent Activity</p>
          <div className="mt-4 space-y-3">
            {state.analytics.recentActivity.length ? (
              state.analytics.recentActivity.map((item) => (
                <div
                  key={`${item.page}-${item.timestamp}`}
                  className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-mist"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span>{item.page}</span>
                    <span className="font-mono text-goldSoft">{item.visits} visits</span>
                  </div>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-mist/70">
                    {formatDate(item.timestamp)}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-mist">No recent analytics activity yet.</p>
            )}
          </div>
        </div>

        <div className="section-frame p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4">
            <p className="gold-label">Lead Inbox</p>
            <p className="text-xs uppercase tracking-[0.3em] text-mist">
              {formatNumber(state.leads.length)} records
            </p>
          </div>
          <div className="mt-6 space-y-4">
            {state.leads.length ? (
              state.leads.map((lead) => (
                <article
                  key={lead._id}
                  className="rounded-[1.5rem] border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h2 className="text-lg text-ink">{lead.name}</h2>
                      <p className="mt-1 text-sm text-goldSoft">{lead.email}</p>
                    </div>
                    <div className="text-xs uppercase tracking-[0.2em] text-mist/70 sm:text-right">
                      <p>{lead.source}</p>
                      <p className="mt-2">{formatDate(lead.createdAt)}</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-7 text-mist">{lead.message}</p>
                </article>
              ))
            ) : (
              <p className="text-sm text-mist">No leads captured yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
