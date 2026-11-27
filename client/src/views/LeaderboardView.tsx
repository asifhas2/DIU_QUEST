import React, { useState, useEffect, useCallback } from 'react';
import {
  Trophy,
  ShieldCheck,
  RefreshCw,
  Medal,
  Award,
  Sparkles,
  Users,
  Building,
  GraduationCap,
} from 'lucide-react';
import { UserProfile, PlayerStats } from '@/types';
import { apiClient } from '@/services/api';
import { formatXP } from '@/lib/utils';
import { PrototypeTag } from '@/components/common/DemoModeBadge';

interface LeaderboardViewProps {
  currentUser?: UserProfile | null;
  stats?: PlayerStats | null;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({
  currentUser,
  stats: _stats,
}) => {
  const [scope, setScope] = useState<'individual' | 'department' | 'batch'>('individual');
  const [period, setPeriod] = useState<'weekly' | 'all_time'>('weekly');
  const [entries, setEntries] = useState<any[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchLeaderboard = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiClient.getLeaderboard(
        'campus_diu_smart_city',
        scope,
        period === 'all_time' ? 'all' : 'weekly'
      );
      setEntries(data.entries || []);
    } catch (err: any) {
      console.error('[LeaderboardView] Fetch error:', err);
      setError('Failed to fetch real-time leaderboard data.');
    } finally {
      setLoading(false);
    }
  }, [scope, period]);

  useEffect(() => {
    fetchLeaderboard();
  }, [fetchLeaderboard]);

  const top1 = entries[0];
  const top2 = entries[1];
  const top3 = entries[2];

  const isUserMatch = (entry: any) => {
    if (!currentUser) return false;
    return (
      entry.userId === currentUser.id ||
      entry.userId === currentUser.authUid ||
      entry.authUid === currentUser.authUid ||
      entry.username === currentUser.username
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Leaderboard Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border shadow-surface">
        <div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-warningAmber" />
            <h2 className="text-base sm:text-lg font-black text-slate-100 font-manrope">
              DIU Campus Leaderboards
            </h2>
            <PrototypeTag label="Live MongoDB Rankings & Deterministic Tie-Breakers" />
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time rankings based on verified XP &bull; Tie-breakers: Primary: XP &bull; Secondary: Earliest Completion &bull; Tertiary: Quests Completed
          </p>
        </div>

        <div className="flex items-center space-x-2 self-start sm:self-auto">
          {/* Refresh Button */}
          <button
            onClick={fetchLeaderboard}
            disabled={loading}
            className="p-2 rounded-game border border-slateSurface-border bg-midnight text-slate-300 hover:text-questLime hover:border-questLime/40 transition disabled:opacity-50"
            title="Refresh Leaderboard"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin text-questLime' : ''}`} />
          </button>

          {/* Period Switcher */}
          <div className="flex rounded-game overflow-hidden border border-slateSurface-border bg-midnight p-0.5">
            <button
              onClick={() => setPeriod('weekly')}
              className={`px-3 py-1 text-xs font-bold rounded-game-sm transition-all ${
                period === 'weekly' ? 'bg-slateSurface text-slate-100 shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Weekly
            </button>
            <button
              onClick={() => setPeriod('all_time')}
              className={`px-3 py-1 text-xs font-bold rounded-game-sm transition-all ${
                period === 'all_time' ? 'bg-slateSurface text-slate-100 shadow-sm' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All-Time
            </button>
          </div>
        </div>
      </div>

      {/* Scope Navigation Tabs */}
      <div className="flex items-center space-x-2 border-b border-slateSurface-border pb-3">
        <button
          onClick={() => setScope('individual')}
          className={`px-4 py-2 rounded-game text-xs font-extrabold flex items-center space-x-1.5 transition-all ${
            scope === 'individual'
              ? 'bg-discoveryBlue text-midnight-950 shadow-blue-glow-sm'
              : 'bg-slateSurface text-slate-300 hover:bg-slateSurface-light'
          }`}
        >
          <Users className="w-3.5 h-3.5" />
          <span>Individual Players</span>
        </button>
        <button
          onClick={() => setScope('department')}
          className={`px-4 py-2 rounded-game text-xs font-extrabold flex items-center space-x-1.5 transition-all ${
            scope === 'department'
              ? 'bg-discoveryBlue text-midnight-950 shadow-blue-glow-sm'
              : 'bg-slateSurface text-slate-300 hover:bg-slateSurface-light'
          }`}
        >
          <Building className="w-3.5 h-3.5" />
          <span>Department Derby</span>
        </button>
        <button
          onClick={() => setScope('batch')}
          className={`px-4 py-2 rounded-game text-xs font-extrabold flex items-center space-x-1.5 transition-all ${
            scope === 'batch'
              ? 'bg-discoveryBlue text-midnight-950 shadow-blue-glow-sm'
              : 'bg-slateSurface text-slate-300 hover:bg-slateSurface-light'
          }`}
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Batch Rankings</span>
        </button>
      </div>

      {error && (
        <div className="p-4 rounded-game bg-red-500/10 border border-red-500/30 text-red-300 text-xs">
          {error}
        </div>
      )}

      {/* Dynamic Top 3 Podium Display */}
      {entries.length > 0 && (
        <div className="grid grid-cols-3 gap-2 sm:gap-4 max-w-xl mx-auto pt-6 items-end">
          {/* #2 Silver */}
          <div className="p-3 sm:p-4 rounded-t-game-2xl bg-gradient-to-b from-[#1E2E42] to-[#121E2D] border border-slate-600/60 flex flex-col items-center text-center space-y-1.5 shadow-lg relative min-h-[140px] justify-end">
            <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-slate-300 flex items-center justify-center font-black text-sm text-slate-100 shadow">
              <Medal className="w-5 h-5 text-slate-300" />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">#2 Silver</span>
            <span className="text-xs font-extrabold text-slate-100 truncate w-full">
              {scope === 'individual'
                ? top2?.username || '—'
                : scope === 'department'
                ? top2?.department || '—'
                : top2?.batch || '—'}
            </span>
            <span className="text-xs font-mono text-discoveryBlue font-black">
              {top2 ? formatXP(top2.totalXp) + ' XP' : '—'}
            </span>
            {scope === 'individual' && top2?.completedNodeCount !== undefined && (
              <span className="text-[9px] text-slate-400">{top2.completedNodeCount} Quests</span>
            )}
          </div>

          {/* #1 Gold - Champion */}
          <div className="p-4 sm:p-5 rounded-t-game-2xl bg-gradient-to-b from-[#2E2813] via-[#1F1C10] to-[#14120A] border-2 border-warningAmber flex flex-col items-center text-center space-y-2 shadow-[0_0_25px_rgba(251,191,36,0.25)] relative -mt-6 min-h-[175px] justify-end">
            <div className="absolute -top-3.5 bg-warningAmber text-midnight-950 text-[10px] font-black px-3 py-0.5 rounded-full shadow-lg flex items-center space-x-1 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>Leader</span>
            </div>
            <div className="w-12 h-12 rounded-full bg-warningAmber/20 border-2 border-warningAmber flex items-center justify-center font-black text-base text-warningAmber shadow-inner">
              <Trophy className="w-6 h-6 text-warningAmber animate-bounce" />
            </div>
            <span className="text-[10px] font-black text-warningAmber uppercase tracking-wider">#1 Champion</span>
            <span className="text-xs sm:text-sm font-black text-slate-100 truncate w-full">
              {scope === 'individual'
                ? top1?.username || '—'
                : scope === 'department'
                ? top1?.department || '—'
                : top1?.batch || '—'}
            </span>
            <span className="text-xs sm:text-sm font-mono text-warningAmber font-black">
              {top1 ? formatXP(top1.totalXp) + ' XP' : '—'}
            </span>
            {scope === 'individual' && top1?.completedNodeCount !== undefined && (
              <span className="text-[10px] text-slate-300 font-semibold">{top1.completedNodeCount} Quests</span>
            )}
          </div>

          {/* #3 Bronze */}
          <div className="p-3 sm:p-4 rounded-t-game-2xl bg-gradient-to-b from-[#281D14] to-[#16120D] border border-amber-700/60 flex flex-col items-center text-center space-y-1.5 shadow-lg relative min-h-[130px] justify-end">
            <div className="w-10 h-10 rounded-full bg-[#3D2818] border-2 border-amber-600 flex items-center justify-center font-black text-sm text-amber-400 shadow">
              <Award className="w-5 h-5 text-amber-500" />
            </div>
            <span className="text-[10px] font-bold text-amber-500 uppercase tracking-wider">#3 Bronze</span>
            <span className="text-xs font-extrabold text-slate-100 truncate w-full">
              {scope === 'individual'
                ? top3?.username || '—'
                : scope === 'department'
                ? top3?.department || '—'
                : top3?.batch || '—'}
            </span>
            <span className="text-xs font-mono text-amber-400 font-black">
              {top3 ? formatXP(top3.totalXp) + ' XP' : '—'}
            </span>
            {scope === 'individual' && top3?.completedNodeCount !== undefined && (
              <span className="text-[9px] text-slate-400">{top3.completedNodeCount} Quests</span>
            )}
          </div>
        </div>
      )}

      {/* Full Leaderboard Table */}
      <div className="rounded-game-xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated overflow-hidden">
        {loading && entries.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <RefreshCw className="w-6 h-6 animate-spin mx-auto text-questLime" />
            <p className="text-xs">Loading live campus leaderboard...</p>
          </div>
        ) : entries.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            <p className="text-sm font-semibold">No entries recorded yet.</p>
            <p className="text-xs mt-1 text-slate-500">Complete quests in 3D Campus World to become the first on the board!</p>
          </div>
        ) : (
          <div className="divide-y divide-slateSurface-border">
            {/* Header row for context */}
            <div className="px-4 py-2 bg-midnight/70 text-[11px] font-bold text-slate-400 uppercase tracking-wider flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <span className="w-8 text-center">Rank</span>
                <span>{scope === 'individual' ? 'Player Profile' : scope === 'department' ? 'Department' : 'Batch'}</span>
              </div>
              <span>Total Earned XP</span>
            </div>

            {entries.map((entry, index) => {
              const isCurrent = scope === 'individual' && isUserMatch(entry);
              const rank = entry.rank || index + 1;

              return (
                <div
                  key={entry.userId || entry.department || entry.batch || index}
                  className={`p-3.5 sm:p-4 flex items-center justify-between transition-colors ${
                    isCurrent
                      ? 'bg-questLime/15 border-l-4 border-l-questLime shadow-sm'
                      : 'hover:bg-slateSurface-light/40'
                  }`}
                >
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    {/* Rank Badge */}
                    <span
                      className={`w-8 font-mono font-black text-sm text-center ${
                        rank === 1
                          ? 'text-warningAmber text-base'
                          : rank === 2
                          ? 'text-slate-300'
                          : rank === 3
                          ? 'text-amber-500'
                          : 'text-slate-400'
                      }`}
                    >
                      #{rank}
                    </span>

                    {/* Avatar / Icon */}
                    <div className="w-9 h-9 rounded-full bg-midnight border border-slateSurface-border flex items-center justify-center font-black text-xs text-slate-200">
                      {scope === 'individual'
                        ? entry.avatarId || (entry.username ? entry.username.slice(0, 2).toUpperCase() : 'EX')
                        : scope === 'department'
                        ? '🏛️'
                        : '🎓'}
                    </div>

                    {/* Meta Info */}
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <span className="text-xs sm:text-sm font-bold text-slate-100 font-manrope">
                          {scope === 'individual'
                            ? entry.username
                            : scope === 'department'
                            ? entry.department
                            : entry.batch}
                        </span>
                        {isCurrent && (
                          <span className="text-[10px] font-black uppercase px-1.5 py-0.2 rounded bg-questLime text-midnight-950 shadow-sm">
                            YOU
                          </span>
                        )}
                        {entry.isDiuVerified && (
                          <span title="Verified DIU Student">
                            <ShieldCheck className="w-3.5 h-3.5 text-questLime flex-shrink-0" />
                          </span>
                        )}
                      </div>

                      <span className="text-[11px] text-slate-400 block">
                        {scope === 'individual' ? (
                          <>
                            {entry.department} &bull; {entry.batch}
                            {entry.rankTitle && (
                              <span className="ml-1.5 text-discoveryBlue font-semibold">
                                ({entry.rankTitle})
                              </span>
                            )}
                          </>
                        ) : scope === 'department' ? (
                          `${entry.playerCount || 0} active explorers &bull; Avg ${formatXP(entry.averageXp || 0)} XP/player`
                        ) : (
                          `${entry.playerCount || 0} registered students`
                        )}
                      </span>
                    </div>
                  </div>

                  {/* XP & Completed Stats */}
                  <div className="text-right">
                    <span
                      className={`font-mono font-black text-xs sm:text-sm block ${
                        rank === 1
                          ? 'text-warningAmber'
                          : isCurrent
                          ? 'text-questLime'
                          : 'text-slate-100'
                      }`}
                    >
                      {formatXP(entry.totalXp ?? entry.xp ?? 0)} XP
                    </span>
                    {scope === 'individual' && entry.completedNodeCount !== undefined && (
                      <span className="text-[10px] text-slate-400">
                        {entry.completedNodeCount} {entry.completedNodeCount === 1 ? 'quest' : 'quests'} completed
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
