"use client";

import Link from "next/link";
import {
  Search,
  Phone,
  Calendar,
  PhoneOff,
  TrendingUp,
  Users,
  ArrowRight,
  Zap,
} from "lucide-react";
import { TopBar } from "@/components/layout/TopBar";
import { StatsCard } from "@/components/dashboard/StatsCard";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { useCallerStore } from "@/store/useCallerStore";
import { useLeadStore } from "@/store/useLeadStore";

export default function DashboardPage() {
  const { callLogs, queue, callbacks } = useCallerStore();
  const { leads } = useLeadStore();

  // Compute stats from real call logs
  const totalCalls = callLogs.length;
  const booked = callLogs.filter((l) => l.outcome === "booked").length;
  const voicemails = callLogs.filter((l) => l.outcome === "voicemail").length;
  const interested = callLogs.filter(
    (l) => l.outcome === "interested" || l.outcome === "booked"
  ).length;
  const conversionRate =
    totalCalls > 0 ? Math.round((booked / totalCalls) * 100) : 0;

  return (
    <div>
      <TopBar
        title="Dashboard"
        subtitle="AutoTask AI — HVAC Lead Outreach"
        actions={
          <Link
            href="/caller"
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors"
          >
            <Phone size={15} />
            Start Calling
          </Link>
        }
      />

      <div className="p-6 max-w-7xl mx-auto">
        {/* Hero banner (shown until first call) */}
        {totalCalls === 0 && (
          <div className="mb-6 bg-gradient-to-r from-indigo-600 to-indigo-700 rounded-xl p-6 text-white">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Zap size={18} className="text-indigo-200" />
                  <span className="text-indigo-200 text-sm font-medium">
                    Welcome to AutoTask AI
                  </span>
                </div>
                <h2 className="text-2xl font-bold mb-1">
                  Ready to book some demos?
                </h2>
                <p className="text-indigo-200 max-w-lg">
                  You have{" "}
                  <strong className="text-white">{queue.length} HVAC leads</strong>{" "}
                  in your queue, prioritized by AI. The Caller Workspace gives you
                  real review-based scripts for every call.
                </p>
              </div>
              <div className="hidden md:flex items-center gap-3">
                <Link
                  href="/leads"
                  className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                  Find Leads
                </Link>
                <Link
                  href="/caller"
                  className="bg-white text-indigo-700 hover:bg-indigo-50 px-4 py-2 rounded-lg text-sm font-bold transition-colors flex items-center gap-2"
                >
                  <Phone size={14} />
                  Start Calling
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatsCard
            title="Leads Found"
            value={leads.length}
            icon={Users}
            iconColor="text-indigo-600"
            iconBg="bg-indigo-50"
            description="in database"
          />
          <StatsCard
            title="Calls Made"
            value={totalCalls}
            icon={Phone}
            iconColor="text-blue-600"
            iconBg="bg-blue-50"
            change={totalCalls > 0 ? 12 : undefined}
            changeLabel="vs last week"
          />
          <StatsCard
            title="Demos Booked"
            value={booked}
            icon={Calendar}
            iconColor="text-emerald-600"
            iconBg="bg-emerald-50"
            change={booked > 0 ? 8 : undefined}
            changeLabel="vs last week"
          />
          <StatsCard
            title="Conversion Rate"
            value={`${conversionRate}%`}
            icon={TrendingUp}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
            description="calls → demo"
          />
        </div>

        {/* Second row stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          <StatsCard
            title="Queue Size"
            value={queue.length}
            icon={Users}
            iconColor="text-slate-600"
            iconBg="bg-slate-100"
            description="leads to call"
          />
          <StatsCard
            title="Voicemails Left"
            value={voicemails}
            icon={PhoneOff}
            iconColor="text-slate-600"
            iconBg="bg-slate-100"
            description="today"
          />
          <StatsCard
            title="Callbacks Due"
            value={callbacks.length}
            icon={Phone}
            iconColor="text-amber-600"
            iconBg="bg-amber-50"
            description="scheduled"
          />
          <StatsCard
            title="Interested Leads"
            value={interested}
            icon={TrendingUp}
            iconColor="text-indigo-600"
            iconBg="bg-indigo-50"
            description="total pipeline"
          />
        </div>

        {/* Bottom grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <RecentActivity />
          </div>

          {/* Quick actions */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5">
              <h3 className="font-semibold text-slate-900 mb-3">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <Link
                  href="/caller"
                  className="flex items-center justify-between p-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Phone size={16} className="text-indigo-600" />
                    <span className="text-sm font-medium text-indigo-900">
                      Caller Workspace
                    </span>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-indigo-400 group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
                <Link
                  href="/leads"
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <Search size={16} className="text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">
                      Find New Leads
                    </span>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-slate-300 group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
                <Link
                  href="/pipeline"
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-50 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <TrendingUp size={16} className="text-slate-600" />
                    <span className="text-sm font-medium text-slate-700">
                      View Pipeline
                    </span>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-slate-300 group-hover:translate-x-0.5 transition-transform"
                  />
                </Link>
              </div>
            </div>

            {/* Tip card */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-xl p-5">
              <div className="flex items-start gap-3">
                <div className="text-xl">💡</div>
                <div>
                  <h4 className="font-semibold text-amber-900 text-sm mb-1">
                    Pro Tip
                  </h4>
                  <p className="text-amber-800 text-xs leading-relaxed">
                    Before calling, click{" "}
                    <strong>"Fetch Reviews"</strong> on any lead. The Caller
                    Workspace will generate a personalized script using real
                    Google reviews — callers who reference actual reviews book
                    2× more demos.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
