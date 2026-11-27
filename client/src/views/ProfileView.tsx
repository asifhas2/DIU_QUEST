import React, { useState } from 'react';
import {
  ShieldCheck,
  Compass,
  Award,
  Settings,
  Trash2,
  Share2,
  CheckCircle2
} from 'lucide-react';
import { UserProfile, PlayerStats, LocationItem } from '@/types';
import { formatXP, calculateLevelFromXP } from '@/lib/utils';
import { ProgressBar } from '@/components/common/ProgressBar';
import { apiClient } from '@/services/api';
import { VirtualDiuIdCard } from '@/components/idcard/VirtualDiuIdCard';

interface ProfileViewProps {
  user: UserProfile;
  stats: PlayerStats;
  discoveredPlaces: LocationItem[];
  onOpenShareModal?: () => void;
  onOpenDualEntryGate?: () => void;
  onOpenMatchmaker?: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  stats,
  discoveredPlaces,
  onOpenShareModal,
  onOpenDualEntryGate,
  onOpenMatchmaker,
}) => {
  const [reducedMotion, setReducedMotion] = useState(user.reducedMotion);
  const [aliasOnLeaderboard, setAliasOnLeaderboard] = useState(user.privacySettings.useAliasOnLeaderboard);
  const [deleting, setDeleting] = useState(false);
  const [deleteNotice, setDeleteNotice] = useState<string | null>(null);
  const levelInfo = calculateLevelFromXP(stats.totalXp);

  const handleDeleteAccount = async () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete your DIU QUEST account? All personal data (name, email, department, batch) will be permanently anonymized and session revoked in accordance with FR-002.'
    );
    if (!confirmed) return;

    try {
      setDeleting(true);
      const res = await apiClient.deleteMe();
      setDeleteNotice(res.message || 'Account and personal data deleted successfully. Session revoked.');
      setTimeout(() => {
        window.location.reload();
      }, 2500);
    } catch (err: any) {
      alert(err.message || 'Failed to delete account. Please try again.');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Player Identity Card */}
      <div className="p-6 rounded-game-xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <div className="w-16 h-16 rounded-full bg-midnight border-2 border-questLime flex items-center justify-center font-extrabold text-xl text-questLime shadow-lime-glow-sm">
                {user.avatarId}
              </div>
              {user.isDiuVerified && (
                <span
                  title="Verified DIU Student"
                  className="absolute -bottom-1 -right-1 bg-questLime text-midnight-900 rounded-full p-1 border-2 border-midnight shadow"
                >
                  <ShieldCheck className="w-4 h-4" />
                </span>
              )}
            </div>

            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-extrabold text-slate-100 font-manrope">{user.username}</h2>
                {user.isDiuVerified && (
                  <span className="text-[10px] font-bold bg-questLime/15 text-questLime px-2 py-0.5 rounded-full border border-questLime/30">
                    Verified DIU Student
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                {user.department} &bull; {user.batch}
              </p>
              <span className="text-[11px] text-questLime font-semibold">
                {stats.rankTitle} &bull; Level {levelInfo.level}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-start sm:self-auto">
            <button
              onClick={onOpenShareModal}
              className="px-3 py-1.5 rounded-game bg-midnight border border-slateSurface-border text-xs font-bold text-slate-300 hover:text-slate-100 flex items-center space-x-1.5 transition-colors"
            >
              <Share2 className="w-3.5 h-3.5 text-discoveryBlue" />
              <span>Share Card</span>
            </button>
          </div>
        </div>

        {/* Level & XP Progress bar */}
        <div className="pt-2">
          <ProgressBar
            value={levelInfo.progressPct}
            color="lime"
            size="md"
            label={`${formatXP(stats.totalXp)} Total XP`}
            sublabel={`Next Rank: ${levelInfo.nextLevelXp} XP to go`}
            showPercentage
          />
        </div>
      </div>

      {/* Evolving Virtual DIU Student ID Card (Power-Up 2) */}
      <VirtualDiuIdCard
        user={user}
        stats={stats}
        selectedDepartmentId={user.selectedDepartmentId || 'dept_swe'}
        stage={user.virtualIdStage || 'applicant_rookie'}
        stickers={user.stickers || []}
        onOpenEntryMode={onOpenDualEntryGate}
        onOpenMatchmaker={onOpenMatchmaker}
      />

      {/* Discovery Passport Grid */}
      <div className="p-6 rounded-game-xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
        <div className="flex items-center justify-between border-b border-slateSurface-border pb-3">
          <div className="flex items-center space-x-2.5">
            <Compass className="w-5 h-5 text-discoveryBlue" />
            <div>
              <h3 className="text-base font-extrabold text-slate-100 font-manrope">
                DIU Discovery Passport
              </h3>
              <p className="text-xs text-slate-400">
                Official physical places discovered & stamped across Daffodil Smart City
              </p>
            </div>
          </div>

          <span className="text-xs font-mono font-extrabold text-questLime bg-questLime/15 px-2.5 py-1 rounded-full border border-questLime/30">
            {stats.discoveredCount} Stamped
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {discoveredPlaces.map((place) => (
            <div
              key={place.id}
              className={`p-3.5 rounded-game border flex flex-col justify-between transition-all ${
                place.isDiscovered
                  ? 'bg-midnight/70 border-questLime/40'
                  : 'bg-midnight/30 border-slateSurface-border opacity-60'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-bold uppercase mb-1">
                  <span className="text-discoveryBlue">{place.zone}</span>
                  {place.isDiscovered ? (
                    <span className="text-questLime flex items-center space-x-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Stamped</span>
                    </span>
                  ) : (
                    <span className="text-slate-500">Undiscovered</span>
                  )}
                </div>
                <h4 className="text-xs font-bold text-slate-200">{place.name}</h4>
                <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                  {place.passportTrivia}
                </p>
              </div>

              {place.isDiscovered && (
                <div className="mt-3 pt-2 border-t border-slateSurface-border/40 text-[10px] text-slate-500 font-mono">
                  Verified: Nov 26, 2026
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Badges Collection Showcase */}
      <div className="p-6 rounded-game-xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
        <div className="flex items-center justify-between border-b border-slateSurface-border pb-3">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-warningAmber" />
            <h3 className="text-base font-extrabold text-slate-100 font-manrope">
              Unlocked Badges
            </h3>
          </div>
          <span className="text-xs text-slate-400">1 Unlocked &bull; 4 Locked</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3.5 rounded-game bg-midnight/80 border border-questLime/40 flex flex-col items-center text-center space-y-1.5 shadow-lime-glow-sm">
            <div className="w-10 h-10 rounded-full bg-questLime/20 text-questLime flex items-center justify-center font-bold text-lg">
              👣
            </div>
            <h4 className="text-xs font-bold text-slate-100">First Footsteps</h4>
            <span className="text-[10px] text-slate-400">Orientation complete</span>
          </div>

          <div className="p-3.5 rounded-game bg-midnight/40 border border-slateSurface-border flex flex-col items-center text-center space-y-1.5 opacity-50">
            <div className="w-10 h-10 rounded-full bg-slateSurface text-slate-500 flex items-center justify-center font-bold text-lg">
              📚
            </div>
            <h4 className="text-xs font-bold text-slate-400">Scholar Seeker</h4>
            <span className="text-[10px] text-slate-500">Library quest</span>
          </div>

          <div className="p-3.5 rounded-game bg-midnight/40 border border-slateSurface-border flex flex-col items-center text-center space-y-1.5 opacity-50">
            <div className="w-10 h-10 rounded-full bg-slateSurface text-slate-500 flex items-center justify-center font-bold text-lg">
              🚌
            </div>
            <h4 className="text-xs font-bold text-slate-400">Transport Scout</h4>
            <span className="text-[10px] text-slate-500">Bus stand check</span>
          </div>

          <div className="p-3.5 rounded-game bg-midnight/40 border border-slateSurface-border flex flex-col items-center text-center space-y-1.5 opacity-50">
            <div className="w-10 h-10 rounded-full bg-slateSurface text-slate-500 flex items-center justify-center font-bold text-lg">
              🎓
            </div>
            <h4 className="text-xs font-bold text-slate-400">Freshers' Graduate</h4>
            <span className="text-[10px] text-slate-500">Chapter 1 climax</span>
          </div>
        </div>
      </div>

      {/* Accessibility & Privacy Preferences (FR-002) */}
      <div className="p-6 rounded-game-xl bg-slateSurface border border-slateSurface-border shadow-surface-elevated space-y-4">
        <div className="flex items-center space-x-2 border-b border-slateSurface-border pb-3">
          <Settings className="w-5 h-5 text-slate-400" />
          <h3 className="text-base font-extrabold text-slate-100 font-manrope">
            Accessibility & Privacy Preferences
          </h3>
        </div>

        <div className="space-y-4 text-xs">
          {/* Reduced Motion Toggle */}
          <div className="flex items-center justify-between">
            <div>
              <strong className="text-slate-200 block text-sm">Reduced-Motion / Low-Power Mode</strong>
              <span className="text-slate-400">Disables 3D camera sweeps and switches Roadmap to crisp 2.5D SVG path.</span>
            </div>
            <button
              onClick={() => setReducedMotion(!reducedMotion)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                reducedMotion ? 'bg-questLime' : 'bg-slateSurface-light border border-slateSurface-border'
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-midnight-900 transition-transform absolute top-1 ${
                  reducedMotion ? 'right-1' : 'left-1'
                }`}
              />
            </button>
          </div>

          {/* Privacy Alias Toggle */}
          <div className="flex items-center justify-between pt-2 border-t border-slateSurface-border/60">
            <div>
              <strong className="text-slate-200 block text-sm">Privacy-Safe Leaderboard Alias</strong>
              <span className="text-slate-400">Show only your initials and department on public leaderboards.</span>
            </div>
            <button
              onClick={() => setAliasOnLeaderboard(!aliasOnLeaderboard)}
              className={`w-12 h-6 rounded-full transition-colors relative ${
                aliasOnLeaderboard ? 'bg-questLime' : 'bg-slateSurface-light border border-slateSurface-border'
              }`}
            >
              <span
                className={`block w-4 h-4 rounded-full bg-midnight-900 transition-transform absolute top-1 ${
                  aliasOnLeaderboard ? 'right-1' : 'left-1'
                }`}
              />
            </button>
          </div>
        </div>

        {/* Self-Service Account Deletion (FR-002, DELETE /api/me) */}
        <div className="pt-4 border-t border-slateSurface-border">
          {deleteNotice ? (
            <div className="p-3 rounded-game bg-alertCoral/20 border border-alertCoral text-alertCoral text-xs font-semibold">
              ✓ {deleteNotice}
            </div>
          ) : (
            <button
              onClick={handleDeleteAccount}
              disabled={deleting}
              className="text-xs text-alertCoral hover:underline flex items-center space-x-1.5 disabled:opacity-50"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{deleting ? 'Anonymizing and deleting...' : 'Initiate Self-Service Account & Data Deletion (DELETE /api/me)'}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
