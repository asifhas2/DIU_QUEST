import React from 'react';
import {
  Compass,
  Sparkles,
  User,
  Trophy,
  ShieldAlert,
  Building2,
  ChevronDown,
  Layers,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { NavigationTab, Campus } from '@/types';
import { cn } from '@/lib/utils';

interface DesktopSidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  campuses: Campus[];
  selectedCampus: Campus;
  onSelectCampus: (campus: Campus) => void;
  activeQuestCount?: number;
}

export const DesktopSidebar: React.FC<DesktopSidebarProps> = ({
  activeTab,
  onTabChange,
  campuses,
  selectedCampus,
  onSelectCampus,
}) => {
  const [campusDropdownOpen, setCampusDropdownOpen] = React.useState(false);

  const isWorldActive = activeTab === 'world' || activeTab === 'journey';

  const mainNavItems: {
    id: NavigationTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    highlight?: boolean;
    badge?: string;
  }[] = [
    { id: 'home', label: 'Overview & Home', icon: Compass },
    {
      id: 'world',
      label: '3D Campus World',
      icon: Sparkles,
      highlight: true
    },
    { id: 'skills', label: 'Year 1–4 Skills', icon: GraduationCap },
    { id: 'backpack', label: 'Survival Backpack', icon: Briefcase },
    { id: 'profile', label: 'Virtual DIU ID', icon: User },
    { id: 'leaderboard', label: 'Leaderboards', icon: Trophy },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 lg:w-72 bg-midnight-900 border-r border-slateSurface-border h-screen sticky top-0 flex-shrink-0 z-30 select-none">
      {/* Brand Header */}
      <div className="p-5 border-b border-slateSurface-border">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onTabChange('home')}>
          <div className="w-10 h-10 rounded-game bg-slateSurface border border-questLime/40 flex items-center justify-center text-questLime shadow-lime-glow-sm">
            <Sparkles className="w-5 h-5 fill-questLime/20" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-base tracking-wider text-slate-100 font-manrope">
                DIU QUEST
              </span>
              <span className="bg-questLime/15 text-questLime text-[10px] font-bold px-1.5 py-0.2 rounded border border-questLime/30">
                v3.0
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Campus Exploration RPG</p>
          </div>
        </div>

        {/* Campus Switcher */}
        <div className="mt-4 relative">
          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1 block">
            Active Campus
          </label>
          <button
            onClick={() => setCampusDropdownOpen(!campusDropdownOpen)}
            className="w-full flex items-center justify-between px-3 py-2 rounded-game bg-slateSurface border border-slateSurface-border hover:border-discoveryBlue/50 text-left transition-all"
          >
            <div className="flex items-center space-x-2 truncate">
              <Building2 className="w-4 h-4 text-discoveryBlue flex-shrink-0" />
              <span className="text-xs font-semibold text-slate-200 truncate">
                {selectedCampus.name}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
          </button>

          {campusDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-slateSurface border border-slateSurface-border rounded-game shadow-2xl p-1 z-50">
              {campuses.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onSelectCampus(c);
                    setCampusDropdownOpen(false);
                  }}
                  className={cn(
                    'w-full text-left px-3 py-2 rounded-md text-xs font-medium flex items-center justify-between hover:bg-slateSurface-light transition-colors',
                    c.id === selectedCampus.id ? 'text-questLime bg-questLime/10 font-bold' : 'text-slate-300'
                  )}
                >
                  <span className="truncate">{c.name}</span>
                  {c.isPrototype && (
                    <span className="text-[9px] bg-slateSurface-border px-1.5 py-0.5 rounded text-slate-400">
                      Sample
                    </span>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5" aria-label="Desktop Navigation">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          const isActive = item.id === 'world' ? isWorldActive : activeTab === item.id;

          if (item.highlight) {
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={cn(
                  'w-full flex items-center justify-between px-3.5 py-2.5 rounded-game font-bold text-xs transition-all group my-2',
                  isActive
                    ? 'bg-questLime text-midnight-900 shadow-lime-glow font-extrabold'
                    : 'bg-questLime/15 text-questLime border border-questLime/40 hover:bg-questLime/25'
                )}
              >
                <div className="flex items-center space-x-2.5">
                  <Icon className={cn('w-4 h-4', isActive ? 'text-midnight-900' : 'text-questLime')} />
                  <span>{item.label}</span>
                </div>
                <span className={cn('text-[9px] uppercase px-1.5 py-0.5 rounded font-bold', isActive ? 'bg-midnight-900/20 text-midnight-900' : 'bg-questLime/20 text-questLime')}>
                  Signature
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={cn(
                'w-full flex items-center justify-between px-3.5 py-2.5 rounded-game text-xs font-semibold transition-all',
                isActive
                  ? 'bg-slateSurface text-discoveryBlue border border-discoveryBlue/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slateSurface/50'
              )}
            >
              <div className="flex items-center space-x-2.5 truncate">
                <Icon className={cn('w-4 h-4 flex-shrink-0', isActive ? 'text-discoveryBlue' : 'text-slate-400')} />
                <span className="truncate">{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30 text-[10px] font-bold px-2 py-0.5 rounded-full">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}

        {/* Admin Section */}
        <div className="pt-4 mt-4 border-t border-slateSurface-border">
          <div className="px-3 mb-2 text-[10px] uppercase font-bold tracking-wider text-slate-500">
            Governance & Ops
          </div>
          <button
            onClick={() => onTabChange('admin')}
            className={cn(
              'w-full flex items-center justify-between px-3.5 py-2 rounded-game text-xs font-medium transition-all',
              activeTab === 'admin'
                ? 'bg-slateSurface text-warningAmber border border-warningAmber/30'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slateSurface/40'
            )}
          >
            <div className="flex items-center space-x-2.5">
              <ShieldAlert className="w-4 h-4 text-warningAmber" />
              <span>Admin Preview</span>
            </div>
            <span className="text-[10px] font-mono text-slate-500">RBAC</span>
          </button>
        </div>
      </nav>

      {/* Footer System Status */}
      <div className="p-4 border-t border-slateSurface-border bg-midnight/40 text-[11px] text-slate-400 flex items-center justify-between">
        <div className="flex items-center space-x-1.5">
          <Layers className="w-3.5 h-3.5 text-discoveryBlue" />
          <span>DIU Smart City v3.0</span>
        </div>
        <span className="inline-flex items-center text-[10px] text-questLime font-semibold">
          <span className="w-1.5 h-1.5 rounded-full bg-questLime mr-1 animate-pulse" />
          Live
        </span>
      </div>
    </aside>
  );
};
