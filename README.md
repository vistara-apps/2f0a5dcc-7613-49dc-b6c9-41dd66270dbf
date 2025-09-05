# GigaBounty - Decentralized Delivery Marketplace

A Next.js Base Mini App for posting and fulfilling delivery bounties on the Base blockchain, integrated with Farcaster for social features.

## Features

- **Bounty Posting**: Create delivery requests with pickup/delivery locations and rewards
- **Courier Matching**: Automated matching system for couriers and bounties
- **Smart Contract Escrow**: Secure payments held in escrow until delivery confirmation
- **Reputation System**: Track and display courier ratings and performance
- **Farcaster Integration**: Social features and in-frame interactions
- **Mobile-First Design**: Optimized for mobile devices with beautiful UI

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base L2 with OnchainKit integration
- **Styling**: Tailwind CSS with custom design system
- **Social**: Farcaster integration via MiniKit
- **TypeScript**: Full type safety throughout

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   Copy `.env.local` and update with your API keys:
   ```bash
   NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_api_key_here
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout with providers
│   ├── page.tsx           # Main application page
│   ├── providers.tsx      # MiniKit and OnchainKit providers
│   └── globals.css        # Global styles and design system
├── components/            # Reusable UI components
│   ├── AppShell.tsx       # Main app layout and navigation
│   ├── BountyCard.tsx     # Individual bounty display
│   ├── BountyList.tsx     # List of bounties with filtering
│   ├── CreateBountyForm.tsx # Form for creating new bounties
│   └── ...                # Other components
├── lib/                   # Utilities and types
│   ├── types.ts           # TypeScript type definitions
│   ├── utils.ts           # Utility functions
│   └── mock-data.ts       # Sample data for development
└── public/                # Static assets
```

## Key Components

### AppShell
Main application layout with bottom navigation and header with wallet connection.

### BountyCard
Displays individual bounty information including:
- Item description and reward amount
- Pickup and delivery locations
- Status and user information
- Action buttons for accepting/viewing

### CreateBountyForm
Form for posting new delivery bounties with validation and user-friendly inputs.

### MiniKit Integration
- Uses `MiniKitProvider` for Base blockchain integration
- Implements `useMiniKit` hook for frame interactions
- Supports Farcaster social features

## Design System

The app uses a custom design system with:
- **Colors**: Primary blue/purple gradient theme
- **Glass morphism**: Translucent cards with backdrop blur
- **Responsive**: Mobile-first design with Tailwind CSS
- **Animations**: Smooth transitions and micro-interactions

## Smart Contract Integration

The app is designed to integrate with smart contracts for:
- Escrow functionality for secure payments
- Reputation tracking and management
- Dispute resolution mechanisms

## Development

### Adding New Features

1. Define types in `lib/types.ts`
2. Create components in `components/`
3. Add mock data in `lib/mock-data.ts`
4. Implement in main page or create new routes

### Styling Guidelines

- Use the predefined CSS classes in `globals.css`
- Follow the glass morphism design pattern
- Ensure mobile-first responsive design
- Use the established color palette and spacing

## Deployment

The app is ready for deployment on Vercel or similar platforms:

```bash
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

MIT License - see LICENSE file for details
