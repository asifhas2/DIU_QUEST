import React from 'react';
import { Compass, LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon: Icon = Compass,
  title,
  description,
  actionLabel,
  onAction,
  className
}) => {
  return (
    <div
      className={cn(
        'p-8 text-center flex flex-col items-center justify-center rounded-game-lg bg-slateSurface/60 border border-slateSurface-border/80 my-4',
        className
      )}
    >
      <div className="w-14 h-14 rounded-full bg-slateSurface border border-slateSurface-border flex items-center justify-center mb-4 text-discoveryBlue shadow-blue-glow-sm">
        <Icon className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-slate-100 font-manrope">{title}</h3>
      <p className="text-sm text-slate-400 mt-1 max-w-sm mb-6 leading-relaxed">
        {description}
      </p>
      {actionLabel && onAction && (
        <button
          onClick={onAction}
          className="px-5 py-2.5 rounded-game font-semibold text-sm bg-questLime text-midnight-900 shadow-lime-glow-sm hover:bg-questLime-hover transition-all active:scale-95"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
};
