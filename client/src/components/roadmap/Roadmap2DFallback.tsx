import React from 'react';
import { RoadmapNodeItem } from '@/types';
import { soundFx } from '@/lib/soundFx';

interface Roadmap2DFallbackProps {
  nodes: RoadmapNodeItem[];
  selectedNode: RoadmapNodeItem | null;
  onSelectNode: (node: RoadmapNodeItem) => void;
  className?: string;
}

// 8 Official 2.5D Isometric SVG Coordinates across the Crossroads Archipelago
const LEVEL_2D_COORDS = [
  { x: 70, y: 360 },   // Level 0: Start Gate
  { x: 180, y: 240 },  // Level 1: Admission Gate
  { x: 290, y: 310 },  // Level 2: Payment & Registration
  { x: 410, y: 180 },  // Level 3: Department Hub (Center)
  { x: 530, y: 290 },  // Level 4: Open Campus Hub
  { x: 650, y: 170 },  // Level 5: Year 1–4 Skill Tree
  { x: 760, y: 270 },  // Level 6: Career Crossroads
  { x: 860, y: 140 },  // Level 7: Campus Legend Grand Finale
];

export const Roadmap2DFallback: React.FC<Roadmap2DFallbackProps> = ({
  nodes,
  selectedNode,
  onSelectNode,
  className = '',
}) => {
  const completedCount = nodes.filter(
    (n) => n.status === 'completed' || n.status === 'bypassed'
  ).length;

  // Build SVG path string dynamically through nodes
  const pathData = nodes
    .map((_, idx) => {
      const pt = LEVEL_2D_COORDS[idx] || { x: 80 + idx * 110, y: 250 };
      if (idx === 0) return `M ${pt.x} ${pt.y}`;
      const prev = LEVEL_2D_COORDS[idx - 1] || { x: 80 + (idx - 1) * 110, y: 250 };
      const cpX = (prev.x + pt.x) / 2;
      return `C ${cpX} ${prev.y}, ${cpX} ${pt.y}, ${pt.x} ${pt.y}`;
    })
    .join(' ');

  return (
    <div
      className={`relative w-full h-[520px] sm:h-[620px] rounded-game-2xl overflow-hidden bg-gradient-to-b from-[#09111E] to-[#0D182A] border-2 border-slateSurface-border shadow-2xl flex flex-col items-center justify-center p-4 ${className}`}
    >
      {/* 2.5D Mode Badge */}
      <div className="absolute top-4 left-4 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-game-md bg-midnight/80 border border-slateSurface-border text-xs text-slate-300 font-bold backdrop-blur-md shadow-md">
        <span>🗺️</span>
        <span>2.5D Resilient Adventure Map</span>
      </div>

      <svg
        viewBox="0 0 940 480"
        className="w-full h-full max-h-[500px] drop-shadow-2xl select-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="path-completed-grad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A3F36B" />
            <stop offset="100%" stopColor="#53B8FF" />
          </linearGradient>

          <filter id="svg-glow-lime" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#A3F36B" floodOpacity="0.6" />
          </filter>
          <filter id="svg-glow-blue" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#53B8FF" floodOpacity="0.6" />
          </filter>
          <filter id="svg-glow-amber" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#F59E0B" floodOpacity="0.6" />
          </filter>
        </defs>

        {/* Ambient Grid Guidelines */}
        <line x1="40" y1="400" x2="900" y2="400" stroke="#1E3148" strokeWidth="1" strokeDasharray="8 8" opacity="0.3" />
        <line x1="40" y1="260" x2="900" y2="260" stroke="#1E3148" strokeWidth="1" strokeDasharray="8 8" opacity="0.3" />
        <line x1="40" y1="120" x2="900" y2="120" stroke="#1E3148" strokeWidth="1" strokeDasharray="8 8" opacity="0.3" />

        {/* Base Road Track */}
        <path
          d={pathData}
          fill="none"
          stroke="#1E3148"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          d={pathData}
          fill="none"
          stroke="#2D4563"
          strokeWidth="3"
          strokeDasharray="8 6"
        />

        {/* Illuminated Progress Track */}
        {completedCount > 0 && (
          <path
            d={pathData}
            fill="none"
            stroke="url(#path-completed-grad)"
            strokeWidth="6"
            strokeLinecap="round"
            filter="url(#svg-glow-lime)"
            strokeDasharray={
              completedCount >= nodes.length ? '2000' : `${(completedCount / Math.max(1, nodes.length)) * 1400} 2000`
            }
          />
        )}

        {/* Milestone Nodes */}
        {nodes.map((node, index) => {
          const pt = LEVEL_2D_COORDS[index] || { x: 80 + index * 110, y: 250 };
          const isSelected = selectedNode?.id === node.id;
          const status = node.status;
          const isCompleted = status === 'completed';
          const isBypassed = status === 'bypassed';
          const isActive = status === 'active';
          const isAvailable = status === 'available';

          return (
            <g
              key={node.id}
              className="cursor-pointer transition-transform duration-200"
              onClick={() => {
                soundFx.playNodeClick();
                onSelectNode(node);
              }}
            >
              {/* Outer Pulse Ring for Active Node */}
              {isActive && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="34"
                  fill="none"
                  stroke="#53B8FF"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  opacity="0.8"
                  className="animate-spin origin-center"
                />
              )}

              {/* Selection Ring */}
              {isSelected && (
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="32"
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="2.5"
                  strokeDasharray="3 3"
                />
              )}

              {/* Pedestal Base Shadow */}
              <ellipse cx={pt.x} cy={pt.y + 16} rx="24" ry="9" fill="#000000" opacity="0.45" />

              {/* Node Center Circle */}
              <circle
                cx={pt.x}
                cy={pt.y}
                r="22"
                fill={
                  isCompleted
                    ? '#142E28'
                    : isBypassed
                    ? '#2E2214'
                    : isActive || isAvailable
                    ? '#142942'
                    : '#142336'
                }
                stroke={
                  isCompleted
                    ? '#A3F36B'
                    : isBypassed
                    ? '#F59E0B'
                    : isActive
                    ? '#53B8FF'
                    : isAvailable
                    ? '#38BDF8'
                    : '#334155'
                }
                strokeWidth={isCompleted || isBypassed || isActive ? '3.5' : '2'}
                filter={
                  isCompleted
                    ? 'url(#svg-glow-lime)'
                    : isBypassed
                    ? 'url(#svg-glow-amber)'
                    : isActive
                    ? 'url(#svg-glow-blue)'
                    : undefined
                }
              />

              {/* Milestone Icon / Symbol */}
              <text
                x={pt.x}
                y={pt.y + 4}
                textAnchor="middle"
                fontSize={isCompleted || isBypassed ? '13' : '11'}
                fontWeight="900"
                fill={
                  isCompleted
                    ? '#A3F36B'
                    : isBypassed
                    ? '#FCD34D'
                    : isActive
                    ? '#53B8FF'
                    : isAvailable
                    ? '#38BDF8'
                    : '#64748B'
                }
                fontFamily="sans-serif"
              >
                {isCompleted ? '✓' : isBypassed ? '⚡' : isActive ? '★' : isAvailable ? '✦' : '🔒'}
              </text>

              {/* Milestone Label */}
              <text
                x={pt.x}
                y={pt.y + 36}
                textAnchor="middle"
                fontSize="11"
                fontWeight="800"
                fill={isSelected ? '#F8FAFC' : isCompleted ? '#A3F36B' : isBypassed ? '#FCD34D' : '#CBD5E1'}
                fontFamily="system-ui, sans-serif"
              >
                {node.titleEn || node.title}
              </text>

              <text
                x={pt.x}
                y={pt.y + 48}
                textAnchor="middle"
                fontSize="9"
                fontWeight="600"
                fill="#64748B"
                fontFamily="system-ui, sans-serif"
              >
                {isBypassed ? 'Mode B Bypassed' : `+${node.xpReward || 100} XP`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
