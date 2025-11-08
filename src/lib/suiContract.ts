import { Transaction } from '@mysten/sui/transactions';

// Contract Configuration
// TODO: Replace these with your deployed contract addresses after deployment
export const PACKAGE_ID = import.meta.env.VITE_PACKAGE_ID || '0x0';
export const MARKETPLACE_ID = import.meta.env.VITE_MARKETPLACE_ID || '0x0';
export const ADMIN_CAP_ID = import.meta.env.VITE_ADMIN_CAP_ID || '0x0';

// Check if contracts are deployed
export const isContractDeployed = () => {
  return PACKAGE_ID !== '0x0' && MARKETPLACE_ID !== '0x0';
};

/**
 * Mint a new NFT
 * @param name - NFT name
 * @param description - NFT description
 * @param imageUrl - NFT image URL
 * @returns Transaction block
 */
export function mintNFT(name: string, description: string, imageUrl: string): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::mint`,
    arguments: [
      tx.pure.string(name),
      tx.pure.string(description),
      tx.pure.string(imageUrl),
    ],
  });

  return tx;
}

/**
 * List NFT for sale
 * @param nftId - NFT object ID
 * @param marketplaceId - Marketplace object ID
 * @param price - Listing price in MIST (1 SUI = 1,000,000,000 MIST)
 * @returns Transaction block
 */
export function listNFT(nftId: string, marketplaceId: string, price: number): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  const priceInMist = Math.floor(price * 1_000_000_000);
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::list_nft`,
    arguments: [
      tx.object(nftId),
      tx.object(marketplaceId),
      tx.pure.u64(priceInMist),
    ],
  });

  return tx;
}

/**
 * Buy an NFT
 * @param nftId - NFT object ID
 * @param marketplaceId - Marketplace object ID
 * @param price - Purchase price in SUI
 * @returns Transaction block
 */
export function buyNFT(nftId: string, marketplaceId: string, price: number): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  const priceInMist = Math.floor(price * 1_000_000_000);
  
  // Split coin for payment
  const [coin] = tx.splitCoins(tx.gas, [tx.pure.u64(priceInMist)]);
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::buy_nft`,
    arguments: [
      tx.object(nftId),
      tx.object(marketplaceId),
      coin,
    ],
  });

  return tx;
}

/**
 * Cancel NFT listing
 * @param nftId - NFT object ID
 * @param marketplaceId - Marketplace object ID
 * @returns Transaction block
 */
export function cancelListing(nftId: string, marketplaceId: string): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::cancel_listing`,
    arguments: [
      tx.object(nftId),
      tx.object(marketplaceId),
    ],
  });

  return tx;
}

/**
 * Transfer NFT to another address
 * @param nftId - NFT object ID
 * @param recipient - Recipient address
 * @returns Transaction block
 */
export function transferNFT(nftId: string, recipient: string): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::transfer_nft`,
    arguments: [
      tx.object(nftId),
      tx.pure.address(recipient),
    ],
  });

  return tx;
}

/**
 * Burn/destroy an NFT
 * @param nftId - NFT object ID
 * @returns Transaction block
 */
export function burnNFT(nftId: string): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::burn`,
    arguments: [
      tx.object(nftId),
    ],
  });

  return tx;
}

/**
 * Update NFT description
 * @param nftId - NFT object ID
 * @param newDescription - New description
 * @returns Transaction block
 */
export function updateDescription(nftId: string, newDescription: string): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::update_description`,
    arguments: [
      tx.object(nftId),
      tx.pure.string(newDescription),
    ],
  });

  return tx;
}

/**
 * Withdraw marketplace fees (Admin only)
 * @param marketplaceId - Marketplace object ID
 * @param adminCapId - Admin capability object ID
 * @returns Transaction block
 */
export function withdrawFees(marketplaceId: string, adminCapId: string): Transaction | null {
  if (!isContractDeployed()) {
    console.warn('Contract not deployed. Please deploy the contract first.');
    return null;
  }

  const tx = new Transaction();
  
  tx.moveCall({
    target: `${PACKAGE_ID}::simple_nft::withdraw_fees`,
    arguments: [
      tx.object(marketplaceId),
      tx.object(adminCapId),
    ],
  });

  return tx;
}

/**
 * Helper function to convert SUI to MIST
 * @param sui - Amount in SUI
 * @returns Amount in MIST
 */
export function suiToMist(sui: number): number {
  return Math.floor(sui * 1_000_000_000);
}

/**
 * Helper function to convert MIST to SUI
 * @param mist - Amount in MIST
 * @returns Amount in SUI
 */
export function mistToSui(mist: number): number {
  return mist / 1_000_000_000;
}