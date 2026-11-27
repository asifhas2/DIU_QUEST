import React, { useState } from 'react';
import { Bell, Sparkles, ShieldCheck, Camera, Building2, ChevronDown, LogIn, LogOut } from 'lucide-react';
import { UserProfile, PlayerStats, Campus } from '@/types';
import { DemoModeBadge } from '@/components/common/DemoModeBadge';
import { formatXP } from '@/lib/utils';

interface TopStatusBarProps {
  user: UserProfile;
  stats: PlayerStats;
  isDemoMode: boolean;
  onToggleDemoMode: () => void;
  onOpenNotifications?: () => void;
  onOpenProfile?: () => void;
  onOpenQrScanner?: () => void;
  campuses?: Campus[];
  selectedCampus?: Campus;
  onSelectCampus?: (campus: Campus) => void;
  onOpenAuth?: (tab?: 'login' | 'register') => void;
  onLogout?: () => void;
  isAuthenticated?: boolean;
}

export const TopStatusBar: React.FC<TopStatusBarProps> = ({
  user,
  stats,
  isDemoMode,
  onToggleDemoMode,
  onOpenProfile,
  onOpenQrScanner,
  campuses,
  selectedCampus,
  onSelectCampus,
  onOpenAuth,
  onLogout,
  isAuthenticated,
}) => {
  const [campusDropdownOpen, setCampusDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-midnight/90 backdrop-blur-md border-b border-slateSurface-border px-4 lg:px-8 py-2.5 flex items-center justify-between">
      {/* Left: Avatar Ring & Student Identity */}
      <div className="flex items-center space-x-3">
        <div
          onClick={onOpenProfile}
          className="flex items-center space-x-2.5 cursor-pointer group"
        >
          {/* Avatar Ring */}
          <div className="relative">
            <div className="w-9 h-9 rounded-full bg-slateSurface border-2 border-discoveryBlue flex items-center justify-center font-bold text-xs text-discoveryBlue shadow-sm group-hover:border-questLime transition-colors">
              {user.avatarId || 'EX'}
            </div>
            {user.isDiuVerified && (
              <span
                title="Verified DIU Student"
                className="absolute -bottom-1 -right-1 bg-questLime text-midnight-900 rounded-full p-0.5 border border-midnight shadow"
              >
                <ShieldCheck className="w-3 h-3" />
              </span>
            )}
          </div>

          <div className="flex flex-col">
            <div className="flex items-center space-x-1.5">
              <span className="text-xs font-bold text-slate-100 font-manrope truncate max-w-[110px] sm:max-w-[160px]">
                {user.username}
              </span>
              <span className="text-[10px] px-1.5 py-0.2 rounded bg-slateSurface text-slate-300 font-semibold border border-slateSurface-border">
                Lvl {stats.level}
              </span>
            </div>
            <span className="text-[10px] text-questLime font-semibold">
              {stats.rankTitle}
            </span>
          </div>
        </div>

        {/* XP Quick Meter (visible on md+) */}
        <div className="hidden sm:flex items-center space-x-2 px-3 py-1 rounded-full bg-slateSurface border border-slateSurface-border text-xs">
          <Sparkles className="w-3.5 h-3.5 text-questLime" />
          <span className="font-mono font-bold text-slate-100">{formatXP(stats.totalXp)} XP</span>
        </div>
      </div>

      {/* Center/Right: Campus Selector & Actions */}
      <div className="flex items-center space-x-2">
        {/* Compact Campus Switcher (Mobile & Desktop friendly) */}
        {campuses && selectedCampus && onSelectCampus && (
          <div className="relative">
            <button
              onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
              className="flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-slateSurface hover:bg-slateSurface-light border border-slateSurface-border text-xs font-semibold text-slate-200 transition-colors max-w-[130px] sm:max-w-[180px]"
              title="Switch Campus"
            >
              <Building2 className="w-3.5 h-3.5 text-discoveryBlue flex-shrink-0" />
              <span className="truncate text-[11px]">
                {selectedCampus.shortName || selectedCampus.name}
              </span>
              <ChevronDown className="w-3 h-3 text-slate-400 flex-shrink-0" />
            </button>

            {campusDropdownOpen && (
              <div className="absolute top-full right-0 mt-1.5 w-64 bg-slateSurface border border-slateSurface-border rounded-game shadow-2xl p-1 z-50 animate-fadeIn">
                <div className="px-3 py-1.5 text-[10px] uppercase font-bold text-slate-400 border-b border-slateSurface-border/60">
                  Select Active Campus
                </div>
                {campuses.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => {
                      onSelectCampus(c);
                      setCampusDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-game text-xs font-medium flex items-center justify-between transition-colors ${
                      selectedCampus.id === c.id
                        ? 'bg-discoveryBlue/20 text-discoveryBlue font-bold'
                        : 'text-slate-300 hover:bg-midnight'
                    }`}
                  >
                    <div className="truncate">
                      <div className="truncate font-semibold">{c.name}</div>
                      <div className="text-[10px] text-slate-400">{c.shortName}</div>
                    </div>
                    {c.isPrototype && (
                      <span className="text-[9px] px-1 py-0.5 rounded bg-midnight text-questLime border border-questLime/30 ml-1">
                        Beta
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* QR Scanner Shortcut */}
        {onOpenQrScanner && (
          <button
            onClick={onOpenQrScanner}
            className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slateSurface hover:bg-[#1E3148] border border-[#53B8FF]/50 text-[#53B8FF] text-xs font-bold transition shadow"
            title="Scan Campus QR Checkpoint"
          >
            <Camera className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Scan QR</span>
          </button>
        )}

        {/* Highlighted DEMO MODE Badge */}
        <DemoModeBadge
          active={isDemoMode}
          onToggle={onToggleDemoMode}
          size="sm"
        />

        {/* User Account / Auth Action Button */}
        {isAuthenticated ? (
          <button
            onClick={onLogout}
            title={`Logged in as ${user.username}. Click to sign out.`}
            className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-full bg-slateSurface hover:bg-red-500/15 border border-slateSurface-border hover:border-red-500/40 text-slate-300 hover:text-red-300 text-xs font-bold transition shadow-sm"
          >
            <LogOut className="w-3.5 h-3.5 text-red-400" />
            <span className="hidden sm:inline">Sign Out</span>
          </button>
        ) : (
          <button
            onClick={() => onOpenAuth && onOpenAuth('login')}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-questLime to-[#B7F688] hover:from-questLime-hover hover:to-questLime text-midnight-950 text-xs font-black shadow-[0_0_15px_rgba(163,243,107,0.4)] hover:shadow-[0_0_20px_rgba(163,243,107,0.7)] transition active:scale-95"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span className="hidden xs:inline">Sign In / Register</span>
          </button>
        )}

        {/* Notifications / Quick Action */}
        <button
          aria-label="Campus Alerts"
          className="w-8 h-8 rounded-full bg-slateSurface border border-slateSurface-border flex items-center justify-center text-slate-400 hover:text-slate-200 transition-colors relative"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-questLime animate-pulse" />
        </button>
      </div>
    </header>
  );
};
