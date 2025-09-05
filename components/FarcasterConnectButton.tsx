'use client';

import { useState } from 'react';
import { BaseButtonLink } from './BaseButtonLink';
import { useMiniKit } from '@coinbase/onchainkit/minikit';

interface FarcasterConnectButtonProps {
  variant?: 'default';
  onConnect?: (userData: any) => void;
}

export function FarcasterConnectButton({ 
  variant = 'default', 
  onConnect 
}: FarcasterConnectButtonProps) {
  const [isConnecting, setIsConnecting] = useState(false);
  const { setFrameReady } = useMiniKit();

  const handleConnect = async () => {
    setIsConnecting(true);
    try {
      // Initialize frame
      setFrameReady();
      
      // Mock connection for demo
      const mockUserData = {
        fid: '12345',
        username: 'demo.user',
        displayName: 'Demo User',
        pfpUrl: '',
      };
      
      onConnect?.(mockUserData);
    } catch (error) {
      console.error('Failed to connect to Farcaster:', error);
    } finally {
      setIsConnecting(false);
    }
  };

  return (
    <BaseButtonLink
      variant="primary"
      onClick={handleConnect}
      disabled={isConnecting}
    >
      {isConnecting ? 'Connecting...' : 'Connect Farcaster'}
    </BaseButtonLink>
  );
}
