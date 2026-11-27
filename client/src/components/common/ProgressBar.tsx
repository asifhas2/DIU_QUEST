import React from 'react';
import { cn } from '@/lib/utils';

interface ProgressBarProps {
  value: number; // 0 to 100
  max?: number;
  label?: string;
  sublabel?: string;
  color?: 'lime' | 'blue' | 'amber';
  size?: 'sm' | 'md' | 'lg';
  showPercentage?: boolean;
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  label,
  sublabel,
  color = 'lime',
  size = 'md',
  showPercentage = false,
  className
}) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));

  const colorStyles = {
    lime: 'bg-questLime shadow-lime-glow-sm',
    blue: 'bg-discoveryBlue shadow-blue-glow-sm',
    amber: 'bg-warningAmber',
  };

  const heightStyles = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
  };

  return (
    <div className={cn('w-full', className)}>
      {(label || sublabel || showPercentage) && (
        <div className="flex justify-between items-center mb-1.5 text-xs font-semibold">
          <div className="flex items-center space-x-2">
            {label && <span className="text-slate-200">{label}</span>}
            {sublabel && <span className="text-slate-400 font-normal">({sublabel})</span>}
          </div>
          {showPercentage && (
            <span className="text-slate-300 font-mono text-[11px]">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className={cn('w-full bg-slateSurface rounded-full overflow-hidden border border-slateSurface-border/80', heightStyles[size])}>
        <div
          className={cn('h-full transition-all duration-500 ease-out rounded-full', colorStyles[color])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
