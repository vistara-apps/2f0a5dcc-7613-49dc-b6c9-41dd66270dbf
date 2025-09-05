'use client';

import { Bounty, User } from '@/lib/types';
import { formatCurrency, getStatusColor, formatDistance } from '@/lib/utils';
import { MapPin, Clock, DollarSign, User as UserIcon } from 'lucide-react';

interface BountyCardProps {
  bounty: Bounty;
  poster?: User;
  courier?: User;
  variant?: 'active' | 'completed';
  onAccept?: (bountyId: string) => void;
  onViewDetails?: (bountyId: string) => void;
  showDistance?: boolean;
  distance?: number;
}

export function BountyCard({
  bounty,
  poster,
  courier,
  variant = 'active',
  onAccept,
  onViewDetails,
  showDistance = false,
  distance,
}: BountyCardProps) {
  const isCompleted = variant === 'completed' || bounty.status === 'completed';
  const canAccept = bounty.status === 'open' && !courier;

  return (
    <div className="glass-card p-4 rounded-lg hover:bg-opacity-15 transition-all duration-200 animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-2">
            <span className={`status-badge ${getStatusColor(bounty.status)}`}>
              {bounty.status.replace('_', ' ')}
            </span>
            {showDistance && distance && (
              <span className="text-sm text-gray-300">
                {formatDistance(distance)} away
              </span>
            )}
          </div>
          <h3 className="text-lg font-semibold text-white mb-1">
            {bounty.itemDescription}
          </h3>
        </div>
        <div className="text-right">
          <div className="flex items-center text-green-400 font-bold text-lg">
            <DollarSign className="w-4 h-4" />
            {formatCurrency(bounty.rewardAmount)}
          </div>
        </div>
      </div>

      {/* Locations */}
      <div className="space-y-2 mb-4">
        <div className="flex items-start space-x-2">
          <MapPin className="w-4 h-4 text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="text-gray-300">Pickup:</p>
            <p className="text-white">{bounty.pickupLocation}</p>
          </div>
        </div>
        <div className="flex items-start space-x-2">
          <MapPin className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
          <div className="text-sm">
            <p className="text-gray-300">Delivery:</p>
            <p className="text-white">{bounty.deliveryLocation}</p>
          </div>
        </div>
      </div>

      {/* User Info */}
      {(poster || courier) && (
        <div className="flex items-center justify-between mb-4">
          {poster && (
            <div className="flex items-center space-x-2">
              <UserIcon className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">
                Posted by {poster.farcasterId || 'Anonymous'}
              </span>
            </div>
          )}
          {courier && (
            <div className="flex items-center space-x-2">
              <UserIcon className="w-4 h-4 text-green-400" />
              <span className="text-sm text-green-300">
                Courier: {courier.farcasterId || 'Anonymous'}
              </span>
            </div>
          )}
        </div>
      )}

      {/* Time */}
      <div className="flex items-center space-x-2 mb-4">
        <Clock className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-300">
          {isCompleted ? 'Completed' : 'Posted'} {bounty.createdAt.toLocaleDateString()}
        </span>
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={() => onViewDetails?.(bounty.bountyId)}
          className="flex-1 btn-secondary text-sm py-2"
        >
          View Details
        </button>
        {canAccept && onAccept && (
          <button
            onClick={() => onAccept(bounty.bountyId)}
            className="flex-1 btn-primary text-sm py-2"
          >
            Accept Bounty
          </button>
        )}
      </div>
    </div>
  );
}
