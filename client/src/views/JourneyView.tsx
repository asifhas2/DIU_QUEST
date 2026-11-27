import React, { useState, useEffect, Suspense, lazy } from 'react';
import {
  Sparkles,
  Layers,
  Share2,
} from 'lucide-react';
import { RoadmapNode, RoadmapNodeItem, Mission, UserProfile, PlayerStats } from '@/types';
import { PrototypeTag } from '@/components/common/DemoModeBadge';
import { apiClient } from '@/services/api';
import { Roadmap2DFallback } from '@/components/roadmap/Roadmap2DFallback';
import { MilestoneDetailModal } from '@/components/roadmap/MilestoneDetailModal';
import { OverviewFirstChallengeModal } from '@/components/roadmap/OverviewFirstChallengeModal';
import { soundFx } from '@/lib/soundFx';

// Code-split and lazy-load the heavy 3D WebGL bundle
const LazyRoadmap3DScene = lazy(() =>
  import('@/components/roadmap/Roadmap3DScene').then((m) => ({
    default: m.Roadmap3DScene,
  }))
);

interface JourneyViewProps {
  nodes: RoadmapNode[];
  allMissions: Mission[];
  onSelectMission: (mission: Mission) => void;
  onNavigateToMap?: () => void;
  completedTransition?: {
    fromIndex: number;
    toIndex: number;
    earnedXp?: number;
    missionTitle?: string;
  } | null;
  onClearTransition?: () => void;
  onOpenShareModal?: (achievement: any) => void;
  user?: UserProfile | null;
  stats?: PlayerStats | null;
  onNavigateToLevel?: (levelOrder: number) => void;
  onLevelCompleted?: (result: any) => void;
}

// Utility to verify WebGL support
function checkWebGLSupport(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    );
  } catch {
    return false;
  }
}

export const JourneyView: React.FC<JourneyViewProps> = ({
  nodes: initialNodes,
  allMissions,
  onSelectMission,
  onNavigateToMap,
  completedTransition,
  onClearTransition,
  onOpenShareModal,
  user,
  stats,
  onNavigateToLevel,
  onLevelCompleted,
}) => {
  // Normalize initial nodes to ensure both `status` and `state` are populated
  const normalizeNodes = (list: RoadmapNode[]): RoadmapNodeItem[] =>
    list.map((n) => ({
      ...n,
      status: (n.status || n.state || 'locked') as RoadmapNodeItem['status'],
      state: (n.state || n.status || 'locked') as RoadmapNode['state'],
    }));

  const [nodes, setNodes] = useState<RoadmapNodeItem[]>(() => normalizeNodes(initialNodes));
  const [subNodes, setSubNodes] = useState<RoadmapNodeItem[]>([]);
  const [selectedNode, setSelectedNode] = useState<RoadmapNodeItem | null>(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false);
  const [activeChallengeNode, setActiveChallengeNode] = useState<RoadmapNodeItem | null>(null);
  const [hasWebGL] = useState<boolean>(() => checkWebGLSupport());

  // Check reduced motion preference
  const [prefersReducedMotion] = useState<boolean>(() => {
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    return false;
  });

  // Default to 2.5D fallback if WebGL is unavailable or user has reduced-motion preference
  const [useFallback2D, setUseFallback2D] = useState<boolean>(
    !hasWebGL || prefersReducedMotion
  );

  // Transition animation state
  const [animatingTransition, setAnimatingTransition] = useState<{
    fromIndex: number;
    toIndex: number;
    onComplete?: () => void;
  } | null>(null);

  // Load authoritative world levels or fallback roadmap from backend
  const refreshLevels = () => {
    apiClient
      .getWorldLevels()
      .then((res) => {
        if (res.levels && res.levels.length > 0) {
          const mappedNodes: RoadmapNodeItem[] = res.levels.map((lvl: any) => ({
            id: lvl.id,
            campusId: 'campus_diu_smart_city',
            order: lvl.order,
            title: lvl.titleEn || lvl.slug,
            titleEn: lvl.titleEn,
            titleBn: lvl.titleBn,
            subtitle: `Level ${lvl.order} • ${lvl.nodeType?.toUpperCase() || 'QUEST'}`,
            description: lvl.titleBn,
            nodeType: lvl.nodeType,
            sourceUrl: lvl.sourceUrl,
            parentLevelId: lvl.parentLevelId,
            stickerId: lvl.stickerId,
            state: (lvl.status === 'available' ? 'active' : lvl.status) as RoadmapNodeItem['state'],
            status: lvl.status as RoadmapNodeItem['status'],
            position3D: lvl.position3D || [0, 0, 0],
            requiredMissionIds: lvl.prerequisiteIds || [],
            rewardXP: lvl.rewardXp || 100,
          }));

          // Strict separation: Primary 8 Archipelago Islands vs 7 Level 4 Sub-Zones
          const primaryIslands = mappedNodes.filter((l) => !l.parentLevelId);
          const campusSubZones = mappedNodes.filter((l) => l.parentLevelId === 'lvl_04_open_campus');

          setNodes(primaryIslands);
          setSubNodes(campusSubZones);
          return;
        }
        throw new Error('No world levels found, falling back');
      })
      .catch(() => {
        // Fallback to legacy roadmap endpoint or keep mock data
        apiClient
          .getMyRoadmap('campus_diu_smart_city')
          .then((res) => {
            if (res.nodes && res.nodes.length > 0) {
              setNodes(normalizeNodes(res.nodes));
            }
          })
          .catch((err) => console.warn('[JourneyView] Using default nodes:', err));
      });
  };

  useEffect(() => {
    refreshLevels();
  }, []);

  // Trigger movement animation and refresh roadmap if arriving from a mission completion
  useEffect(() => {
    if (completedTransition && nodes.length > 0) {
      setAnimatingTransition({
        fromIndex: completedTransition.fromIndex,
        toIndex: completedTransition.toIndex,
        onComplete: () => {
          setAnimatingTransition(null);
        },
      });

      apiClient
        .getMyRoadmap('campus_diu_smart_city')
        .then((res) => {
          if (res.nodes && res.nodes.length > 0) {
            setNodes(normalizeNodes(res.nodes));
          }
        })
        .catch(() => {});
    }
  }, [completedTransition, nodes.length]);

  const handleSelectNode = (node: RoadmapNodeItem) => {
    setSelectedNode(node);
    setIsDetailModalOpen(true);
  };

  const handleStartQuestFromNode = (missionId: string) => {
    const mission = allMissions.find((m) => m.id === missionId);
    if (mission) {
      onSelectMission(mission);
    }
  };

  const completedCount = nodes.filter((n) => n.status === 'completed').length;
  const progressPct = Math.round((completedCount / (nodes.length || 1)) * 100);

  // Related mission for currently selected node
  const relatedMission = selectedNode
    ? allMissions.find(
        (m) =>
          m.id === selectedNode.missionId ||
          selectedNode.requiredMissionIds?.includes(m.id)
      ) || null
    : null;

  return (
    <div className="space-y-6 animate-fadeIn pb-12">
      {/* Newly Completed Mission Celebration Banner */}
      {completedTransition && (
        <div className="p-4 rounded-game-lg bg-gradient-to-r from-[#142E28] via-[#102B33] to-[#142336] border border-[#A3F36B]/50 shadow-[0_0_25px_rgba(163,243,107,0.25)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-[#A3F36B]/20 border-2 border-[#A3F36B] flex items-center justify-center text-[#A3F36B] shrink-0">
              <Sparkles className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[10px] font-black bg-[#A3F36B] text-[#0B1320] uppercase">
                  Quest Conquered!
                </span>
                <span className="text-xs font-bold text-[#A3F36B]">
                  +{completedTransition.earnedXp || 120} XP Awarded
                </span>
              </div>
              <h3 className="text-sm font-extrabold text-slate-100 mt-0.5">
                {completedTransition.missionTitle || 'Mission Completed!'}
              </h3>
              <p className="text-xs text-slate-300">
                Your 3D character is moving forward along the campus roadmap.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
            {onOpenShareModal && (
              <button
                onClick={() => {
                  onOpenShareModal({
                    title: completedTransition.missionTitle || 'Quest Conquered',
                    earnedXp: completedTransition.earnedXp || 120,
                  });
                }}
                className="px-3 py-1.5 rounded-lg bg-midnight hover:bg-[#1E3148] text-xs font-bold text-[#53B8FF] border border-[#53B8FF]/50 transition-colors flex items-center gap-1.5 shadow-sm"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Card</span>
              </button>
            )}
            {onNavigateToMap && (
              <button
                onClick={onNavigateToMap}
                className="px-3 py-1.5 rounded-lg bg-[#1E3148] hover:bg-[#253B56] text-xs font-bold text-slate-200 border border-slate-700 transition-colors"
              >
                Back to Map
              </button>
            )}
            {onClearTransition && (
              <button
                onClick={onClearTransition}
                className="px-3 py-1.5 rounded-lg bg-[#A3F36B] hover:bg-[#b0f580] text-xs font-bold text-[#0B1320] transition-colors"
              >
                Continue
              </button>
            )}
          </div>
        </div>
      )}

      {/* Header & Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border">
        <div>
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded text-[10px] font-extrabold bg-[#A3F36B] text-[#0B1320] uppercase tracking-wider">
              Signature 3D Feature
            </span>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-100 font-manrope">
              3D Character Journey Roadmap
            </h2>
            <PrototypeTag label="React Three Fiber" />
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Chapter 1: Freshers' Survival Pack &bull; {completedCount}/{nodes.length} Milestones Conquered ({progressPct}%)
          </p>
        </div>

        {/* View Switcher: 3D vs 2.5D Fallback */}
        <div className="flex items-center space-x-2">
          {!hasWebGL && (
            <span className="text-[10px] text-amber-400 font-semibold px-2 py-1 bg-amber-950/40 rounded border border-amber-800">
              WebGL Unavailable (Using 2.5D)
            </span>
          )}

          {hasWebGL && (
            <button
              onClick={() => setUseFallback2D(!useFallback2D)}
              className={`px-3 py-1.5 rounded-game text-xs font-semibold flex items-center space-x-1.5 border transition-all ${
                useFallback2D
                  ? 'bg-[#53B8FF]/20 text-[#53B8FF] border-[#53B8FF]/40'
                  : 'bg-[#1E3148] text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>{useFallback2D ? 'Switch to 3D View' : '2.5D Resilient View'}</span>
            </button>
          )}
        </div>
      </div>

      {/* Status Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-game bg-[#142336] border border-slateSurface-border text-xs">
        <span className="text-slate-400 font-bold uppercase text-[10px] tracking-wider">
          Roadmap Legend:
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#A3F36B] shadow-[0_0_8px_#A3F36B]" />
            <span className="text-slate-200 font-medium">Completed ({completedCount})</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-[#53B8FF] animate-pulse shadow-[0_0_8px_#53B8FF]" />
            <span className="text-slate-200 font-medium">Active Position</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-cyan-400" />
            <span className="text-slate-200 font-medium">Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full bg-slate-600" />
            <span className="text-slate-400 font-medium">Locked ({nodes.length - completedCount})</span>
          </div>
        </div>
      </div>

      {/* Main Roadmap Display: 3D Diorama or 2.5D Resilient Fallback */}
      {!useFallback2D ? (
        <Suspense
          fallback={
            <div className="w-full h-[580px] sm:h-[680px] lg:h-[760px] rounded-game-xl bg-[#09111E] border border-slateSurface-border shadow-2xl flex flex-col items-center justify-center text-slate-400 space-y-3">
              <div className="w-10 h-10 border-4 border-[#A3F36B] border-t-transparent rounded-full animate-spin" />
              <p className="text-xs font-semibold tracking-wide text-slate-300">
                Initializing 3D Campus Diorama & Mascot Engine...
              </p>
            </div>
          }
        >
          <LazyRoadmap3DScene
            nodes={nodes}
            subZones={subNodes}
            selectedNode={selectedNode}
            onSelectNode={handleSelectNode}
            animatingTransition={animatingTransition}
            onSkipAnimation={() => setAnimatingTransition(null)}
            user={user}
            stats={stats}
            onNavigateToLevel={onNavigateToLevel}
            isModalOpen={isDetailModalOpen || isChallengeModalOpen}
          />
        </Suspense>
      ) : (
        <Roadmap2DFallback
          nodes={nodes}
          selectedNode={selectedNode}
          onSelectNode={handleSelectNode}
        />
      )}

      {/* Milestone Detail Inspector Modal */}
      <MilestoneDetailModal
        node={selectedNode}
        isOpen={isDetailModalOpen}
        onClose={() => setIsDetailModalOpen(false)}
        onStartQuest={handleStartQuestFromNode}
        onLaunchChallenge={(node) => {
          setIsDetailModalOpen(false);
          setActiveChallengeNode(node);
          setIsChallengeModalOpen(true);
        }}
        relatedMission={relatedMission}
      />

      {/* v3.0 Overview-First & Timer-Free Challenge Modal */}
      <OverviewFirstChallengeModal
        node={activeChallengeNode}
        isOpen={isChallengeModalOpen}
        user={user}
        onClose={() => {
          setIsChallengeModalOpen(false);
          setActiveChallengeNode(null);
        }}
        onComplete={(result: any) => {
          setIsChallengeModalOpen(false);
          setActiveChallengeNode(null);
          soundFx.playCelebrate();
          refreshLevels();
          if (onLevelCompleted) {
            onLevelCompleted(result);
          }
          if (onOpenShareModal && activeChallengeNode) {
            onOpenShareModal({
              title: activeChallengeNode.titleEn || activeChallengeNode.title,
              earnedXp: result?.earnedXp || result?.awardedXp || activeChallengeNode.rewardXP || 120,
              stickerId: activeChallengeNode.stickerId,
            });
          }
        }}
      />
    </div>
  );
};
