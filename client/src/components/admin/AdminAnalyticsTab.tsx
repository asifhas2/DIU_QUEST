import React, { useState, useEffect } from 'react';
import { Users, CheckCircle2, Zap, BarChart3, TrendingUp, AlertTriangle, RefreshCw } from 'lucide-react';
import { apiClient } from '@/services/api';

export const AdminAnalyticsTab: React.FC<{ campusId: string }> = ({ campusId }) => {
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.getAdminAnalytics(campusId);
      setAnalytics(data);
    } catch (err: any) {
      setError(err.message || 'Failed to load analytics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [campusId]);

  if (loading) {
    return (
      <div className="p-8 text-center text-slate-400 flex flex-col items-center justify-center space-y-3">
        <div className="w-8 h-8 border-3 border-[#A3F36B] border-t-transparent rounded-full animate-spin" />
        <p className="text-xs font-semibold">Loading aggregate analytics...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 rounded-game-md bg-red-950/40 border border-red-700/50 text-red-300 text-xs flex items-center justify-between">
        <span>{error}</span>
        <button
          onClick={fetchAnalytics}
          className="px-3 py-1 rounded bg-red-900/60 hover:bg-red-800 text-white font-bold"
        >
          Retry
        </button>
      </div>
    );
  }

  const rawMetrics = analytics?.metrics || {};
  const metrics = {
    totalPlayers: rawMetrics.totalPlayers ?? 0,
    activeAttempts: rawMetrics.activeAttempts ?? 0,
    totalCompletions: rawMetrics.totalCompletions ?? 0,
    totalXp: rawMetrics.totalXp ?? 0,
    completionRate: rawMetrics.completionRate ?? 100,
    pendingReports: rawMetrics.pendingReports ?? 0,
    activeLocations: rawMetrics.activeLocations ?? rawMetrics.totalLevels ?? 0,
  };

  return (
    <div className="space-y-6">
      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {/* Total Players */}
        <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Registered Players</span>
            <Users className="w-4 h-4 text-[#53B8FF]" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-black text-slate-100">{metrics.totalPlayers}</span>
            <p className="text-[11px] text-slate-400 mt-0.5">Campus Explorer Base</p>
          </div>
        </div>

        {/* Active Quests */}
        <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Active Attempts</span>
            <TrendingUp className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-black text-amber-300">{metrics.activeAttempts}</span>
            <p className="text-[11px] text-slate-400 mt-0.5">In-progress quest runs</p>
          </div>
        </div>

        {/* Total Completions */}
        <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>Total Completed</span>
            <CheckCircle2 className="w-4 h-4 text-[#A3F36B]" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-black text-[#A3F36B]">{metrics.totalCompletions}</span>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Funnel: {metrics.completionRate}% rate
            </p>
          </div>
        </div>

        {/* XP Distributed */}
        <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-400 text-xs">
            <span>XP Economy Pool</span>
            <Zap className="w-4 h-4 text-[#A3F36B]" />
          </div>
          <div className="mt-2">
            <span className="text-2xl font-black text-[#A3F36B]">{metrics.totalXp} XP</span>
            <p className="text-[11px] text-slate-400 mt-0.5">Audited ledger grants</p>
          </div>
        </div>
      </div>

      {/* Secondary Metrics & Popular Quests */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Popular Missions */}
        <div className="p-5 rounded-game-lg bg-slateSurface border border-slateSurface-border space-y-3">
          <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-[#53B8FF]" />
            <span>Popular Quests (By Authoritative Completions)</span>
          </h4>
          {analytics?.popularMissions && analytics.popularMissions.length > 0 ? (
            <div className="space-y-2">
              {analytics.popularMissions.map((item: any, idx: number) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-2.5 rounded bg-[#101B2D] border border-slate-800 text-xs"
                >
                  <span className="font-semibold text-slate-300">
                    #{idx + 1} {item._id}
                  </span>
                  <span className="font-bold text-[#A3F36B] px-2 py-0.5 rounded bg-[#A3F36B]/10">
                    {item.count} completions
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No completion records yet for this campus.</p>
          )}
        </div>

        {/* Moderation & Locations Summary */}
        <div className="p-5 rounded-game-lg bg-slateSurface border border-slateSurface-border space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-400" />
              <span>Campus Health & Triage</span>
            </h4>
            <div className="mt-3 space-y-2 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded bg-[#101B2D] border border-slate-800">
                <span className="text-slate-300">Pending Safety Reports</span>
                <span
                  className={`font-bold px-2 py-0.5 rounded ${
                    metrics.pendingReports > 0
                      ? 'bg-amber-500/20 text-amber-300'
                      : 'bg-emerald-500/20 text-emerald-300'
                  }`}
                >
                  {metrics.pendingReports} Pending
                </span>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded bg-[#101B2D] border border-slate-800">
                <span className="text-slate-300">Approved Campus Locations</span>
                <span className="font-bold text-[#53B8FF]">{metrics.activeLocations} Active</span>
              </div>
            </div>
          </div>

          <button
            onClick={fetchAnalytics}
            className="self-end px-3 py-1.5 rounded-lg bg-[#101B2D] hover:bg-[#1E3148] text-xs font-semibold text-slate-300 border border-slate-700 flex items-center gap-1.5 transition-colors"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Refresh Analytics</span>
          </button>
        </div>
      </div>
    </div>
  );
};
