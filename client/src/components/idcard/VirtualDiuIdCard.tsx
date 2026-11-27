import React, { useRef, useState } from 'react';
import {
  ShieldCheck,
  Sparkles,
  Download,
  Building2,
  Layers
} from 'lucide-react';
import { UserProfile, PlayerStats, VirtualIdStage } from '@/types';
import { formatXP, calculateLevelFromXP } from '@/lib/utils';

export interface VirtualDiuIdCardProps {
  user: UserProfile;
  stats: PlayerStats;
  selectedDepartmentId?: string;
  stage?: VirtualIdStage;
  stickers?: string[];
  onOpenDualEntryGate?: () => void;
  onOpenEntryMode?: () => void;
  onOpenMatchmaker?: () => void;
}

export interface StickerSlot {
  id: string;
  nameEn: string;
  nameBn: string;
  icon: string;
  description: string;
  requiredNodeId: string;
}

export const OFFICIAL_STICKER_SLOTS: StickerSlot[] = [
  { id: 'stk_start_compass', nameEn: 'Start Compass', nameBn: 'প্রবেশ কম্পাস', icon: '🧭', description: 'Selected Mode A/B at Level 0 Start Gate', requiredNodeId: 'lvl_00_start_gate' },
  { id: 'stk_admission_seal', nameEn: 'Admission Seal', nameBn: 'ভর্তি সিলমোহর', icon: '📜', description: 'Cleared Level 1 Admission Gate', requiredNodeId: 'lvl_01_admission' },
  { id: 'stk_smart_pay', nameEn: 'Smart Pay Shield', nameBn: 'পেমেন্ট শিল্ড', icon: '💳', description: 'Cleared Level 2 Payment & Portal', requiredNodeId: 'lvl_02_payment_reg' },
  { id: 'stk_dept_insignia', nameEn: 'Department Crest', nameBn: 'বিভাগীয় প্রতীক', icon: '🏛️', description: 'Reached Level 3 Department Hub', requiredNodeId: 'lvl_03_department_hub' },
  { id: 'stk_cpc_wing', nameEn: 'CPC 4-Wings Star', nameBn: 'সিপিসি স্টার', icon: '⭐', description: 'Explored DIU CPC & Technical Clubs', requiredNodeId: 'lvl_04_open_campus' },
  { id: 'stk_hall_key', nameEn: 'YKSG / RASG Hall Key', nameBn: 'হল চাবি', icon: '🔑', description: 'Visited Scholars\' Garden Halls', requiredNodeId: 'sub_4_1_halls' },
  { id: 'stk_bonomaya_leaf', nameEn: 'Bonomaya Green Leaf', nameBn: 'বনমায়া পাতা', icon: '🌿', description: 'Visited DIU Zoo & Green Zone', requiredNodeId: 'sub_4_2_green_zone' },
  { id: 'stk_food_fork', nameEn: 'Food Court Emblem', nameBn: 'ফুড কোর্ট প্রতীক', icon: '🍱', description: 'Visited Food Court & Green Garden', requiredNodeId: 'sub_4_3_food_court' },
  { id: 'stk_mosque_crescent', nameEn: 'Central Mosque', nameBn: 'কেন্দ্রীয় মসজিদ', icon: '🕌', description: 'Visited DIU Central Mosque', requiredNodeId: 'sub_4_4_central_mosque' },
  { id: 'stk_sports_trophy', nameEn: 'Sports Arena Cup', nameBn: 'স্পোর্টস কাপ', icon: '🏆', description: 'Explored DIU Sports Complex', requiredNodeId: 'sub_4_5_sports' },
];

const DEPARTMENT_THEMES: Record<string, { bgGradient: string; borderColor: string; accentColor: string; emblemText: string }> = {
  dept_swe: {
    bgGradient: 'from-emerald-950/70 via-[#101B2D] to-teal-950/60',
    borderColor: '#10B981',
    accentColor: '#A3F36B',
    emblemText: 'SWE • SOFTWARE ENGINEERING',
  },
  dept_cse: {
    bgGradient: 'from-blue-950/70 via-[#101B2D] to-indigo-950/60',
    borderColor: '#3B82F6',
    accentColor: '#53B8FF',
    emblemText: 'CSE • COMPUTER SCIENCE & ENG',
  },
  dept_bba: {
    bgGradient: 'from-amber-950/70 via-[#101B2D] to-orange-950/60',
    borderColor: '#F59E0B',
    accentColor: '#FCD34D',
    emblemText: 'BBA • BUSINESS ADMINISTRATION',
  },
  dept_eee: {
    bgGradient: 'from-cyan-950/70 via-[#101B2D] to-blue-950/60',
    borderColor: '#06B6D4',
    accentColor: '#38BDF8',
    emblemText: 'EEE • ELECTRICAL & ELECTRONIC',
  },
  dept_nfe: {
    bgGradient: 'from-lime-950/70 via-[#101B2D] to-emerald-950/60',
    borderColor: '#84CC16',
    accentColor: '#A3F36B',
    emblemText: 'NFE • NUTRITION & FOOD ENG',
  },
  dept_law: {
    bgGradient: 'from-rose-950/70 via-[#101B2D] to-red-950/60',
    borderColor: '#EF4444',
    accentColor: '#F87171',
    emblemText: 'LAW • FACULTY OF LAW (LL.B.)',
  },
  dept_pharm: {
    bgGradient: 'from-teal-950/70 via-[#101B2D] to-pink-950/60',
    borderColor: '#14B8A6',
    accentColor: '#F472B6',
    emblemText: 'PHARM • DEPARTMENT OF PHARMACY',
  },
};

const STAGE_CONFIGS: Record<VirtualIdStage, { title: string; subtitle: string; frameStyle: string; badgeBg: string }> = {
  applicant_rookie: {
    title: 'Applicant Pass',
    subtitle: 'Prospective Explorer',
    frameStyle: 'border-amber-600/60 shadow-amber-900/20',
    badgeBg: 'bg-amber-950/60 text-amber-300 border-amber-600/50',
  },
  applicant_pass: {
    title: 'Applicant Pass',
    subtitle: 'Prospective Explorer',
    frameStyle: 'border-amber-600/60 shadow-amber-900/20',
    badgeBg: 'bg-amber-950/60 text-amber-300 border-amber-600/50',
  },
  smart_cadet: {
    title: 'Admitted Smart Cadet',
    subtitle: 'Verified Admission Pass',
    frameStyle: 'border-blue-500/70 shadow-blue-900/30 ring-1 ring-blue-500/40',
    badgeBg: 'bg-blue-950/60 text-blue-300 border-blue-500/50',
  },
  admitted: {
    title: 'Admitted Smart Cadet',
    subtitle: 'Verified Admission Pass',
    frameStyle: 'border-blue-500/70 shadow-blue-900/30 ring-1 ring-blue-500/40',
    badgeBg: 'bg-blue-950/60 text-blue-300 border-blue-500/50',
  },
  active_student: {
    title: 'Active Student ID',
    subtitle: 'Department Voyager',
    frameStyle: 'border-questLime/80 shadow-lime-glow-sm ring-1 ring-questLime/60',
    badgeBg: 'bg-questLime/20 text-questLime border-questLime/50',
  },
  dept_voyager: {
    title: 'Active Student ID',
    subtitle: 'Department Voyager',
    frameStyle: 'border-questLime/80 shadow-lime-glow-sm ring-1 ring-questLime/60',
    badgeBg: 'bg-questLime/20 text-questLime border-questLime/50',
  },
  department_specialist: {
    title: 'Department Specialist',
    subtitle: 'Senior Field Researcher',
    frameStyle: 'border-cyan-400 shadow-cyan-900/40 ring-1 ring-cyan-400/60',
    badgeBg: 'bg-cyan-950/70 text-cyan-300 border-cyan-400',
  },
  campus_legend: {
    title: 'Master Campus Legend',
    subtitle: 'Honors Hall of Fame',
    frameStyle: 'border-purple-400 shadow-purple-900/50 ring-2 ring-purple-400/80 bg-gradient-to-r from-purple-950/80 via-midnight to-indigo-950/80',
    badgeBg: 'bg-purple-950/80 text-purple-200 border-purple-400',
  },
};

export const VirtualDiuIdCard: React.FC<VirtualDiuIdCardProps> = ({
  user,
  stats,
  selectedDepartmentId,
  stage: stageProp,
  stickers: stickersProp,
  onOpenDualEntryGate,
  onOpenEntryMode,
  onOpenMatchmaker,
}) => {
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const levelInfo = calculateLevelFromXP(stats.totalXp);
  const currentStage: VirtualIdStage = stageProp || user.virtualIdStage || stats.virtualIdStage || 'dept_voyager';
  const stage = STAGE_CONFIGS[currentStage] || STAGE_CONFIGS.dept_voyager;
  const deptKey = selectedDepartmentId || user.selectedDepartmentId || 'dept_swe';
  const deptTheme = DEPARTMENT_THEMES[deptKey] || DEPARTMENT_THEMES.dept_swe;

  const earnedStickerIds = new Set(stickersProp || user.stickers || ['stk_start_compass']);
  const handleOpenGate = onOpenEntryMode || onOpenDualEntryGate;

  // High-Resolution PNG Export using HTML5 Canvas
  const handleExportPNG = async () => {
    setIsExporting(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 600;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Failed to get canvas context');

      // 1. Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 1000, 600);
      gradient.addColorStop(0, '#101B2D');
      gradient.addColorStop(0.5, '#1E3148');
      gradient.addColorStop(1, '#0B132B');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 1000, 600);

      // 2. Outer Card Border
      ctx.strokeStyle = deptTheme.borderColor;
      ctx.lineWidth = 6;
      ctx.strokeRect(30, 30, 940, 540);

      // 3. Header Banner
      ctx.fillStyle = '#101B2D';
      ctx.fillRect(35, 35, 930, 100);

      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 28px sans-serif';
      ctx.fillText('DAFFODIL INTERNATIONAL UNIVERSITY', 60, 80);

      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 15px sans-serif';
      ctx.fillText('DAFFODIL SMART CITY, BIRULIA, DHAKA • DIU QUEST v3.0 VIRTUAL ID', 60, 110);

      // Stage Pill
      ctx.fillStyle = deptTheme.borderColor;
      ctx.font = 'bold 14px monospace';
      ctx.fillText(`STAGE: ${stage.title.toUpperCase()}`, 700, 80);

      // 4. Student Portrait
      ctx.fillStyle = '#0B132B';
      ctx.fillRect(60, 160, 180, 220);
      ctx.strokeStyle = '#53B8FF';
      ctx.lineWidth = 3;
      ctx.strokeRect(60, 160, 180, 220);

      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 64px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(user.avatarId || 'EX', 150, 290);
      ctx.textAlign = 'left';

      // 5. Student Details
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 32px sans-serif';
      ctx.fillText(user.username, 270, 200);

      ctx.fillStyle = '#53B8FF';
      ctx.font = 'bold 18px monospace';
      ctx.fillText(`ID: ${user.authUid.slice(0, 12).toUpperCase()} • Year ${user.currentYear || 1}`, 270, 235);

      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText(deptTheme.emblemText, 270, 275);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '16px sans-serif';
      ctx.fillText(`Standing: ${stats.rankTitle} • Level ${levelInfo.level} (${formatXP(stats.totalXp)} Total XP)`, 270, 315);

      // Verified Badge Text
      if (user.isDiuVerified) {
        ctx.fillStyle = '#A3F36B';
        ctx.font = 'bold 16px sans-serif';
        ctx.fillText('✓ VERIFIED DIU STUDENT (@diu.edu.bd)', 270, 355);
      }

      // 6. Stickers Footer Row
      ctx.fillStyle = '#0B132B';
      ctx.fillRect(40, 420, 920, 130);
      ctx.strokeStyle = '#2D4563';
      ctx.lineWidth = 1;
      ctx.strokeRect(40, 420, 920, 130);

      ctx.fillStyle = '#94A3B8';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText('COLLECTED CAMPUS ADVENTURE STICKERS:', 60, 445);

      OFFICIAL_STICKER_SLOTS.slice(0, 8).forEach((stk, idx) => {
        const isEarned = earnedStickerIds.has(stk.id);
        const x = 70 + idx * 110;
        const y = 470;

        ctx.fillStyle = isEarned ? '#1E3148' : '#101B2D';
        ctx.fillRect(x, y, 90, 65);
        ctx.strokeStyle = isEarned ? '#A3F36B' : '#334155';
        ctx.strokeRect(x, y, 90, 65);

        ctx.font = '24px sans-serif';
        ctx.fillText(stk.icon, x + 30, y + 42);
      });

      // Export Trigger
      const dataUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = dataUrl;
      a.download = `DIU_QUEST_ID_${user.username.replace(/\s+/g, '_')}.png`;
      a.click();
    } catch (err: any) {
      alert(`Export failed: ${err?.message || 'Unknown error'}`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Top Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-extrabold text-slate-100 font-manrope">
              Virtual DIU Student ID Card
            </h2>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-questLime/15 text-questLime border border-questLime/30 font-bold uppercase">
              Evolving RPG Card
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Your official digital student identity evolving through 5 stages across Levels 0 to 7
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {handleOpenGate && (
            <button
              onClick={handleOpenGate}
              className="px-3 py-1.5 rounded-game bg-slateSurface hover:bg-slateSurface-light border border-slateSurface-border text-xs font-bold text-slate-300 transition-colors"
            >
              Change Entry Mode
            </button>
          )}

          {onOpenMatchmaker && (
            <button
              onClick={onOpenMatchmaker}
              className="px-3 py-1.5 rounded-game bg-midnight hover:bg-slateSurface-light border border-discoveryBlue/40 text-xs font-bold text-discoveryBlue transition-colors flex items-center space-x-1"
            >
              <Sparkles className="w-3 h-3 text-discoveryBlue" />
              <span>Matchmaker</span>
            </button>
          )}

          <button
            disabled={isExporting}
            onClick={handleExportPNG}
            className="px-4 py-1.5 rounded-game bg-discoveryBlue hover:bg-discoveryBlue/80 text-midnight-900 font-extrabold text-xs shadow-blue-glow-sm flex items-center space-x-1.5 transition-transform active:scale-95 disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'Generating PNG...' : 'Export Share Card'}</span>
          </button>
        </div>
      </div>

      {/* Main Collectible ID Card Component */}
      <div
        ref={cardRef}
        className={`relative rounded-game-2xl p-6 sm:p-8 bg-gradient-to-br ${deptTheme.bgGradient} border-2 ${stage.frameStyle} shadow-2xl transition-all duration-300 overflow-hidden select-none`}
      >
        {/* Holographic Watermark Background */}
        <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-discoveryBlue/5 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-64 h-64 rounded-full bg-questLime/5 blur-3xl pointer-events-none" />

        {/* Card Header Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slateSurface-border/60 gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-game bg-midnight border border-questLime/40 flex items-center justify-center font-bold text-questLime shadow-lime-glow-sm">
              <Sparkles className="w-5 h-5 fill-questLime/20" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base tracking-wider text-slate-100 font-manrope uppercase">
                Daffodil International University
              </h3>
              <p className="text-[11px] text-slate-400 font-medium">
                Daffodil Smart City, Birulia, Dhaka &bull; DIU QUEST
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className={`text-[10px] font-mono font-extrabold px-2.5 py-1 rounded-full border uppercase ${stage.badgeBg}`}>
              {stage.title}
            </span>
          </div>
        </div>

        {/* Card Middle: Identity & Department Skin */}
        <div className="py-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Avatar & Student Name */}
          <div className="flex items-center space-x-4">
            <div className="relative flex-shrink-0">
              <div
                className="w-20 h-20 rounded-game-xl bg-midnight border-2 flex items-center justify-center text-2xl font-extrabold shadow-2xl"
                style={{ borderColor: deptTheme.borderColor, color: deptTheme.accentColor }}
              >
                {user.avatarId || 'EX'}
              </div>
              {user.isDiuVerified && (
                <span
                  title="Verified Student Account"
                  className="absolute -bottom-1.5 -right-1.5 bg-questLime text-midnight-900 rounded-full p-1 border-2 border-midnight shadow"
                >
                  <ShieldCheck className="w-4 h-4" />
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <span className="text-xl sm:text-2xl font-black text-slate-100 font-manrope">
                  {user.username}
                </span>
                {user.isDiuVerified && (
                  <span className="text-[10px] font-bold bg-questLime/15 text-questLime px-2 py-0.5 rounded-full border border-questLime/30">
                    Verified
                  </span>
                )}
              </div>

              <p className="text-xs font-mono text-slate-400">
                UID: <span className="text-slate-200">{user.authUid.slice(0, 16)}</span>
              </p>

              <div className="flex items-center space-x-2 text-xs font-bold pt-0.5" style={{ color: deptTheme.accentColor }}>
                <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
                <span>{deptTheme.emblemText}</span>
              </div>
            </div>
          </div>

          {/* Academic Standing & Level Mini-HUD */}
          <div className="p-3.5 rounded-game-lg bg-midnight/80 border border-slateSurface-border space-y-2 w-full md:w-auto min-w-[220px]">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">Academic Year</span>
              <span className="font-bold text-slate-200 font-manrope">
                Year {user.currentYear || 1} • {user.currentYear === 1 ? 'Freshman' : user.currentYear === 2 ? 'Sophomore' : user.currentYear === 3 ? 'Junior' : 'Senior'}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium">RPG Standing</span>
              <span className="font-extrabold text-questLime">
                Level {levelInfo.level} ({stats.rankTitle})
              </span>
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-slateSurface-border/60">
              <span className="text-slate-400 font-medium">Total Career XP</span>
              <span className="font-mono font-bold text-slate-100">{formatXP(stats.totalXp)} XP</span>
            </div>
          </div>
        </div>

        {/* Card Bottom: Interactive Collectible Stickers Slot Grid */}
        <div className="pt-4 border-t border-slateSurface-border/60 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-discoveryBlue" />
              <span className="text-xs font-bold text-slate-200 font-manrope uppercase tracking-wider">
                Official Campus Adventure Stickers ({earnedStickerIds.size}/{OFFICIAL_STICKER_SLOTS.length})
              </span>
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              Cleared Zones Automatically Stamp
            </span>
          </div>

          {/* 10-Slot Sticker Shelf */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            {OFFICIAL_STICKER_SLOTS.map((stk) => {
              const isEarned = earnedStickerIds.has(stk.id);
              return (
                <div
                  key={stk.id}
                  title={`${stk.nameEn} — ${stk.description}`}
                  className={`p-2.5 rounded-game border transition-all text-center flex flex-col items-center justify-center space-y-1 ${
                    isEarned
                      ? 'bg-midnight/90 border-questLime/50 text-slate-100 shadow-lime-glow-sm'
                      : 'bg-midnight/40 border-slateSurface-border/60 text-slate-500 opacity-60'
                  }`}
                >
                  <span className="text-2xl filter drop-shadow">{isEarned ? stk.icon : '🔒'}</span>
                  <span className="text-[10px] font-bold leading-tight truncate max-w-full">
                    {stk.nameEn}
                  </span>
                  <span className="text-[9px] text-slate-400 font-mono">
                    {isEarned ? 'UNLOCKED' : 'LOCKED'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
