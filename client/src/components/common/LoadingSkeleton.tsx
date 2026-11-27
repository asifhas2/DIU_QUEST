import React from 'react';
import { cn } from '@/lib/utils';

interface LoadingSkeletonProps {
  className?: string;
  variant?: 'card' | 'text' | 'avatar' | 'rect';
  count?: number;
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  className,
  variant = 'card',
  count = 1
}) => {
  const items = Array.from({ length: count }, (_, i) => i);

  return (
    <div className="space-y-3 w-full">
      {items.map((key) => {
        if (variant === 'avatar') {
          return (
            <div
              key={key}
              className={cn(
                'w-12 h-12 rounded-full bg-slateSurface border border-slateSurface-border animate-pulse',
                className
              )}
            />
          );
        }

        if (variant === 'text') {
          return (
            <div key={key} className="space-y-2">
              <div className={cn('h-4 bg-slateSurface/80 rounded-md animate-pulse w-3/4', className)} />
              <div className="h-3 bg-slateSurface/50 rounded-md animate-pulse w-1/2" />
            </div>
          );
        }

        if (variant === 'rect') {
          return (
            <div
              key={key}
              className={cn(
                'h-24 rounded-game bg-slateSurface border border-slateSurface-border animate-pulse',
                className
              )}
            />
          );
        }

        // Default 'card' skeleton
        return (
          <div
            key={key}
            className={cn(
              'p-4 rounded-game-lg bg-slateSurface border border-slateSurface-border shadow-surface-elevated animate-pulse space-y-3',
              className
            )}
          >
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-game-sm bg-slateSurface-light animate-pulse" />
              <div className="flex-1 space-y-1.5">
                <div className="h-4 bg-slateSurface-light rounded w-1/3" />
                <div className="h-3 bg-slateSurface-light/60 rounded w-1/4" />
              </div>
            </div>
            <div className="h-3 bg-slateSurface-light/40 rounded w-5/6" />
            <div className="h-2 bg-slateSurface-light/30 rounded w-full" />
          </div>
        );
      })}
    </div>
  );
};
