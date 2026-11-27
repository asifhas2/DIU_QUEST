import React from 'react';
import { MobileBottomNav } from './MobileBottomNav';
import { DesktopSidebar } from './DesktopSidebar';
import { TopStatusBar } from './TopStatusBar';
import { OfflineBanner } from '@/components/common/OfflineBanner';
import { NavigationTab, UserProfile, PlayerStats, Campus, Mission, LocationItem } from '@/types';

interface AppShellProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  user: UserProfile;
  stats: PlayerStats;
  campuses: Campus[];
  selectedCampus: Campus;
  onSelectCampus: (campus: Campus) => void;
  isDemoMode: boolean;
  onToggleDemoMode: () => void;
  isOffline: boolean;
  activeMission?: Mission;
  discoveredPlaces: LocationItem[];
  onSelectMission: (mission: Mission) => void;
  onOpenQrScanner?: () => void;
  onOpenAuth?: (tab?: 'login' | 'register') => void;
  onLogout?: () => void;
  isAuthenticated?: boolean;
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onTabChange,
  user,
  stats,
  campuses,
  selectedCampus,
  onSelectCampus,
  isDemoMode,
  onToggleDemoMode,
  isOffline,
  activeMission,
  discoveredPlaces: _discoveredPlaces,
  onSelectMission: _onSelectMission,
  onOpenQrScanner,
  onOpenAuth,
  onLogout,
  isAuthenticated,
  children
}) => {
  return (
    <div className="min-h-screen bg-midnight text-slate-100 flex flex-col md:flex-row">
      {/* Desktop Sidebar (Left Rail) */}
      <DesktopSidebar
        activeTab={activeTab}
        onTabChange={onTabChange}
        campuses={campuses}
        selectedCampus={selectedCampus}
        onSelectCampus={onSelectCampus}
        activeQuestCount={activeMission ? 1 : 0}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 min-h-screen pb-20 md:pb-0">
        {/* Offline sync alert banner */}
        <OfflineBanner isOffline={isOffline} queuedCount={0} />

        {/* Top Status Bar */}
        <TopStatusBar
          user={user}
          stats={stats}
          isDemoMode={isDemoMode}
          onToggleDemoMode={onToggleDemoMode}
          onOpenProfile={() => onTabChange('profile')}
          onOpenQrScanner={onOpenQrScanner}
          campuses={campuses}
          selectedCampus={selectedCampus}
          onSelectCampus={onSelectCampus}
          onOpenAuth={onOpenAuth}
          onLogout={onLogout}
          isAuthenticated={isAuthenticated}
        />

        {/* Central Workspace */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto animate-fadeIn">
          {children}
        </main>
      </div>

      {/* Mobile Fixed 5-Item Bottom Navigation */}
      <MobileBottomNav
        activeTab={activeTab}
        onTabChange={onTabChange}
        activeQuestCount={activeMission ? 1 : 0}
      />
    </div>
  );
};
