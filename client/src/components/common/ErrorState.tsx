import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  title = 'Something went off-grid',
  message = 'Failed to load campus adventure data. Please check your network connection or retry.',
  onRetry,
  className
}) => {
  return (
    <div
      className={cn(
        'p-6 rounded-game-lg bg-alertCoral/10 border border-alertCoral/30 flex flex-col items-center text-center my-4',
        className
      )}
    >
      <div className="w-12 h-12 rounded-full bg-alertCoral/20 border border-alertCoral/40 flex items-center justify-center text-alertCoral mb-3 shadow-sm">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h4 className="text-base font-bold text-slate-100 font-manrope">{title}</h4>
      <p className="text-sm text-slate-300 mt-1 max-w-md mb-4">{message}</p>
      {onRetry && (
        <button
          onClick={onRetry}
          className="inline-flex items-center space-x-2 px-4 py-2 rounded-game text-xs font-semibold bg-slateSurface border border-slateSurface-border hover:bg-slateSurface-light text-slate-200 transition-colors"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Retry Operation</span>
        </button>
      )}
    </div>
  );
};
