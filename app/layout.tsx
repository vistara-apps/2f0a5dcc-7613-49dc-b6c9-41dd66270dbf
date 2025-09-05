import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'GigaBounty - Decentralized Delivery Marketplace',
  description: 'Your decentralized delivery bounty marketplace on Base',
  keywords: ['delivery', 'bounty', 'decentralized', 'base', 'farcaster'],
  authors: [{ name: 'GigaBounty Team' }],
  openGraph: {
    title: 'GigaBounty',
    description: 'Your decentralized delivery bounty marketplace',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
