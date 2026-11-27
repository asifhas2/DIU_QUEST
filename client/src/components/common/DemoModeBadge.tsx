import React from 'react';
import { ShieldCheck, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DemoModeBadgeProps {
  active: boolean;
  onToggle?: () => void;
  className?: string;
  size?: 'sm' | 'md';
}

export const DemoModeBadge: React.FC<DemoModeBadgeProps> = ({
  active,
  onToggle,
  className,
  size = 'md',
}) => {
  return (
    <div
      onClick={onToggle}
      className={cn(
        'inline-flex items-center space-x-1.5 font-extrabold uppercase tracking-wider rounded-full border transition-all cursor-pointer select-none group',
        active
          ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-[0_0_12px_rgba(245,158,11,0.25)] hover:bg-amber-500/30 hover:border-amber-400'
          : 'bg-slateSurface text-slate-400 border-slateSurface-border hover:text-slate-200',
        size === 'sm' ? 'px-2.5 py-0.5 text-[10px]' : 'px-3 py-1 text-xs',
        className
      )}
      title="Click to open Judge Quick-Jump Drawer (1-Click Jumps, Mode Switcher & Superpowers)"
    >
      <Zap className={cn('w-3 h-3', active ? 'fill-amber-400 text-amber-400 animate-pulse' : 'text-slate-400')} />
      <span>{active ? 'JUDGE QUICK-JUMP' : 'DEMO MODE'}</span>
      <span className="text-[10px] opacity-80 font-mono ml-0.5 font-bold">
        ({active ? 'ON' : 'OFF'})
      </span>
    </div>
  );
};

export const PrototypeTag: React.FC<{ label?: string }> = ({ label = 'SAMPLE DEMO DATA' }) => (
  <span className="inline-flex items-center space-x-1 px-2 py-0.5 rounded-md text-[10px] font-bold tracking-wider bg-discoveryBlue/15 text-discoveryBlue border border-discoveryBlue/30">
    <ShieldCheck className="w-2.5 h-2.5" />
    <span>{label}</span>
  </span>
);
