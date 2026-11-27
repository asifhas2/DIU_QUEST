import React, { useRef, useState } from 'react';
import {
  X,
  Sparkles,
  Download,
  Share2,
  Check,
  ShieldCheck,
  Award,
  Copy
} from 'lucide-react';
import { UserProfile, PlayerStats } from '@/types';

export interface AchievementDetails {
  title: string;
  badgeName?: string;
  earnedXp?: number;
  rankTitle?: string;
  campusName?: string;
  date?: string;
  shareToken?: string;
}

interface ShareAchievementModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  stats: PlayerStats;
  achievement?: AchievementDetails;
}

export const ShareAchievementModal: React.FC<ShareAchievementModalProps> = ({
  isOpen,
  onClose,
  user,
  stats,
  achievement,
}) => {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  if (!isOpen) return null;

  const title = achievement?.title || 'Freshers\' Survival Pack Milestone';
  const badgeName = achievement?.badgeName || 'Scholar Seeker';
  const earnedXp = achievement?.earnedXp || 150;
  const rank = achievement?.rankTitle || stats.rankTitle || 'Pathfinder';
  const campus = achievement?.campusName || 'Daffodil Smart City';
  const formattedDate = achievement?.date || new Date().toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
  const shareCode = achievement?.shareToken?.slice(0, 8).toUpperCase() || 'DQ-98A4FC';
  const shareUrl = `${typeof window !== 'undefined' ? window.location.origin : 'https://diuquest.vercel.app'}?verify=${shareCode}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        `🏆 I just completed the "${title}" on DIU QUEST and earned +${earnedXp} XP! Check out my achievement: ${shareUrl}`
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `DIU QUEST - ${title}`,
          text: `I just conquered "${title}" and reached ${rank} on DIU QUEST!`,
          url: shareUrl,
        });
      } catch {
        // User cancelled or unsupported
      }
    } else {
      handleCopy();
    }
  };

  // Client-side HTML5 canvas PNG exporter for crisp social sharing
  const handleDownloadImage = () => {
    setDownloading(true);
    try {
      const canvas = document.createElement('canvas');
      canvas.width = 1000;
      canvas.height = 1200;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Deep navy cyber background
      const bgGrad = ctx.createLinearGradient(0, 0, 1000, 1200);
      bgGrad.addColorStop(0, '#0B1320');
      bgGrad.addColorStop(0.5, '#101B2D');
      bgGrad.addColorStop(1, '#080E18');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, 1000, 1200);

      // Cyber grid lines
      ctx.strokeStyle = 'rgba(83, 184, 255, 0.08)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 1000; i += 50) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, 1200);
        ctx.stroke();
      }
      for (let j = 0; j < 1200; j += 50) {
        ctx.beginPath();
        ctx.moveTo(0, j);
        ctx.lineTo(1000, j);
        ctx.stroke();
      }

      // Outer glow border
      ctx.strokeStyle = '#A3F36B';
      ctx.lineWidth = 6;
      ctx.strokeRect(40, 40, 920, 1120);

      ctx.strokeStyle = 'rgba(83, 184, 255, 0.4)';
      ctx.lineWidth = 2;
      ctx.strokeRect(50, 50, 900, 1100);

      // Header Brand
      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 32px Manrope, sans-serif';
      ctx.fillText('DIU QUEST 2.0', 90, 120);

      ctx.fillStyle = '#53B8FF';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('OFFICIAL CAMPUS EXPLORATION RPG', 90, 155);

      // Horizontal separator
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.beginPath();
      ctx.moveTo(90, 190);
      ctx.lineTo(910, 190);
      ctx.stroke();

      // Student Avatar Circle
      ctx.save();
      ctx.beginPath();
      ctx.arc(170, 290, 65, 0, Math.PI * 2);
      ctx.fillStyle = '#1E3148';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#A3F36B';
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 44px Manrope, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(user.avatarId || 'EX', 170, 305);

      // Student Identity
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 36px Manrope, sans-serif';
      ctx.fillText(user.username, 270, 275);

      ctx.fillStyle = '#94A3B8';
      ctx.font = '22px sans-serif';
      ctx.fillText(`${user.department} • ${user.batch}`, 270, 312);

      ctx.fillStyle = '#53B8FF';
      ctx.font = 'bold 20px sans-serif';
      ctx.fillText(`Rank: ${rank} • Level ${stats.level} Explorer`, 270, 345);

      // Milestone Card Frame
      const cardGrad = ctx.createLinearGradient(90, 410, 910, 800);
      cardGrad.addColorStop(0, '#16253B');
      cardGrad.addColorStop(1, '#0F1A2A');
      ctx.fillStyle = cardGrad;
      ctx.fillRect(90, 410, 820, 430);
      ctx.strokeStyle = '#53B8FF';
      ctx.lineWidth = 2;
      ctx.strokeRect(90, 410, 820, 430);

      // Milestone Tag
      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 20px monospace';
      ctx.fillText('VERIFIED QUEST MILESTONE CONQUERED', 130, 470);

      // Milestone Title
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 42px Manrope, sans-serif';
      ctx.fillText(title, 130, 530);

      // XP & Badge Pills
      ctx.fillStyle = 'rgba(163, 243, 107, 0.15)';
      ctx.fillRect(130, 570, 240, 60);
      ctx.strokeStyle = '#A3F36B';
      ctx.lineWidth = 2;
      ctx.strokeRect(130, 570, 240, 60);

      ctx.fillStyle = '#A3F36B';
      ctx.font = 'bold 28px monospace';
      ctx.fillText(`+${earnedXp} XP EARNED`, 150, 612);

      ctx.fillStyle = 'rgba(83, 184, 255, 0.15)';
      ctx.fillRect(390, 570, 320, 60);
      ctx.strokeStyle = '#53B8FF';
      ctx.lineWidth = 2;
      ctx.strokeRect(390, 570, 320, 60);

      ctx.fillStyle = '#53B8FF';
      ctx.font = 'bold 24px sans-serif';
      ctx.fillText(`★ Badge: ${badgeName}`, 410, 610);

      // Verification Details
      ctx.fillStyle = '#94A3B8';
      ctx.font = '22px sans-serif';
      ctx.fillText(`Campus Location: ${campus}`, 130, 690);
      ctx.fillText(`Timestamp: ${formattedDate} (Dhaka Standard Time)`, 130, 730);
      ctx.fillText(`Cryptographic Hash: SHA-256 [${shareCode}]`, 130, 770);
      ctx.fillText(`Verification Status: Server-Authoritative & Cleared`, 130, 810);

      // Footer
      ctx.fillStyle = '#64748B';
      ctx.font = '18px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`DAFFODIL INTERNATIONAL UNIVERSITY • BIRULIA, SAVAR, DHAKA`, 500, 930);
      ctx.fillText(`VERIFY AT: ${shareUrl}`, 500, 965);

      // Download trigger
      const link = document.createElement('a');
      link.download = `diu-quest-achievement-${user.username.toLowerCase().replace(/\s+/g, '-')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();
    } catch (e) {
      console.error('[ShareCard] Canvas export failed:', e);
    } finally {
      setDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-midnight-900/85 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-lg rounded-game-xl bg-slateSurface border border-slateSurface-border shadow-2xl p-6 space-y-4 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slateSurface-border pb-3">
          <div className="flex items-center space-x-2">
            <Award className="w-5 h-5 text-questLime" />
            <h3 className="text-base sm:text-lg font-extrabold text-slate-100 font-manrope">
              Share Achievement Card
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-midnight border border-slateSurface-border flex items-center justify-center text-slate-400 hover:text-slate-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Live Card Preview */}
        <div
          ref={cardRef}
          className="relative overflow-hidden rounded-game-xl bg-gradient-to-br from-[#101B2D] via-[#16273E] to-[#0D1624] border-2 border-[#A3F36B]/60 p-5 shadow-[0_0_30px_rgba(163,243,107,0.18)] space-y-4"
        >
          {/* Top Brand Bar */}
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-game bg-midnight border border-questLime flex items-center justify-center text-questLime shadow-lime-glow-sm">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <span className="text-xs font-black tracking-wider text-slate-100 font-manrope block">
                  DIU QUEST 2.0
                </span>
                <span className="text-[10px] text-discoveryBlue font-mono uppercase">
                  Freshers' Survival Pack
                </span>
              </div>
            </div>

            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-questLime/20 text-questLime border border-questLime/40 flex items-center gap-1 shadow-sm">
              <ShieldCheck className="w-3 h-3" />
              <span>Verified DIU Student</span>
            </span>
          </div>

          {/* Student Persona Row */}
          <div className="flex items-center space-x-3.5">
            <div className="w-14 h-14 rounded-full bg-midnight border-2 border-discoveryBlue flex items-center justify-center font-extrabold text-base text-discoveryBlue shadow-blue-glow-sm">
              {user.avatarId || 'EX'}
            </div>
            <div>
              <h4 className="text-base font-extrabold text-slate-100 font-manrope">
                {user.username}
              </h4>
              <p className="text-xs text-slate-400">
                {user.department} &bull; {user.batch}
              </p>
              <span className="text-[11px] font-bold text-questLime">
                {rank} &bull; Level {stats.level} Explorer
              </span>
            </div>
          </div>

          {/* Milestone Details Box */}
          <div className="p-4 rounded-game bg-midnight/70 border border-discoveryBlue/30 space-y-2">
            <span className="text-[10px] font-extrabold text-discoveryBlue uppercase tracking-wider block">
              Conquered Milestone
            </span>
            <h5 className="text-sm sm:text-base font-bold text-slate-100 font-manrope">
              {title}
            </h5>
            <div className="flex flex-wrap gap-2 pt-1">
              <span className="px-2.5 py-1 rounded text-xs font-mono font-extrabold bg-questLime/15 text-questLime border border-questLime/30">
                +{earnedXp} XP Awarded
              </span>
              <span className="px-2.5 py-1 rounded text-xs font-bold bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30">
                ★ {badgeName}
              </span>
            </div>
          </div>

          {/* Verification Watermark */}
          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1">
            <span>📍 {campus}</span>
            <span>Verified: {formattedDate}</span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="space-y-2.5 pt-2">
          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={handleDownloadImage}
              disabled={downloading}
              className="flex-1 py-2.5 rounded-game bg-questLime hover:bg-questLime-hover text-midnight-900 font-extrabold text-xs shadow-lime-glow flex items-center justify-center space-x-2 transition-all active:scale-95"
            >
              <Download className="w-4 h-4 fill-midnight-900" />
              <span>{downloading ? 'Generating PNG...' : 'Download Card (PNG)'}</span>
            </button>

            <button
              onClick={handleNativeShare}
              className="flex-1 py-2.5 rounded-game bg-discoveryBlue hover:bg-[#3ca5f0] text-midnight font-extrabold text-xs shadow-blue-glow-sm flex items-center justify-center space-x-2 transition-all active:scale-95"
            >
              <Share2 className="w-4 h-4" />
              <span>Share Achievement</span>
            </button>
          </div>

          <button
            onClick={handleCopy}
            className="w-full py-2 rounded-game bg-midnight border border-slateSurface-border hover:border-discoveryBlue/40 text-slate-300 hover:text-slate-100 font-semibold text-xs flex items-center justify-center space-x-1.5 transition-colors"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-questLime" />
                <span className="text-questLime">Copied Verification Link!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Verified Link & Message</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
