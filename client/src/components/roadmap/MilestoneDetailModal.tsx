import React from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle2, Lock, Award, Zap, ArrowRight, ExternalLink } from 'lucide-react';
import { RoadmapNodeItem, Mission } from '@/types';

interface MilestoneDetailModalProps {
  node: RoadmapNodeItem | null;
  isOpen: boolean;
  onClose: () => void;
  onStartQuest: (missionId: string) => void;
  onLaunchChallenge?: (node: RoadmapNodeItem) => void;
  relatedMission?: Mission | null;
}

export const MilestoneDetailModal: React.FC<MilestoneDetailModalProps> = ({
  node,
  isOpen,
  onClose,
  onStartQuest,
  onLaunchChallenge,
  relatedMission,
}) => {
  if (!isOpen || !node) return null;

  const status = node.status;
  const missionId = node.missionId || node.requiredMissionIds?.[0] || '';

  const modalContent = (
    <div className="fixed inset-0 z-[99999] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-lg bg-[#142336] border border-slateSurface-border rounded-t-2xl sm:rounded-game-xl shadow-2xl overflow-hidden p-6 text-slate-100 max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-700/60 pb-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded bg-[#101B2D] border border-slate-700 text-slate-400">
                {node.isSubZone ? 'Sub-Zone Discovery' : `Level ${node.order} Island`}
              </span>
              <span
                className={`text-[11px] font-bold px-2 py-0.5 rounded border ${
                  status === 'completed'
                    ? 'bg-[#A3F36B]/20 text-[#A3F36B] border-[#A3F36B]/40'
                    : status === 'bypassed'
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/40'
                    : status === 'active'
                    ? 'bg-[#53B8FF]/20 text-[#53B8FF] border-[#53B8FF]/40'
                    : status === 'available'
                    ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40'
                    : 'bg-slate-800 text-slate-400 border-slate-700'
                }`}
              >
                {status.toUpperCase()}
              </span>
            </div>
            <h3 className="text-xl font-black text-slate-100 flex items-center gap-2">
              {node.titleEn || node.title}
            </h3>
            {node.titleBn && (
              <p className="text-xs font-semibold text-[#A3F36B] mt-0.5 font-sans">
                {node.titleBn}
              </p>
            )}
            <p className="text-xs text-slate-400 mt-0.5">{node.subtitle}</p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1E3148] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Milestone Description / Objective */}
        <div className="my-5 space-y-4">
          <div className="p-3.5 rounded-game-md bg-[#101B2D] border border-slate-800">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <span>🎯</span> Mission Objective
            </h4>
            <p className="text-sm text-slate-200 leading-relaxed">
              {relatedMission?.shortDesc ||
                node.description ||
                'Explore the designated campus zone, uncover landmark clues, and master the academic & career skills of this milestone.'}
            </p>
            {node.sourceUrl && (
              <div className="mt-2.5 pt-2.5 border-t border-slate-800 flex items-center gap-1.5 text-[11px] text-[#53B8FF]">
                <ExternalLink className="w-3.5 h-3.5" />
                <a
                  href={node.sourceUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="hover:underline truncate"
                >
                  Official DIU Verification: {node.sourceUrl}
                </a>
              </div>
            )}
          </div>

          {/* Reward Badges & XP */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 rounded-game-md bg-[#101B2D] border border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#A3F36B]/20 border border-[#A3F36B]/40 flex items-center justify-center text-[#A3F36B]">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">XP Reward</span>
                <p className="text-base font-extrabold text-[#A3F36B]">
                  +{node.rewardXP || relatedMission?.xpReward || 100} XP
                </p>
              </div>
            </div>

            <div className="p-3 rounded-game-md bg-[#101B2D] border border-slate-800 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#53B8FF]/20 border border-[#53B8FF]/40 flex items-center justify-center text-[#53B8FF]">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Discovery Sticker</span>
                <p className="text-xs font-bold text-slate-200 truncate">
                  {node.stickerId || (relatedMission?.badgeId ? 'Special Badge' : 'Explorer Badge')}
                </p>
              </div>
            </div>
          </div>

          {/* Prerequisites Notice if Locked */}
          {status === 'locked' && (
            <div className="p-3.5 rounded-game-md bg-amber-950/30 border border-amber-600/40 text-amber-300 text-xs flex items-start gap-2.5">
              <Lock className="w-4 h-4 mt-0.5 shrink-0" />
              <div>
                <span className="font-bold">Milestone Locked:</span> Complete the previous island
                or master its foundational challenge to unlock this zone.
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="border-t border-slate-700/60 pt-4 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white transition-colors"
          >
            Close
          </button>

          {(status === 'completed' || status === 'bypassed') && (
            <button
              onClick={() => {
                onClose();
                if (onLaunchChallenge && node) {
                  onLaunchChallenge(node);
                } else if (missionId) {
                  onStartQuest(missionId);
                }
              }}
              className="px-4 py-2 rounded-lg bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-[#A3F36B] border border-[#A3F36B]/40 flex items-center gap-1.5 transition-all"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Review Completed Island</span>
            </button>
          )}

          {(status === 'active' || status === 'available') && (
            <button
              onClick={() => {
                onClose();
                if (onLaunchChallenge && node) {
                  onLaunchChallenge(node);
                } else if (missionId) {
                  onStartQuest(missionId);
                }
              }}
              className="px-5 py-2.5 rounded-lg bg-[#A3F36B] hover:bg-[#b0f580] text-xs font-extrabold text-[#0B1320] shadow-[0_0_20px_rgba(163,243,107,0.4)] flex items-center gap-1.5 transition-all"
            >
              <span>{status === 'active' ? 'Enter Island' : 'Explore Zone'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}

          {status === 'locked' && (
            <button
              disabled
              className="px-4 py-2 rounded-lg bg-slate-800 text-slate-500 text-xs font-bold cursor-not-allowed border border-slate-700 flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Prerequisites Required</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return typeof document !== 'undefined'
    ? createPortal(modalContent, document.body)
    : modalContent;
};
