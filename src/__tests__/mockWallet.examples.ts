/**
 * Mock Wallet Testing Examples
 * 
 * This file demonstrates various ways to use the MockWallet for testing
 */

import { createMockWallet, mockWallets, MockWallet } from '@/lib/mockWallet';

// Example 1: Basic wallet connection test
export async function testBasicConnection() {
  const wallet = createMockWallet();
  
  console.log('Before connect:', wallet.connected); // false
  await wallet.connect();
  console.log('After connect:', wallet.connected); // true
  console.log('Address:', wallet.address);
  console.log('Balance:', wallet.balance);
}

// Example 2: Testing NFT minting
export async function testNFTMinting() {
  const wallet = createMockWallet({ balance: 100 });
  await wallet.connect();
  
  const tx = await wallet.mintNFT(
    'My Test NFT',
    'This is a test NFT',
    'https://example.com/nft.png'
  );
  
  console.log('Mint transaction:', tx);
  console.log('New balance:', wallet.balance);
  console.log('Transaction history:', wallet.transactions);
}

// Example 3: Testing NFT purchase with insufficient funds
export async function testInsufficientFunds() {
  const wallet = mockWallets.poor; // Has only 0.5 SUI
  await wallet.connect();
  
  try {
    await wallet.buyNFT('nft-123', 100); // Try to buy expensive NFT
  } catch (error) {
    console.log('Expected error:', error); // "Insufficient balance"
  }
}

// Example 4: Testing event listeners
export async function testEventListeners() {
  const wallet = createMockWallet();
  
  // Listen for connection
  wallet.on('connect', (data) => {
    console.log('Wallet connected:', data);
  });
  
  // Listen for transactions
  wallet.on('transaction', (tx) => {
    console.log('New transaction:', tx);
  });
  
  // Listen for balance changes
  wallet.on('balanceChange', (balance) => {
    console.log('Balance updated:', balance);
  });
  
  await wallet.connect();
  await wallet.mintNFT('Test', 'Description', 'url');
}

// Example 5: Testing multiple transactions
export async function testMultipleTransactions() {
  const wallet = createMockWallet({ balance: 1000 });
  await wallet.connect();
  
  // Mint an NFT
  await wallet.mintNFT('NFT 1', 'First NFT', 'url1');
  
  // List it for sale
  await wallet.listNFT('nft-1', 50);
  
  // Transfer another NFT
  await wallet.transferNFT('nft-2', '0xrecipient123');
  
  // Burn an NFT
  await wallet.burnNFT('nft-3');
  
  console.log('All transactions:', wallet.transactions);
  console.log('Final balance:', wallet.balance);
}

// Example 6: Using predefined wallets
export async function testPredefinedWallets() {
  // Rich wallet for testing expensive operations
  await mockWallets.rich.connect();
  console.log('Rich wallet balance:', mockWallets.rich.balance); // 1000
  
  // Poor wallet for testing insufficient funds
  await mockWallets.poor.connect();
  console.log('Poor wallet balance:', mockWallets.poor.balance); // 0.5
  
  // Empty wallet for testing zero balance scenarios
  await mockWallets.empty.connect();
  console.log('Empty wallet balance:', mockWallets.empty.balance); // 0
}

// Example 7: Testing wallet reset
export async function testWalletReset() {
  const wallet = createMockWallet();
  await wallet.connect();
  await wallet.mintNFT('Test', 'Desc', 'url');
  
  console.log('Before reset:', {
    connected: wallet.connected,
    transactions: wallet.transactions.length
  });
  
  wallet.reset();
  
  console.log('After reset:', {
    connected: wallet.connected,
    transactions: wallet.transactions.length
  });
}

// Example 8: Testing balance manipulation
export async function testBalanceManipulation() {
  const wallet = createMockWallet();
  await wallet.connect();
  
  console.log('Initial balance:', wallet.balance);
  
  wallet.addBalance(50);
  console.log('After adding 50:', wallet.balance);
  
  wallet.setBalance(200);
  console.log('After setting to 200:', wallet.balance);
}

// Example 9: Integration test scenario
export async function testFullMarketplaceFlow() {
  const seller = createMockWallet({ balance: 100 });
  const buyer = createMockWallet({ balance: 200 });
  
  await seller.connect();
  await buyer.connect();
  
  // Seller mints NFT
  const mintTx = await seller.mintNFT('Cool NFT', 'Very cool', 'url');
  console.log('NFT minted:', mintTx);
  
  // Seller lists NFT
  const listTx = await seller.listNFT('nft-1', 50);
  console.log('NFT listed:', listTx);
  
  // Buyer purchases NFT
  const buyTx = await buyer.buyNFT('nft-1', 50);
  console.log('NFT purchased:', buyTx);
  
  console.log('Seller final balance:', seller.balance);
  console.log('Buyer final balance:', buyer.balance);
}

// Example 10: Component testing helper
export function createTestWallet(overrides?: {
  address?: string;
  balance?: number;
  connected?: boolean;
}) {
  const wallet = createMockWallet({
    address: overrides?.address,
    balance: overrides?.balance ?? 100,
    autoConnect: overrides?.connected ?? false,
  });
  
  return wallet;
}

// Run all examples
export async function runAllExamples() {
  console.log('=== Example 1: Basic Connection ===');
  await testBasicConnection();
  
  console.log('\n=== Example 2: NFT Minting ===');
  await testNFTMinting();
  
  console.log('\n=== Example 3: Insufficient Funds ===');
  await testInsufficientFunds();
  
  console.log('\n=== Example 4: Event Listeners ===');
  await testEventListeners();
  
  console.log('\n=== Example 5: Multiple Transactions ===');
  await testMultipleTransactions();
  
  console.log('\n=== Example 6: Predefined Wallets ===');
  await testPredefinedWallets();
  
  console.log('\n=== Example 7: Wallet Reset ===');
  await testWalletReset();
  
  console.log('\n=== Example 8: Balance Manipulation ===');
  await testBalanceManipulation();
  
  console.log('\n=== Example 9: Full Marketplace Flow ===');
  await testFullMarketplaceFlow();
}
