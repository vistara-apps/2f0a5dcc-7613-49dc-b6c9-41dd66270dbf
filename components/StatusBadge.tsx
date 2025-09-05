'use client';

import { getStatusColor } from '@/lib/utils';

interface StatusBadgeProps {
  status: 'open' | 'accepted' | 'in_progress' | 'delivered' | 'disputed' | 'completed';
  variant?: 'open' | 'en_route' | 'delivered' | 'disputed';
}

export function StatusBadge({ status, variant }: StatusBadgeProps) {
  const displayStatus = variant || status;
  const displayText = displayStatus.replace('_', ' ').replace('en_route', 'en route');
  
  return (
    <span className={`status-badge ${getStatusColor(status)}`}>
      {displayText}
    </span>
  );
}
