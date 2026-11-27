import React, { useState } from 'react';
import {
  Zap,
  X,
  Compass,
  Sparkles,
  RotateCcw,
  Unlock,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import { apiClient, DemoRole } from '@/services/api';
import { soundFx } from '@/lib/soundFx';
import { UserProfile, PlayerStats } from '@/types';

interface JudgeQuickJumpDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  stats: PlayerStats;
  onNavigateTab: (tabId: string) => void;
  onRefreshData?: () => void;
}

const ALL_LEVELS = [
  { order: 0, title: 'Level 0: Start Gate', desc: 'Dual-Entry Onboarding & Mode Selection', tab: 'home' },
  { order: 1, title: 'Level 1: Admissions & Orientation', desc: 'Documents, Portal & Campus Map', tab: 'journey' },
  { order: 2, title: 'Level 2: Central Library Hub', desc: 'Digital Archives, Wi-Fi & Books', tab: 'journey' },
  { order: 3, title: 'Level 3: Department Foundation', desc: 'Core Curriculum & Labs Gateway', tab: 'journey' },
  { order: 4, title: 'Level 4: Campus Life Hub', desc: '7 Free-Choice Autonomous Sub-Zones', tab: 'journey' },
  { order: 5, title: 'Level 5: Year 1–4 Skills', desc: 'Dual-Branch Technical & Non-Technical Skills', tab: 'skills' },
  { order: 6, title: 'Level 6: Career Crossroads', desc: '14 Career Tracks & Senior Boss Dilemmas', tab: 'skills' },
  { order: 7, title: 'Level 7: Campus Legend Finale', desc: 'Celebration & 4-Year Action Plan', tab: 'skills' },
];

const LEVEL_4_SUBZONES = [
  { id: 'sub_4_1_labs', title: 'Official Labs Cluster', icon: '🔬' },
  { id: 'sub_4_2_clubs', title: 'Clubs & CPC 4-Wings', icon: '⭐' },
  { id: 'sub_4_3_halls', title: 'YKSG / RASG Halls', icon: '🔑' },
  { id: 'sub_4_4_green_zone', title: 'Zoo & Bonomaya Green', icon: '🌿' },
  { id: 'sub_4_5_food_court', title: 'Food Court & Garden', icon: '🍱' },
  { id: 'sub_4_6_mosque', title: 'DIU Central Mosque', icon: '🕌' },
  { id: 'sub_4_7_sports', title: 'Sports & Arena Complex', icon: '🏆' },
];

const DEPARTMENTS = [
  { id: 'dept_swe', code: 'SWE', name: 'Software Engineering' },
  { id: 'dept_cse', code: 'CSE', name: 'Computer Science & Engineering' },
  { id: 'dept_bba', code: 'BBA', name: 'Business Administration' },
  { id: 'dept_eee', code: 'EEE', name: 'Electrical & Electronic Eng' },
  { id: 'dept_nfe', code: 'NFE', name: 'Nutrition & Food Eng' },
  { id: 'dept_law', code: 'LAW', name: 'Department of Law' },
  { id: 'dept_pharm', code: 'PHARM', name: 'Department of Pharmacy' },
];

export const JudgeQuickJumpDrawer: React.FC<JudgeQuickJumpDrawerProps> = ({
  isOpen,
  onClose,
  user,
  stats,
  onNavigateTab,
  onRefreshData,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'jumps' | 'superpowers'>('jumps');
  const [currentRole, setCurrentRole] = useState<DemoRole>(apiClient.getDemoRole());
  const [statusMsg, setStatusMsg] = useState<string | null>(null);
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  if (!isOpen) return null;

  const showStatus = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3500);
  };

  const handleSwitchMode = async (mode: 'applicant' | 'running_student') => {
    setLoadingAction('mode');
    try {
      await apiClient.executeJudgeQuickJump({
        action: 'switch_mode',
        entryMode: mode,
        departmentId: user.selectedDepartmentId || 'dept_swe',
      });
      soundFx.playCelebrate();
      showStatus(
        mode === 'applicant'
          ? '✓ Switched to Mode A: Applicant (Level 0 Gate Flow)'
          : '✓ Switched to Mode B: Running Student (Auto-Bypass to Level 3)'
      );
      if (onRefreshData) onRefreshData();
    } catch (e: any) {
      showStatus(`Mode switch error: ${e.message}`);
    } finally {
      setLoadingAction(null);
    }
  };

  const handleJumpLevel = async (levelOrder: number, targetTab: string) => {
    setLoadingAction(`level_${levelOrder}`);
    try {
      await apiClient.executeJudgeQuickJump({
        action: 'jump_level',
        targetLevelOrder: levelOrder,
      });
      soundFx.playCelebrate();
      showStatus(`✓ Quick-Jumped to Level ${levelOrder}!`);
      onNavigateTab(targetTab);
      if (onRefreshData) onRefreshData();
      onClose();
    } catch (e: any) {
      showStatus(`Jump error: ${e.message}`);
    } finally {
      setLoadingAction(null);
    }
  };

  const handleUnlockAll = async () => {
    setLoadingAction('unlock_all');
    try {
      await apiClient.executeJudgeQuickJump({ action: 'unlock_all' });
      soundFx.playCelebrate();
      showStatus('✓ All 8 Levels & Sub-Zones Unlocked for Free Roam!');
      if (onRefreshData) onRefreshData();
    } catch (e: any) {
      showStatus(`Unlock error: ${e.message}`);
    } finally {
      setLoadingAction(null);
    }
  };

  const handleGrantXp = async (amount: number = 500) => {
    setLoadingAction('grant_xp');
    try {
      await apiClient.executeJudgeQuickJump({ action: 'grant_xp', grantXpAmount: amount });
      soundFx.playCelebrate();
      showStatus(`✓ +${amount} XP Boost Granted! ID Card Upgraded.`);
      if (onRefreshData) onRefreshData();
    } catch (e: any) {
      showStatus(`XP error: ${e.message}`);
    } finally {
      setLoadingAction(null);
    }
  };

  const handleResetProgress = async () => {
    setLoadingAction('reset');
    try {
      await apiClient.executeJudgeQuickJump({ action: 'reset_progress' });
      soundFx.playNodeClick();
      showStatus('✓ Progress reset to fresh evaluation baseline.');
      if (onRefreshData) onRefreshData();
    } catch (e: any) {
      showStatus(`Reset error: ${e.message}`);
    } finally {
      setLoadingAction(null);
    }
  };

  const handleRoleChange = (role: DemoRole) => {
    apiClient.setDemoRole(role);
    setCurrentRole(role);
    soundFx.playNodeClick();
    showStatus(`✓ Demo Role switched to ${role.toUpperCase()}`);
    if (onRefreshData) onRefreshData();
  };

  const handleSelectDepartment = async (deptId: string) => {
    try {
      await apiClient.updateMe({ selectedDepartmentId: deptId });
      soundFx.playNodeClick();
      showStatus(`✓ Department switched to ${deptId.replace('dept_', '').toUpperCase()}`);
      if (onRefreshData) onRefreshData();
    } catch (e: any) {
      showStatus(`Dept error: ${e.message}`);
    }
  };

  return (
    <div className="fixed inset-0 z-[99999] flex justify-end bg-black/70 backdrop-blur-sm animate-fade-in">
      {/* Click outside to close */}
      <div className="flex-1" onClick={onClose} />

      {/* Drawer Surface */}
      <aside className="w-full max-w-md bg-[#0D1526] border-l border-[#1E3148] h-full flex flex-col shadow-2xl text-slate-100 overflow-hidden">
        {/* Header Bar */}
        <div className="p-4 bg-[#101B2D] border-b border-[#1E3148] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.3)]">
              <Zap className="w-4 h-4 fill-amber-400" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="text-sm font-extrabold text-slate-100 uppercase tracking-wide">
                  Judge Quick-Jump Console
                </h3>
                <span className="text-[9px] px-1.5 py-0.2 rounded font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  v3.0
                </span>
              </div>
              <p className="text-[10px] text-slate-400">
                1-Click Jump, Mode Switcher & Live Evaluation Superpowers
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-[#17253B] hover:bg-[#20324D] border border-slate-700 flex items-center justify-center text-slate-400 hover:text-slate-100 transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status Toast Banner */}
        {statusMsg && (
          <div className="px-4 py-2 bg-emerald-950/80 border-b border-emerald-500/50 text-emerald-300 text-xs font-bold flex items-center space-x-2 animate-fade-in">
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            <span>{statusMsg}</span>
          </div>
        )}

        {/* Current State Summary Pill */}
        <div className="px-4 py-2.5 bg-[#0B1324] border-b border-[#1A2A40] flex items-center justify-between text-xs font-mono">
          <div className="flex items-center space-x-2 text-[11px]">
            <span className="text-slate-400">Mode:</span>
            <span className="font-bold text-[#53B8FF] uppercase">
              {user.entryMode === 'running_student' ? 'Running Student' : 'Applicant'}
            </span>
          </div>
          <div className="flex items-center space-x-2 text-[11px]">
            <span className="text-slate-400">XP:</span>
            <span className="font-bold text-[#A3F36B]">{stats.totalXp}</span>
            <span className="text-slate-400">Lvl:</span>
            <span className="font-bold text-amber-300">{stats.level}</span>
          </div>
        </div>

        {/* Sub-Tab Navigation */}
        <div className="flex border-b border-[#1E3148] bg-[#0E1A2C]">
          <button
            onClick={() => setActiveSubTab('jumps')}
            className={`flex-1 py-2.5 text-xs font-bold border-b-2 transition flex items-center justify-center space-x-1.5 ${
              activeSubTab === 'jumps'
                ? 'border-[#53B8FF] text-[#53B8FF] bg-[#53B8FF]/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            <span>1-Click Level Jumps</span>
          </button>
          <button
            onClick={() => setActiveSubTab('superpowers')}
            className={`flex-1 py-2.5 text-xs font-bold border-b-2 transition flex items-center justify-center space-x-1.5 ${
              activeSubTab === 'superpowers'
                ? 'border-amber-400 text-amber-300 bg-amber-400/10'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Judge Superpowers</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          {activeSubTab === 'jumps' ? (
            <>
              {/* Dual-Entry Mode Fast Toggles */}
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                  Dual-Entry Mode Switcher
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => handleSwitchMode('applicant')}
                    disabled={loadingAction === 'mode'}
                    className={`p-2.5 rounded-game-md border text-left transition flex flex-col justify-between ${
                      user.entryMode === 'applicant'
                        ? 'bg-[#53B8FF]/20 border-[#53B8FF] text-[#53B8FF] shadow-[0_0_10px_rgba(83,184,255,0.2)]'
                        : 'bg-[#142336] border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center justify-between">
                      <span>Mode A: Freshers</span>
                      {user.entryMode === 'applicant' && <span className="text-[10px]">ACTIVE</span>}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">Levels 0–7 Full Onboarding Flow</span>
                  </button>

                  <button
                    onClick={() => handleSwitchMode('running_student')}
                    disabled={loadingAction === 'mode'}
                    className={`p-2.5 rounded-game-md border text-left transition flex flex-col justify-between ${
                      user.entryMode === 'running_student'
                        ? 'bg-amber-400/20 border-amber-400 text-amber-300 shadow-[0_0_10px_rgba(245,158,11,0.2)]'
                        : 'bg-[#142336] border-slate-700/80 text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <div className="text-xs font-bold flex items-center justify-between">
                      <span>Mode B: Running</span>
                      {user.entryMode === 'running_student' && <span className="text-[10px]">ACTIVE</span>}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">Bypass L0–L2 & Jump to L3</span>
                  </button>
                </div>
              </div>

              {/* Levels 0 to 7 Direct Jump List */}
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                  Jump to Any Archipelago Island
                </span>
                <div className="space-y-1.5">
                  {ALL_LEVELS.map((lvl) => (
                    <button
                      key={lvl.order}
                      onClick={() => handleJumpLevel(lvl.order, lvl.tab)}
                      disabled={loadingAction === `level_${lvl.order}`}
                      className="w-full p-2.5 rounded-game-md bg-[#132238] hover:bg-[#1C3252] border border-slate-700/70 hover:border-[#53B8FF]/60 text-left transition flex items-center justify-between group"
                    >
                      <div>
                        <div className="text-xs font-bold text-slate-100 group-hover:text-[#53B8FF] flex items-center gap-1.5">
                          <span>{lvl.title}</span>
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#0A1220] text-slate-400 border border-slate-700">
                            {lvl.tab.toUpperCase()}
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-0.5">{lvl.desc}</p>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-[#53B8FF] transition" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Level 4 Sub-Zones Direct Jump */}
              <div className="space-y-2 pt-1">
                <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                  Level 4 Campus Life Hub Satellites
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {LEVEL_4_SUBZONES.map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        onNavigateTab('journey');
                        onClose();
                      }}
                      className="p-2 rounded-game-md bg-[#111F33] hover:bg-[#1A2E4C] border border-slate-700/70 hover:border-[#A3F36B]/60 text-left transition flex items-center gap-2"
                    >
                      <span className="text-base">{sub.icon}</span>
                      <span className="text-[11px] font-bold text-slate-200 truncate">{sub.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Judge Superpowers (Instant Controls) */}
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase text-amber-300 tracking-wider">
                  Instant Evaluation Powers
                </span>
                <div className="space-y-2">
                  <button
                    onClick={handleUnlockAll}
                    disabled={loadingAction === 'unlock_all'}
                    className="w-full p-3 rounded-game-md bg-emerald-950/40 hover:bg-emerald-950/70 border border-emerald-500/50 text-emerald-200 text-left transition flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Unlock className="w-4 h-4 text-emerald-400" />
                      <div>
                        <div className="text-xs font-bold">Unlock All 8 Levels & Sub-Zones</div>
                        <p className="text-[10px] text-slate-400">Explore every island without completing prerequisite challenges</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={() => handleGrantXp(500)}
                    disabled={loadingAction === 'grant_xp'}
                    className="w-full p-3 rounded-game-md bg-amber-950/40 hover:bg-amber-950/70 border border-amber-500/50 text-amber-200 text-left transition flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <div>
                        <div className="text-xs font-bold">Grant +500 XP Boost</div>
                        <p className="text-[10px] text-slate-400">Trigger immediate rank elevation & Virtual ID stage upgrade</p>
                      </div>
                    </div>
                  </button>

                  <button
                    onClick={handleResetProgress}
                    disabled={loadingAction === 'reset'}
                    className="w-full p-3 rounded-game-md bg-red-950/40 hover:bg-red-950/70 border border-red-500/50 text-red-200 text-left transition flex items-center justify-between"
                  >
                    <div className="flex items-center space-x-2.5">
                      <RotateCcw className="w-4 h-4 text-red-400" />
                      <div>
                        <div className="text-xs font-bold">Reset Demo Baseline</div>
                        <p className="text-[10px] text-slate-400">Return to initial fresh student onboarding state</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Department Quick Switcher */}
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                  Department Demonstration Switcher
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {DEPARTMENTS.map((dept) => (
                    <button
                      key={dept.id}
                      onClick={() => handleSelectDepartment(dept.id)}
                      className={`p-2 rounded-game-md border text-left text-[11px] font-bold transition flex items-center justify-between ${
                        user.selectedDepartmentId === dept.id
                          ? 'bg-[#53B8FF]/20 border-[#53B8FF] text-[#53B8FF]'
                          : 'bg-[#132238] border-slate-700/70 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      <span>{dept.code}</span>
                      <span className="text-[9px] font-normal text-slate-400 truncate max-w-[90px]">{dept.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* RBAC Role Switcher */}
              <div className="space-y-2">
                <span className="text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
                  RBAC Role Impersonation
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    onClick={() => handleRoleChange('student')}
                    className={`p-2 rounded-game-md border text-xs font-bold transition ${
                      currentRole === 'student'
                        ? 'bg-red-900/40 border-red-500 text-red-300'
                        : 'bg-[#132238] border-slate-700 text-slate-400'
                    }`}
                  >
                    👨‍🎓 Student
                  </button>
                  <button
                    onClick={() => handleRoleChange('judge')}
                    className={`p-2 rounded-game-md border text-xs font-bold transition ${
                      currentRole === 'judge'
                        ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                        : 'bg-[#132238] border-slate-700 text-slate-400'
                    }`}
                  >
                    ⚖️ Hackathon Judge
                  </button>
                  <button
                    onClick={() => handleRoleChange('campus_admin')}
                    className={`p-2 rounded-game-md border text-xs font-bold transition ${
                      currentRole === 'campus_admin' || currentRole === 'admin'
                        ? 'bg-[#53B8FF]/20 border-[#53B8FF] text-[#53B8FF]'
                        : 'bg-[#132238] border-slate-700 text-slate-400'
                    }`}
                  >
                    🛡️ Campus Admin
                  </button>
                  <button
                    onClick={() => handleRoleChange('super_admin')}
                    className={`p-2 rounded-game-md border text-xs font-bold transition ${
                      currentRole === 'super_admin'
                        ? 'bg-[#A3F36B]/20 border-[#A3F36B] text-[#A3F36B]'
                        : 'bg-[#132238] border-slate-700 text-slate-400'
                    }`}
                  >
                    👑 Super Admin
                  </button>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#0A1220] border-t border-[#1E3148] text-center text-[10px] text-slate-500 font-mono">
          DIU QUEST v3.0 • Section 10 Step 7 Handoff Certified
        </div>
      </aside>
    </div>
  );
};
