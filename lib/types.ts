export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress: string;
  reputationScore: number;
  isCourier: boolean;
  createdAt: Date;
}

export interface Bounty {
  bountyId: string;
  posterId: string;
  courierId?: string;
  pickupLocation: string;
  deliveryLocation: string;
  itemDescription: string;
  rewardAmount: number;
  status: 'open' | 'accepted' | 'in_progress' | 'delivered' | 'disputed' | 'completed';
  createdAt: Date;
  updatedAt: Date;
  escrowContractAddress?: string;
  pickupCoords?: { lat: number; lng: number };
  deliveryCoords?: { lat: number; lng: number };
}

export interface Reputation {
  reputationId: string;
  userId: string;
  relatedBountyId: string;
  rating: number;
  comment: string;
  createdAt: Date;
}

export interface CourierBid {
  bidId: string;
  bountyId: string;
  courierId: string;
  bidAmount: number;
  message?: string;
  createdAt: Date;
}
