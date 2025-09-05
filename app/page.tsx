'use client';

import { useState, useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { BountyList } from '@/components/BountyList';
import { CreateBountyForm } from '@/components/CreateBountyForm';
import { CourierProfilePreview } from '@/components/CourierProfilePreview';
import { mockBounties, mockUsers } from '@/lib/mock-data';
import { useMiniKit } from '@coinbase/onchainkit/minikit';
import { MapPin, TrendingUp, Users, Package } from 'lucide-react';

type TabType = 'bounties' | 'map' | 'profile' | 'create';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState<TabType>('bounties');
  const [bounties, setBounties] = useState(mockBounties);
  const [users] = useState(mockUsers);
  const { setFrameReady } = useMiniKit();

  useEffect(() => {
    setFrameReady();
  }, [setFrameReady]);

  const handleAcceptBounty = (bountyId: string) => {
    setBounties(prev => 
      prev.map(bounty => 
        bounty.bountyId === bountyId 
          ? { ...bounty, status: 'accepted' as const, courierId: '2' }
          : bounty
      )
    );
  };

  const handleCreateBounty = (formData: any) => {
    const newBounty = {
      bountyId: Date.now().toString(),
      posterId: '1',
      pickupLocation: formData.pickupLocation,
      deliveryLocation: formData.deliveryLocation,
      itemDescription: formData.itemDescription,
      rewardAmount: parseFloat(formData.rewardAmount),
      status: 'open' as const,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setBounties(prev => [newBounty, ...prev]);
    setActiveTab('bounties');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'bounties':
        return (
          <div className="space-y-6">
            {/* Stats Overview */}
            <div className="grid grid-cols-2 gap-4">
              <div className="glass-card p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Package className="w-8 h-8 text-blue-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{bounties.filter(b => b.status === 'open').length}</p>
                    <p className="text-sm text-gray-300">Open Bounties</p>
                  </div>
                </div>
              </div>
              <div className="glass-card p-4 rounded-lg">
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-8 h-8 text-green-400" />
                  <div>
                    <p className="text-2xl font-bold text-white">{bounties.filter(b => b.status === 'completed').length}</p>
                    <p className="text-sm text-gray-300">Completed</p>
                  </div>
                </div>
              </div>
            </div>

            <BountyList
              bounties={bounties}
              users={users}
              onAcceptBounty={handleAcceptBounty}
              onViewDetails={(id) => console.log('View details:', id)}
            />
          </div>
        );

      case 'map':
        return (
          <div className="space-y-4">
            <div className="glass-card p-6 rounded-lg text-center">
              <MapPin className="w-16 h-16 text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Interactive Map</h3>
              <p className="text-gray-300 mb-4">
                View nearby bounties and couriers on an interactive map
              </p>
              <p className="text-sm text-gray-400">
                Map integration coming soon with real-time location tracking
              </p>
            </div>
            
            {/* Nearby Bounties */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Nearby Bounties</h4>
              <BountyList
                bounties={bounties.filter(b => b.status === 'open').slice(0, 3)}
                users={users}
                onAcceptBounty={handleAcceptBounty}
                showSearch={false}
                showFilter={false}
              />
            </div>
          </div>
        );

      case 'create':
        return (
          <CreateBountyForm
            onSubmit={handleCreateBounty}
            onCancel={() => setActiveTab('bounties')}
          />
        );

      case 'profile':
        return (
          <div className="space-y-6">
            {/* User Stats */}
            <div className="glass-card p-6 rounded-lg">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-2xl">A</span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">alice.eth</h3>
                  <p className="text-gray-300">Member since Jan 2024</p>
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">4</p>
                  <p className="text-sm text-gray-300">Bounties Posted</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">2</p>
                  <p className="text-sm text-gray-300">Completed</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-white">4.8</p>
                  <p className="text-sm text-gray-300">Rating</p>
                </div>
              </div>
            </div>

            {/* Top Couriers */}
            <div>
              <h4 className="text-lg font-semibold text-white mb-3">Top Couriers</h4>
              <div className="space-y-3">
                {users.filter(u => u.isCourier).map(courier => (
                  <CourierProfilePreview
                    key={courier.userId}
                    courier={courier}
                    completedDeliveries={Math.floor(Math.random() * 50) + 10}
                    averageTime={`${Math.floor(Math.random() * 30) + 15} min`}
                  />
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}
