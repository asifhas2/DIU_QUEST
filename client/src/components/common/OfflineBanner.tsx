import React from 'react';
import { WifiOff, AlertTriangle } from 'lucide-react';

interface OfflineBannerProps {
  isOffline: boolean;
  queuedCount?: number;
}

export const OfflineBanner: React.FC<OfflineBannerProps> = ({
  isOffline,
  queuedCount = 0
}) => {
  if (!isOffline) return null;

  return (
    <div className="bg-warningAmber text-midnight-900 px-4 py-2 text-xs font-semibold flex items-center justify-between shadow-md transition-all sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <WifiOff className="w-4 h-4 flex-shrink-0 animate-pulse" />
        <span>Weak/Offline Campus Signal &bull; Active mission clues cached for offline viewing</span>
      </div>
      {queuedCount > 0 && (
        <span className="bg-midnight-900/15 px-2 py-0.5 rounded-full text-[11px] font-bold flex items-center space-x-1">
          <AlertTriangle className="w-3 h-3" />
          <span>{queuedCount} synced locally</span>
        </span>
      )}
    </div>
  );
};
