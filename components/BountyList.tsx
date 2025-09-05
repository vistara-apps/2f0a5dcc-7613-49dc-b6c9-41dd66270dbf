'use client';

import { useState } from 'react';
import { Bounty, User } from '@/lib/types';
import { BountyCard } from './BountyCard';
import { Search, Filter } from 'lucide-react';

interface BountyListProps {
  bounties: Bounty[];
  users: User[];
  onAcceptBounty?: (bountyId: string) => void;
  onViewDetails?: (bountyId: string) => void;
  showSearch?: boolean;
  showFilter?: boolean;
}

export function BountyList({
  bounties,
  users,
  onAcceptBounty,
  onViewDetails,
  showSearch = true,
  showFilter = true,
}: BountyListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredBounties = bounties.filter((bounty) => {
    const matchesSearch = bounty.itemDescription.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bounty.pickupLocation.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bounty.deliveryLocation.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || bounty.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getUserById = (userId: string) => users.find(user => user.userId === userId);

  return (
    <div className="space-y-4">
      {/* Search and Filter */}
      {(showSearch || showFilter) && (
        <div className="glass-card p-4 rounded-lg space-y-3">
          {showSearch && (
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search bounties..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          )}
          
          {showFilter && (
            <div className="flex items-center space-x-2">
              <Filter className="text-gray-400 w-4 h-4" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="input-field text-sm"
              >
                <option value="all">All Status</option>
                <option value="open">Open</option>
                <option value="accepted">Accepted</option>
                <option value="in_progress">In Progress</option>
                <option value="delivered">Delivered</option>
                <option value="completed">Completed</option>
              </select>
            </div>
          )}
        </div>
      )}

      {/* Bounty Cards */}
      <div className="space-y-4">
        {filteredBounties.length === 0 ? (
          <div className="glass-card p-8 rounded-lg text-center">
            <p className="text-gray-300">No bounties found matching your criteria.</p>
          </div>
        ) : (
          filteredBounties.map((bounty) => (
            <BountyCard
              key={bounty.bountyId}
              bounty={bounty}
              poster={getUserById(bounty.posterId)}
              courier={bounty.courierId ? getUserById(bounty.courierId) : undefined}
              variant={bounty.status === 'completed' ? 'completed' : 'active'}
              onAccept={onAcceptBounty}
              onViewDetails={onViewDetails}
            />
          ))
        )}
      </div>
    </div>
  );
}
