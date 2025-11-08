import { create } from 'zustand';
import { NFT, ActivityEvent, WalletState } from '@/types/marketplace';

interface MarketplaceStore {
  // Wallet state
  wallet: WalletState;
  setWallet: (wallet: WalletState) => void;
  
  // NFTs
  nfts: NFT[];
  setNfts: (nfts: NFT[]) => void;
  addNft: (nft: NFT) => void;
  updateNft: (id: string, updates: Partial<NFT>) => void;
  removeNft: (id: string) => void;
  
  // Activity feed
  activities: ActivityEvent[];
  addActivity: (activity: ActivityEvent) => void;
  
  // Filters
  filterType: 'all' | 'listed' | 'my-nfts';
  setFilterType: (type: 'all' | 'listed' | 'my-nfts') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  // Admin
  accumulatedFees: number;
  setAccumulatedFees: (fees: number) => void;
}

export const useMarketplaceStore = create<MarketplaceStore>((set) => ({
  wallet: {
    address: null,
    connected: false,
    balance: 0,
  },
  setWallet: (wallet) => set({ wallet }),
  
  nfts: [],
  setNfts: (nfts) => set({ nfts }),
  addNft: (nft) => set((state) => ({ nfts: [nft, ...state.nfts] })),
  updateNft: (id, updates) =>
    set((state) => ({
      nfts: state.nfts.map((nft) => (nft.id === id ? { ...nft, ...updates } : nft)),
    })),
  removeNft: (id) => set((state) => ({ nfts: state.nfts.filter((nft) => nft.id !== id) })),
  
  activities: [],
  addActivity: (activity) =>
    set((state) => ({ activities: [activity, ...state.activities].slice(0, 50) })),
  
  filterType: 'all',
  setFilterType: (type) => set({ filterType: type }),
  searchQuery: '',
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  accumulatedFees: 0,
  setAccumulatedFees: (fees) => set({ accumulatedFees: fees }),
}));
