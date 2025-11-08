export interface NFT {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  owner: string;
  creator: string;
  isListed: boolean;
  price?: number;
  createdAt: number;
}

export interface MarketplaceListing {
  nftId: string;
  seller: string;
  price: number;
  listedAt: number;
}

export interface ActivityEvent {
  id: string;
  type: 'mint' | 'list' | 'sale' | 'transfer' | 'burn' | 'cancel' | 'update';
  nftId: string;
  nftName: string;
  from?: string;
  to?: string;
  price?: number;
  timestamp: number;
  txHash: string;
}

export interface WalletState {
  address: string | null;
  connected: boolean;
  balance: number;
}
