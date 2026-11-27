import React from 'react';
import { Trophy, Compass, ArrowRight } from 'lucide-react';
import { PlayerStats, Mission, LocationItem } from '@/types';
import { ProgressBar } from '@/components/common/ProgressBar';

interface ContextualDrawerProps {
  stats: PlayerStats;
  activeMission?: Mission;
  discoveredPlaces: LocationItem[];
  onOpenLeaderboard: () => void;
  onOpenPassport: () => void;
  onSelectMission: (mission: Mission) => void;
}

export const ContextualDrawer: React.FC<ContextualDrawerProps> = ({
  stats,
  activeMission,
  discoveredPlaces,
  onOpenLeaderboard,
  onOpenPassport,
  onSelectMission
}) => {
  return (
    <aside className="hidden xl:flex flex-col w-80 bg-midnight-900 border-l border-slateSurface-border h-screen sticky top-0 flex-shrink-0 p-5 space-y-6 overflow-y-auto">
      {/* Freshers' Survival Pack Progress */}
      <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-200 font-manrope uppercase tracking-wider">
            Freshers' Survival Pack
          </span>
          <span className="text-xs font-bold text-questLime">Chapter 1</span>
        </div>
        <ProgressBar
          value={stats.completedMissionCount || 0}
          max={5}
          size="md"
          color="lime"
          label={`${stats.completedMissionCount || 0}/5 Quests Solved`}
          showPercentage
        />
        <p className="text-[11px] text-slate-400 leading-relaxed">
          Complete Chapter 1 to earn the exclusive <strong className="text-slate-200">Freshers' Graduate</strong> badge and stamp your Discovery Passport.
        </p>
      </div>

      {/* Active Mission Quick Card */}
      {activeMission && (
        <div className="p-4 rounded-game-lg bg-slateSurface border border-discoveryBlue/40 shadow-blue-glow-sm space-y-2.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="px-2 py-0.5 rounded-full bg-discoveryBlue/15 text-discoveryBlue font-bold border border-discoveryBlue/30 uppercase">
              Current Mission
            </span>
            <span className="font-mono font-bold text-questLime">+{activeMission.xpReward} XP</span>
          </div>
          <h4 className="text-sm font-bold text-slate-100 font-manrope">{activeMission.title}</h4>
          <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">{activeMission.shortDesc}</p>
          <button
            onClick={() => onSelectMission(activeMission)}
            className="w-full mt-2 py-2 px-3 rounded-game bg-discoveryBlue/20 hover:bg-discoveryBlue/30 text-discoveryBlue border border-discoveryBlue/40 text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors"
          >
            <span>Resume Quest Flow</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Discovery Passport Preview */}
      <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Compass className="w-4 h-4 text-discoveryBlue" />
            <span className="text-xs font-bold text-slate-200 font-manrope">Campus Passport</span>
          </div>
          <span className="text-xs font-mono font-bold text-slate-300">
            {stats.discoveredCount} Discovered
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2 pt-1">
          {discoveredPlaces.slice(0, 4).map((place) => (
            <div
              key={place.id}
              title={`${place.name} - ${place.isDiscovered ? 'Stamped' : 'Undiscovered'}`}
              className={`h-12 rounded-game-sm border flex items-center justify-center text-[10px] font-bold text-center p-1 transition-all ${
                place.isDiscovered
                  ? 'bg-questLime/10 border-questLime/40 text-questLime'
                  : 'bg-slateSurface-light/40 border-slateSurface-border text-slate-500'
              }`}
            >
              {place.isDiscovered ? '✓' : '?'}
            </div>
          ))}
        </div>
        <button
          onClick={onOpenPassport}
          className="w-full text-center text-xs font-semibold text-slate-400 hover:text-slate-200 transition-colors pt-1"
        >
          View Full Passport & Badges &rarr;
        </button>
      </div>

      {/* Leaderboard Teaser */}
      <div className="p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="w-4 h-4 text-warningAmber" />
            <span className="text-xs font-bold text-slate-200 font-manrope">Department Derby</span>
          </div>
          <span className="text-[10px] bg-warningAmber/15 text-warningAmber font-bold px-1.5 py-0.5 rounded border border-warningAmber/30">
            Live
          </span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between text-slate-300 font-medium">
            <span className="flex items-center space-x-1.5">
              <span className="font-mono text-warningAmber font-bold">#1</span>
              <span>CSE Tigers</span>
            </span>
            <span className="font-mono font-bold text-slate-200">14,820 XP</span>
          </div>
          <div className="flex items-center justify-between text-slate-300 font-medium">
            <span className="flex items-center space-x-1.5">
              <span className="font-mono text-slate-400 font-bold">#2</span>
              <span>SWE Knights</span>
            </span>
            <span className="font-mono font-bold text-slate-200">12,450 XP</span>
          </div>
        </div>
        <button
          onClick={onOpenLeaderboard}
          className="w-full text-center text-xs font-semibold text-discoveryBlue hover:underline pt-1"
        >
          Open Leaderboard & Standings &rarr;
        </button>
      </div>
    </aside>
  );
};
