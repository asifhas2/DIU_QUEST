import React, { useState, useEffect } from 'react';
import { AppShell } from '@/components/layout/AppShell';
import { HomeView } from '@/views/HomeView';
import { JourneyView } from '@/views/JourneyView';
import { ProfileView } from '@/views/ProfileView';
import { LeaderboardView } from '@/views/LeaderboardView';
import { AdminPreviewView } from '@/views/AdminPreviewView';
import { SkillsView } from '@/views/SkillsView';
import { BackpackView } from '@/views/BackpackView';
import { DualEntryGateModal } from '@/components/onboarding/DualEntryGateModal';
import { MatchmakerModal } from '@/components/onboarding/MatchmakerModal';
import { apiClient } from '@/services/api';
import {
  mockCampuses,
  mockUser,
  mockPlayerStats,
  mockMissions,
  mockLocations,
  mockRoadmapNodes,
} from '@/data/mockData';
import { NavigationTab, Mission, Campus, LocationItem, RoadmapNode, UserProfile, PlayerStats } from '@/types';
import { ActiveMissionModal } from '@/components/quests/ActiveMissionModal';
import { ShareAchievementModal, AchievementDetails } from '@/components/achievements/ShareAchievementModal';
import { JudgeQuickJumpDrawer } from '@/components/common/JudgeQuickJumpDrawer';
import { AuthModal } from '@/components/auth/AuthModal';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<NavigationTab>('home');
  const [selectedCampus, setSelectedCampus] = useState<Campus>(mockCampuses[0]);
  const [isDemoMode, setIsDemoMode] = useState<boolean>(true);
  const [isOffline, setIsOffline] = useState<boolean>(!navigator.onLine);

  // Dynamic User & Game State
  const [currentUser, setCurrentUser] = useState<UserProfile>(mockUser);
  const [stats, setStats] = useState(mockPlayerStats);
  const [missions, setMissions] = useState<Mission[]>(mockMissions);
  const [locations, setLocations] = useState<LocationItem[]>(mockLocations);
  const [roadmapNodes, setRoadmapNodes] = useState<RoadmapNode[]>(mockRoadmapNodes);

  const [activeMission, setActiveMission] = useState<Mission | undefined>(mockMissions[1]);
  const [interactiveMissionModal, setInteractiveMissionModal] = useState<Mission | null>(null);

  // Onboarding & Matchmaker Modals
  const [isDualEntryOpen, setIsDualEntryOpen] = useState<boolean>(false);
  const [isMatchmakerOpen, setIsMatchmakerOpen] = useState<boolean>(false);

  // 3D Journey Animation Transition State
  const [completedTransition, setCompletedTransition] = useState<{
    fromIndex: number;
    toIndex: number;
    earnedXp?: number;
    missionTitle?: string;
  } | null>(null);

  // Share Achievement Card Modal State
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [shareAchievementData, setShareAchievementData] = useState<AchievementDetails | null>(null);

  // Judge Quick-Jump Drawer State (Section 10 Step 7)
  const [isJudgeDrawerOpen, setIsJudgeDrawerOpen] = useState(false);

  // User Auth Modal State
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');

  // Load and synchronize user profile and total XP persistently from MongoDB
  const fetchUserProfile = async () => {
    try {
      const profile = await apiClient.getMe();
      if (profile.user) {
        setCurrentUser(profile.user);
      }
      if (profile.stats) {
        setStats(profile.stats);
      }
    } catch (err) {
      console.warn('Initial profile load (using demo fallback if unauthenticated):', err);
    }
  };

  useEffect(() => {
    fetchUserProfile();
  }, []);

  // Monitor network online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const handleSelectModeA = async () => {
    try {
      await apiClient.setEntryMode({ entryMode: 'mode_a_fresher' });
    } catch (e) {
      console.warn('Backend sync for Mode A (demo simulation fallback):', e);
    }
    setCurrentUser((prev) => ({
      ...prev,
      entryMode: 'applicant',
      virtualIdStage: 'applicant_rookie',
    }));
    setIsDualEntryOpen(false);
  };

  const handleSelectModeB = async (deptId: string, year: number) => {
    try {
      await apiClient.setEntryMode({
        entryMode: 'mode_b_running',
        selectedDepartmentId: deptId,
        currentYear: year,
      });
    } catch (e) {
      console.warn('Backend sync for Mode B (demo simulation fallback):', e);
    }
    setCurrentUser((prev) => ({
      ...prev,
      entryMode: 'running_student',
      selectedDepartmentId: deptId,
      currentYear: year,
      virtualIdStage: 'smart_cadet',
    }));
    setIsDualEntryOpen(false);
  };

  const handleAdoptDepartment = async (departmentId: string, clubIds: string[]) => {
    try {
      await apiClient.updateMe({
        selectedDepartmentId: departmentId,
        joinedClubIds: clubIds,
      });
    } catch (e) {
      console.warn('Backend sync for department adoption (demo simulation fallback):', e);
    }
    setCurrentUser((prev) => ({
      ...prev,
      selectedDepartmentId: departmentId,
      joinedClubIds: clubIds,
      stickers: Array.from(new Set([...(prev.stickers || []), 'stk_dept_insignia'])),
    }));
  };

  const handleSelectMission = (mission: Mission) => {
    setActiveMission(mission);
    setInteractiveMissionModal(mission);
  };

  const handleOpenShareModal = (achievement?: AchievementDetails) => {
    setShareAchievementData(
      achievement || {
        title: activeMission?.title || 'Freshers\' Survival Pack Milestone',
        badgeName: activeMission?.badgeName || 'Scholar Seeker',
        earnedXp: activeMission?.xpReward || 150,
        rankTitle: stats.rankTitle,
        campusName: selectedCampus.name,
      }
    );
    setIsShareModalOpen(true);
  };

  const handleMissionCompleted = (result: any) => {
    const missionId = interactiveMissionModal?.id || '';
    const earnedXp =
      result.completion?.finalXp ||
      result.xpBreakdown?.finalXp ||
      interactiveMissionModal?.xpReward ||
      150;

    // 1. Update Player Stats & Progression
    if (result.playerStats) {
      setStats((prev) => ({
        ...prev,
        totalXp: result.playerStats.totalXp,
        level: result.playerStats.level,
        rankTitle: result.playerStats.rankTitle,
        completedMissionCount: (prev?.completedMissionCount || 0) + 1,
        discoveredCount: (prev?.discoveredCount || 0) + 1,
      }));
    } else {
      setStats((prev) => ({
        ...prev,
        totalXp: (prev?.totalXp || 0) + earnedXp,
        completedMissionCount: (prev?.completedMissionCount || 0) + 1,
        discoveredCount: (prev?.discoveredCount || 0) + 1,
      }));
    }

    // 2. Discover & Stamp Campus Locations in Discovery Passport + Map Fog of War
    const targetLocIds = interactiveMissionModal?.locationIds || [];
    setLocations((prev) =>
      prev.map((loc) =>
        targetLocIds.includes(loc.id) || loc.id === interactiveMissionModal?.locationIds?.[0]
          ? { ...loc, isDiscovered: true, discoveredAt: new Date().toISOString() }
          : loc
      )
    );

    // 3. Mark completed mission in missions list and unlock next mission
    setMissions((prev) => {
      const idx = prev.findIndex((m) => m.id === missionId);
      return prev.map((m, i) => {
        if (m.id === missionId) return { ...m, status: 'completed' as const };
        if (i === idx + 1 && m.status === 'locked') return { ...m, status: 'available' as const };
        return m;
      });
    });

    // 4. Update Roadmap Nodes (Mark current completed and unlock next node)
    const missionIdx = missions.findIndex((m) => m.id === missionId);
    const fromIdx = Math.max(0, missionIdx >= 0 ? missionIdx : 0);
    const toIdx = Math.min(fromIdx + 1, roadmapNodes.length - 1);

    setRoadmapNodes((prev) =>
      prev.map((n, i) => {
        if (i === fromIdx) return { ...n, state: 'completed' as const, status: 'completed' as const };
        if (i === toIdx && n.state === 'locked') return { ...n, state: 'active' as const, status: 'active' as const };
        return n;
      })
    );

    // 5. Trigger 3D Journey transition animation data
    setCompletedTransition({
      fromIndex: fromIdx,
      toIndex: toIdx,
      earnedXp,
      missionTitle: interactiveMissionModal?.title || 'Quest Conquered',
    });
  };

  // Real-time synchronization when a 3D World Level / Sub-Level is completed
  const handleLevelCompleted = async (result: any) => {
    // 1. Immediately update local state to provide instant responsive visual feedback
    if (result?.playerStats) {
      setStats((prev) => ({
        ...prev,
        totalXp: result.playerStats.totalXp ?? ((prev?.totalXp || 0) + (result?.earnedXp || 0)),
        level: result.playerStats.level ?? prev?.level,
        rankTitle: result.playerStats.rankTitle ?? prev?.rankTitle,
        completedNodeCount: (prev?.completedNodeCount || 0) + 1,
      }));
    } else if (result?.earnedXp) {
      setStats((prev) => ({
        ...prev,
        totalXp: (prev?.totalXp || 0) + result.earnedXp,
        completedNodeCount: (prev?.completedNodeCount || 0) + 1,
      }));
    }

    // 2. Fetch authoritative database state to ensure persistent storage across refreshes
    await fetchUserProfile();
  };

  const handleAuthSuccess = (user: UserProfile, newStats: PlayerStats) => {
    setCurrentUser(user);
    if (newStats) {
      setStats(newStats);
    }
    fetchUserProfile();
  };

  const handleLogout = () => {
    apiClient.logout();
    setCurrentUser(mockUser);
    setStats(mockPlayerStats);
    fetchUserProfile();
  };

  return (
    <>
      <AppShell
        activeTab={activeTab}
        onTabChange={setActiveTab}
        user={currentUser}
        stats={stats}
        campuses={mockCampuses}
        selectedCampus={selectedCampus}
        onSelectCampus={setSelectedCampus}
        isDemoMode={isDemoMode}
        onToggleDemoMode={() => {
          setIsDemoMode(true);
          setIsJudgeDrawerOpen(true);
        }}
        isOffline={isOffline}
        activeMission={activeMission}
        discoveredPlaces={locations}
        onSelectMission={handleSelectMission}
        onOpenAuth={(tab) => {
          setAuthModalTab(tab || 'login');
          setIsAuthModalOpen(true);
        }}
        onLogout={handleLogout}
        isAuthenticated={apiClient.isAuthenticated()}
      >
        {activeTab === 'home' && (
          <HomeView
            user={currentUser}
            stats={stats}
            activeMission={activeMission}
            discoveredPlaces={locations}
            allMissions={missions}
            onNavigateTab={setActiveTab}
            onSelectMission={handleSelectMission}
            onOpenDualEntryGate={() => setIsDualEntryOpen(true)}
            onOpenMatchmaker={() => setIsMatchmakerOpen(true)}
          />
        )}

        {(activeTab === 'journey' || activeTab === 'world') && (
          <JourneyView
            nodes={roadmapNodes}
            allMissions={missions}
            onSelectMission={handleSelectMission}
            onNavigateToMap={() => setActiveTab('journey')}
            completedTransition={completedTransition}
            onClearTransition={() => setCompletedTransition(null)}
            onOpenShareModal={handleOpenShareModal}
            user={currentUser}
            stats={stats}
            onLevelCompleted={handleLevelCompleted}
          />
        )}

        {activeTab === 'skills' && (
          <SkillsView
            user={currentUser}
            stats={stats}
            onRefreshUser={async () => {
              try {
                const profile = await apiClient.getMyProfile();
                if (profile.user) setCurrentUser(profile.user);
                if (profile.stats) setStats(profile.stats);
              } catch (e) {
                console.warn('Refresh user error:', e);
              }
            }}
          />
        )}

        {activeTab === 'backpack' && (
          <BackpackView user={currentUser} />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            user={currentUser}
            stats={stats}
            discoveredPlaces={locations}
            onOpenShareModal={() => handleOpenShareModal()}
            onOpenDualEntryGate={() => setIsDualEntryOpen(true)}
            onOpenMatchmaker={() => setIsMatchmakerOpen(true)}
          />
        )}

        {activeTab === 'leaderboard' && (
          <LeaderboardView currentUser={currentUser} stats={stats} />
        )}

        {activeTab === 'admin' && (
          <AdminPreviewView />
        )}
      </AppShell>

      {/* Level 0: Dual-Entry Onboarding Gate Modal */}
      <DualEntryGateModal
        isOpen={isDualEntryOpen}
        onClose={() => setIsDualEntryOpen(false)}
        onSelectModeA={handleSelectModeA}
        onSelectModeB={handleSelectModeB}
        onOpenMatchmaker={() => {
          setIsDualEntryOpen(false);
          setIsMatchmakerOpen(true);
        }}
        currentMode={currentUser.entryMode}
      />

      {/* Power-Up 1: 30-Sec Department & Club Matchmaker Modal */}
      <MatchmakerModal
        isOpen={isMatchmakerOpen}
        onClose={() => setIsMatchmakerOpen(false)}
        onApplyRecommendation={handleAdoptDepartment}
      />

      {/* Real Interactive Active Mission Flow Modal */}
      {interactiveMissionModal && (
        <ActiveMissionModal
          mission={interactiveMissionModal}
          isOpen={!!interactiveMissionModal}
          onClose={() => setInteractiveMissionModal(null)}
          onMissionCompleted={handleMissionCompleted}
          onNavigateToJourney={() => setActiveTab('journey')}
          onOpenShareModal={handleOpenShareModal}
        />
      )}

      {/* Shareable Achievement Card Modal */}
      <ShareAchievementModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        user={currentUser}
        stats={stats}
        achievement={shareAchievementData || undefined}
      />

      {/* Judge Quick-Jump Evaluation Console Drawer (Section 10 Step 7) */}
      <JudgeQuickJumpDrawer
        isOpen={isJudgeDrawerOpen}
        onClose={() => setIsJudgeDrawerOpen(false)}
        user={currentUser}
        stats={stats}
        onNavigateTab={(tab) => {
          setActiveTab(tab as NavigationTab);
          setIsJudgeDrawerOpen(false);
        }}
        onRefreshData={() => {
          apiClient.getMe().then((res) => {
            if (res.user) setCurrentUser(res.user);
            if (res.stats) setStats(res.stats);
          }).catch(() => {});
        }}
      />

      {/* Native User Login & Registration Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        initialTab={authModalTab}
      />
    </>
  );
};

export default App;
