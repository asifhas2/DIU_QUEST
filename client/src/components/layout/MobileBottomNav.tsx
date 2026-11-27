import React from 'react';
import { Home, Sparkles, GraduationCap, Briefcase, User } from 'lucide-react';
import { NavigationTab } from '@/types';
import { cn } from '@/lib/utils';

interface MobileBottomNavProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  activeQuestCount?: number;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onTabChange,
}) => {
  const isWorldActive = activeTab === 'world' || activeTab === 'journey';

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-midnight-900/95 backdrop-blur-md border-t border-slateSurface-border shadow-2xl pb-safe"
    >
      <div className="grid grid-cols-5 items-center justify-between h-16 max-w-lg mx-auto px-1">
        {/* 1. Home */}
        <button
          onClick={() => onTabChange('home')}
          className={cn(
            'flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] transition-colors relative',
            activeTab === 'home' ? 'text-discoveryBlue' : 'text-slate-400 hover:text-slate-200'
          )}
        >
          <Home className="w-5 h-5 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Home</span>
          {activeTab === 'home' && (
            <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-discoveryBlue" />
          )}
        </button>

        {/* 2. Skills */}
        <button
          onClick={() => onTabChange('skills')}
          className={cn(
            'flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] transition-colors relative',
            activeTab === 'skills' ? 'text-discoveryBlue' : 'text-slate-400 hover:text-slate-200'
          )}
        >
          <GraduationCap className="w-5 h-5 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Skills</span>
          {activeTab === 'skills' && (
            <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-discoveryBlue" />
          )}
        </button>

        {/* 3. Center Signature Highlight: 3D World */}
        <div className="flex items-center justify-center -mt-6">
          <button
            onClick={() => onTabChange('world')}
            aria-label="3D Campus World"
            className={cn(
              'flex flex-col items-center justify-center w-14 h-14 rounded-full font-bold shadow-lime-glow transition-transform active:scale-95 group focus:outline-none focus:ring-2 focus:ring-questLime focus:ring-offset-2 focus:ring-offset-midnight',
              isWorldActive
                ? 'bg-questLime text-midnight-900 ring-2 ring-questLime'
                : 'bg-questLime hover:bg-questLime-hover text-midnight-900'
            )}
          >
            <Sparkles className="w-6 h-6 animate-pulse" />
            <span className="text-[9px] font-extrabold uppercase tracking-tight mt-0.5 leading-none">
              3D
            </span>
          </button>
        </div>

        {/* 4. Backpack */}
        <button
          onClick={() => onTabChange('backpack')}
          className={cn(
            'flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] transition-colors relative',
            activeTab === 'backpack' ? 'text-discoveryBlue' : 'text-slate-400 hover:text-slate-200'
          )}
        >
          <Briefcase className="w-5 h-5 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">Backpack</span>
          {activeTab === 'backpack' && (
            <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-discoveryBlue" />
          )}
        </button>

        {/* 5. Profile / Virtual ID */}
        <button
          onClick={() => onTabChange('profile')}
          className={cn(
            'flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] transition-colors relative',
            activeTab === 'profile' ? 'text-discoveryBlue' : 'text-slate-400 hover:text-slate-200'
          )}
        >
          <User className="w-5 h-5 mb-0.5" />
          <span className="text-[11px] font-semibold tracking-tight">DIU ID</span>
          {activeTab === 'profile' && (
            <span className="absolute bottom-1 w-1.5 h-1.5 rounded-full bg-discoveryBlue" />
          )}
        </button>
      </div>
    </nav>
  );
};
