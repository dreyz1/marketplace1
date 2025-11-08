import { SuiClient, getFullnodeUrl } from '@mysten/sui.js/client';

export const suiClient = new SuiClient({ url: getFullnodeUrl('testnet') });

// Marketplace configuration
export const MARKETPLACE_CONFIG = {
  PACKAGE_ID: '0x2', // Replace with actual package ID after deployment
  MODULE_NAME: 'nft_marketplace',
  FEE_PERCENTAGE: 2,
};
