# SUI NFT Marketplace

A comprehensive NFT marketplace built on the SUI blockchain with minting, trading, and management capabilities. Features a Magic Eden-inspired interface with real-time activity tracking and automated fee collection.

![Marketplace Preview](public/hero-image.png)

## 🌟 Features

### Core Functionality
- **NFT Creation & Minting** - Create unique NFTs with custom metadata (name, description, image)
- **Marketplace Trading** - List, buy, and sell NFTs with SUI tokens
- **NFT Management** - Transfer, burn, and update NFT descriptions
- **Fee System** - Automatic 2% marketplace fee on all sales
- **Admin Dashboard** - Fee withdrawal interface for marketplace administrators

### User Interface
- **Magic Eden-Inspired Design** - Modern, clean interface with dark theme
- **Advanced Filters** - Filter by status, price range, and sort options
- **Real-time Stats** - Floor price, volume, and collection statistics
- **Activity Feed** - Live marketplace events and transaction history
- **Responsive Layout** - Works seamlessly on desktop and mobile
- **Wallet Integration** - Connect with SUI wallet extensions

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- SUI Wallet extension (Sui Wallet, Suiet, or Ethos)
- SUI CLI (for contract deployment)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd sui-nft-marketplace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

4. **Deploy smart contract** (see [DEPLOYMENT.md](./DEPLOYMENT.md))
   ```bash
   sui client publish --gas-budget 100000000
   ```

5. **Update `.env` with your contract addresses**
   ```env
   VITE_PACKAGE_ID=0xYOUR_PACKAGE_ID
   VITE_MARKETPLACE_ID=0xYOUR_MARKETPLACE_ID
   VITE_ADMIN_CAP_ID=0xYOUR_ADMIN_CAP_ID
   ```

6. **Start development server**
   ```bash
   npm run dev
   ```

7. **Open in browser**
   ```
   http://localhost:5173
   ```

## 📖 Documentation

### Smart Contract Deployment
See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Project Structure
```
sui-nft-marketplace/
├── src/
│   ├── components/
│   │   ├── marketplace/      # Marketplace components
│   │   │   ├── NFTCard.tsx
│   │   │   ├── MintNFTDialog.tsx
│   │   │   ├── BuyNFTDialog.tsx
│   │   │   └── ...
│   │   └── ui/               # Reusable UI components (shadcn)
│   ├── pages/
│   │   ├── LandingPage.tsx   # Marketing landing page
│   │   └── MarketplacePage.tsx # Main marketplace
│   ├── lib/
│   │   ├── suiClient.ts      # SUI client configuration
│   │   ├── suiContract.ts    # Smart contract interactions
│   │   └── mockWallet.ts     # Mock wallet for testing
│   ├── store/
│   │   └── marketplaceStore.ts # Zustand state management
│   ├── types/
│   │   └── marketplace.ts    # TypeScript types
│   └── hooks/
│       └── useMockWallet.ts  # Mock wallet hook
├── simple_nft.move           # Smart contract
├── Move.toml                 # Move package config
└── DEPLOYMENT.md             # Deployment guide
```

## 🎨 Features in Detail

### NFT Minting
- Upload metadata (name, description, image URL)
- Support for IPFS, Arweave, or any public image URL
- Real-time preview before minting
- Transaction confirmation with gas estimation

### Marketplace Trading
- **List NFTs** - Set custom prices in SUI
- **Buy NFTs** - Instant purchase with wallet confirmation
- **Cancel Listings** - Remove NFTs from marketplace
- **2% Fee** - Automatic marketplace fee on sales

### NFT Management
- **Transfer** - Send NFTs to any SUI address
- **Burn** - Permanently destroy NFTs
- **Update** - Modify NFT descriptions
- **View Details** - Full NFT information modal

### Advanced Features
- **Search & Filter** - Find NFTs by name, description, price
- **Sort Options** - Recent, oldest, price (low/high)
- **Grid Views** - Large or small grid layouts
- **Activity Feed** - Real-time marketplace events
- **Statistics** - Floor price, volume, sales tracking

## 🔧 Technology Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** Tailwind CSS + shadcn/ui
- **Blockchain:** SUI Move
- **State Management:** Zustand
- **Wallet:** @mysten/dapp-kit
- **UI Components:** Radix UI primitives

## 🧪 Testing

### Mock Wallet
The project includes a comprehensive mock wallet system for testing without blockchain:

```typescript
import { createMockWallet, mockWallets } from '@/lib/mockWallet';

// Create custom wallet
const wallet = createMockWallet({ balance: 100 });
await wallet.connect();
await wallet.mintNFT('Test NFT', 'Description', 'url');

// Use predefined wallets
await mockWallets.rich.connect(); // 1000 SUI
await mockWallets.poor.connect(); // 0.5 SUI
```

### Run Tests
```bash
npm run test
```

## 🌐 Networks

### Testnet (Development)
- RPC: https://fullnode.testnet.sui.io:443
- Explorer: https://suiexplorer.com/?network=testnet
- Faucet: Discord #testnet-faucet

### Mainnet (Production)
- RPC: https://fullnode.mainnet.sui.io:443
- Explorer: https://suiexplorer.com/?network=mainnet

## 📝 Smart Contract Functions

```move
// Mint new NFT
public entry fun mint(name: String, description: String, image_url: String, ctx: &mut TxContext)

// List NFT for sale
public entry fun list_nft(nft: NFT, marketplace: &mut Marketplace, price: u64, ctx: &mut TxContext)

// Buy listed NFT
public entry fun buy_nft(nft: NFT, marketplace: &mut Marketplace, payment: Coin<SUI>, ctx: &mut TxContext)

// Cancel listing
public entry fun cancel_listing(nft: NFT, marketplace: &mut Marketplace, ctx: &mut TxContext)

// Transfer NFT
public entry fun transfer_nft(nft: NFT, recipient: address, ctx: &mut TxContext)

// Burn NFT
public entry fun burn(nft: NFT, ctx: &mut TxContext)

// Update description
public entry fun update_description(nft: &mut NFT, new_description: String, ctx: &mut TxContext)

// Withdraw fees (admin only)
public entry fun withdraw_fees(marketplace: &mut Marketplace, admin_cap: &AdminCap, ctx: &mut TxContext)
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🔗 Links

- [SUI Documentation](https://docs.sui.io)
- [SUI Discord](https://discord.gg/sui)
- [Move Language](https://move-language.github.io/move/)
- [Magic Eden](https://magiceden.io) - Design inspiration

## 🙏 Acknowledgments

- SUI Foundation for the blockchain infrastructure
- Magic Eden for design inspiration
- shadcn/ui for beautiful UI components
- The SUI developer community

## 📞 Support

For questions and support:
- Open an issue on GitHub
- Join the SUI Discord community
- Check the [DEPLOYMENT.md](./DEPLOYMENT.md) guide

---

**Built with ❤️ on SUI Blockchain**