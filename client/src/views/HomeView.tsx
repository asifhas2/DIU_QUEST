import React from 'react';
import {
  Sparkles,
  Compass,
  ArrowRight,
} from 'lucide-react';
import { UserProfile, PlayerStats, Mission, LocationItem } from '@/types';
import { ProgressBar } from '@/components/common/ProgressBar';
import { PrototypeTag } from '@/components/common/DemoModeBadge';
import { formatXP, calculateLevelFromXP } from '@/lib/utils';

interface HomeViewProps {
  user: UserProfile;
  stats: PlayerStats;
  activeMission?: Mission;
  discoveredPlaces: LocationItem[];
  allMissions: Mission[];
  onNavigateTab: (tab: any) => void;
  onSelectMission: (mission: Mission) => void;
  onOpenDualEntryGate?: () => void;
  onOpenMatchmaker?: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  user,
  stats,
  activeMission: _activeMission,
  discoveredPlaces: _discoveredPlaces,
  allMissions: _allMissions,
  onNavigateTab,
  onSelectMission: _onSelectMission,
  onOpenDualEntryGate,
  onOpenMatchmaker,
}) => {
  const levelInfo = calculateLevelFromXP(stats.totalXp);

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Hero Adventure Banner with Authentic DIU Campus Background */}
      <div className="relative overflow-hidden rounded-game-2xl border-2 border-slateSurface-border shadow-2xl p-6 sm:p-10 group bg-midnight-900 transition-all duration-500 hover:border-questLime/40">
        {/* Authentic DIU Campus Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-1000 ease-out group-hover:scale-105 pointer-events-none opacity-60"
          style={{ backgroundImage: `url('/images/diu-campus-hero.webp')` }}
        />

        {/* High-Contrast Gradient Veil for Enhanced Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#070D18]/92 via-[#0A1322]/80 to-[#070D18]/45 backdrop-blur-[0.5px] pointer-events-none" />

        <div className="relative z-10 max-w-2xl space-y-4 animate-fadeIn">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full text-[11px] font-black bg-questLime/20 text-questLime border border-questLime/40 flex items-center space-x-1.5 shadow-[0_0_12px_rgba(163,243,107,0.25)]">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span className="uppercase tracking-wider">DIU Permanent Campus • Smart City</span>
            </span>
            <PrototypeTag label="Verified 3D Campus Expedition" />
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-100 font-manrope tracking-tight leading-tight drop-shadow-md">
            Explore Your Campus. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-questLime via-[#B7F688] to-cyan-300">
              Clear the Fog of War.
            </span>
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl font-medium drop-shadow">
            Welcome, <strong className="text-questLime font-bold">{user.username}</strong>! Turn your real-world campus walks into game progress. Complete verified checkpoints, unlock Discovery Passport stamps, and advance your 3D explorer.
          </p>

          {/* Action Buttons: 3D Campus World Highlighted as Main Feature */}
          <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Primary 3D Campus World Button - Balanced, Refined, with Smooth Shimmer Animation */}
            <button
              onClick={() => onNavigateTab('world')}
              className="relative group overflow-hidden px-5 py-2.5 sm:px-6 sm:py-3 rounded-game-xl bg-gradient-to-r from-questLime via-[#B7F688] to-[#8EE24E] text-midnight-950 font-black text-xs sm:text-sm tracking-wide shadow-[0_4px_16px_rgba(163,243,107,0.35)] hover:shadow-[0_6px_25px_rgba(163,243,107,0.6)] hover:-translate-y-0.5 hover:scale-102 active:scale-95 active:translate-y-0 transition-all duration-300 border border-questLime/80 flex items-center space-x-2 cursor-pointer"
            >
              {/* Shimmer light sweep animation across button */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-12 pointer-events-none" />

              <span className="p-0.5 rounded-full text-midnight-950">
                <Sparkles className="w-4 h-4 fill-midnight-950 animate-pulse" />
              </span>
              <span>3D Campus World</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={() => onNavigateTab('skills')}
              className="px-4 py-2.5 sm:py-3 rounded-game-xl bg-slateSurface/90 hover:bg-slateSurface-light border border-slateSurface-border hover:border-slate-500 text-slate-200 font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all hover:scale-102 backdrop-blur-md"
            >
              <Compass className="w-4 h-4 text-discoveryBlue" />
              <span>Skill Trees</span>
            </button>

            <button
              onClick={() => onNavigateTab('backpack')}
              className="px-4 py-2.5 sm:py-3 rounded-game-xl bg-slateSurface/90 hover:bg-slateSurface-light border border-slateSurface-border hover:border-slate-500 text-slate-200 font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all hover:scale-102 backdrop-blur-md"
            >
              <span>🎒</span>
              <span>Survival Backpack</span>
            </button>
          </div>
        </div>

        {/* Ambient background decoration */}
        <div className="absolute -right-10 -bottom-10 w-80 h-80 rounded-full bg-questLime/15 blur-3xl pointer-events-none" />
      </div>

      {/* Level 0 Dual-Entry & Matchmaker Quick Access (Step 2 Power-Ups) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 rounded-game-xl bg-slateSurface border border-slateSurface-border flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-extrabold text-questLime uppercase tracking-wider">
              <span>🎯 Level 0 Entry Gate</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-questLime/20 border border-questLime/40 text-questLime">
                {user.entryMode === 'running_student' || user.entryMode === 'mode_b_running'
                  ? 'Mode B: Running Student'
                  : 'Mode A: New Applicant'}
              </span>
            </div>
            <h3 className="text-base font-extrabold text-slate-100 font-manrope mt-1">
              Dual-Entry Onboarding Gate
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              New Applicants start from Level 1 (Admission Desk). Running DIU Students select department & year to auto-bypass Levels 1–2 and jump straight to Department Hub (Level 3).
            </p>
          </div>
          <button
            onClick={onOpenDualEntryGate}
            className="w-full py-2.5 px-4 rounded-game bg-midnight border border-questLime/40 text-questLime hover:bg-questLime hover:text-midnight-900 text-xs font-extrabold transition-all text-center flex items-center justify-center space-x-2"
          >
            <span>Configure Entry Mode</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="p-5 rounded-game-xl bg-slateSurface border border-slateSurface-border flex flex-col justify-between space-y-3">
          <div>
            <div className="flex items-center space-x-2 text-xs font-extrabold text-discoveryBlue uppercase tracking-wider">
              <span>⚡ 30-Second AI Matchmaker</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-discoveryBlue/20 border border-discoveryBlue/40 text-discoveryBlue">
                Power-Up 1
              </span>
            </div>
            <h3 className="text-base font-extrabold text-slate-100 font-manrope mt-1">
              7-Department & Club Matchmaker
            </h3>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Answer 4 fast questions to get your ideal DIU department match (SWE, CSE, BBA, EEE, NFE, LAW, Pharmacy) and top 2 student clubs with bilingual reasoning.
            </p>
          </div>
          <button
            onClick={onOpenMatchmaker}
            className="w-full py-2.5 px-4 rounded-game bg-discoveryBlue/15 border border-discoveryBlue/40 text-discoveryBlue hover:bg-discoveryBlue hover:text-midnight-900 text-xs font-extrabold transition-all text-center flex items-center justify-center space-x-2"
          >
            <span>Launch 30-Sec Matchmaker</span>
            <Sparkles className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Level & XP Progression Card */}
      <div className="p-5 rounded-game-lg bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Level Status</span>
              <span className="px-2 py-0.5 rounded text-[11px] font-extrabold bg-questLime text-midnight-900 font-mono">
                Level {levelInfo.level}
              </span>
            </div>
            <h3 className="text-lg font-extrabold text-slate-100 font-manrope mt-0.5">
              Rank: <span className="text-questLime">{levelInfo.rankTitle}</span>
            </h3>
          </div>

          <div className="text-left sm:text-right font-mono">
            <span className="text-xl font-extrabold text-slate-100">{formatXP(stats.totalXp)}</span>
            <span className="text-xs text-slate-400 font-normal"> / {formatXP(levelInfo.nextLevelXp + (stats.totalXp - levelInfo.currentLevelXp))} XP</span>
            <p className="text-[10px] text-discoveryBlue font-sans">Formula: round(100 &times; Level<sup>1.5</sup>)</p>
          </div>
        </div>

        <ProgressBar
          value={levelInfo.progressPct}
          color="lime"
          size="md"
          label={`Progress to Level ${levelInfo.level + 1}`}
          showPercentage
        />
      </div>
    </div>
  );
};
