'use client';

import { User } from '@/lib/types';
import { Star, MapPin, Package, Clock } from 'lucide-react';
import { truncateAddress } from '@/lib/utils';

interface CourierProfilePreviewProps {
  courier: User;
  variant?: 'withRating';
  completedDeliveries?: number;
  averageTime?: string;
  onViewProfile?: (userId: string) => void;
}

export function CourierProfilePreview({
  courier,
  variant = 'withRating',
  completedDeliveries = 0,
  averageTime = '30 min',
  onViewProfile,
}: CourierProfilePreviewProps) {
  const showRating = variant === 'withRating';

  return (
    <div className="glass-card p-4 rounded-lg hover:bg-opacity-15 transition-all duration-200 cursor-pointer"
         onClick={() => onViewProfile?.(courier.userId)}>
      {/* Header */}
      <div className="flex items-center space-x-3 mb-3">
        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-blue-500 rounded-full flex items-center justify-center">
          <span className="text-white font-bold text-lg">
            {courier.farcasterId?.charAt(0).toUpperCase() || 'A'}
          </span>
        </div>
        <div className="flex-1">
          <h3 className="text-white font-semibold">
            {courier.farcasterId || 'Anonymous Courier'}
          </h3>
          <p className="text-gray-300 text-sm">
            {truncateAddress(courier.walletAddress)}
          </p>
        </div>
        {courier.isCourier && (
          <div className="bg-green-500 bg-opacity-20 text-green-300 px-2 py-1 rounded-full text-xs font-medium border border-green-500 border-opacity-30">
            Verified
          </div>
        )}
      </div>

      {/* Rating */}
      {showRating && (
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-white font-medium">{courier.reputationScore.toFixed(1)}</span>
          </div>
          <span className="text-gray-300 text-sm">
            ({completedDeliveries} deliveries)
          </span>
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center space-x-2">
          <Package className="w-4 h-4 text-blue-400" />
          <div>
            <p className="text-xs text-gray-300">Completed</p>
            <p className="text-white font-medium">{completedDeliveries}</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-purple-400" />
          <div>
            <p className="text-xs text-gray-300">Avg Time</p>
            <p className="text-white font-medium">{averageTime}</p>
          </div>
        </div>
      </div>

      {/* Member Since */}
      <div className="mt-3 pt-3 border-t border-white border-opacity-10">
        <p className="text-xs text-gray-300">
          Member since {courier.createdAt.toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
