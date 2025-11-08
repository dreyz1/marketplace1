import { describe, it, expect, beforeEach } from 'vitest';
import { MockWallet, createMockWallet, mockWallets } from '../lib/mockWallet';

describe('MockWallet', () => {
  let wallet: MockWallet;

  beforeEach(() => {
    wallet = createMockWallet();
  });

  describe('Connection', () => {
    it('should connect successfully', async () => {
      expect(wallet.connected).toBe(false);
      await wallet.connect();
      expect(wallet.connected).toBe(true);
      expect(wallet.address).toBeTruthy();
      expect(wallet.balance).toBeGreaterThan(0);
    });

    it('should disconnect successfully', async () => {
      await wallet.connect();
      expect(wallet.connected).toBe(true);
      await wallet.disconnect();
      expect(wallet.connected).toBe(false);
    });

    it('should emit connect event', async () => {
      let eventData: any = null;
      wallet.on('connect', (data: any) => {
        eventData = data;
      });

      await wallet.connect();
      expect(eventData).toBeTruthy();
      expect(eventData.address).toBe(wallet.address);
    });
  });

  describe('NFT Minting', () => {
    beforeEach(async () => {
      await wallet.connect();
    });

    it('should mint NFT successfully', async () => {
      const initialBalance = wallet.balance;
      const tx = await wallet.mintNFT('Test NFT', 'Test Description', 'https://example.com/image.png');
      
      expect(tx.status).toBe('success');
      expect(tx.type).toBe('mint');
      expect(wallet.balance).toBeLessThan(initialBalance);
    });

    it('should throw error when not connected', async () => {
      await wallet.disconnect();
      await expect(
        wallet.mintNFT('Test', 'Desc', 'url')
      ).rejects.toThrow('Wallet not connected');
    });

    it('should track transaction history', async () => {
      await wallet.mintNFT('NFT 1', 'Desc 1', 'url1');
      await wallet.mintNFT('NFT 2', 'Desc 2', 'url2');
      
      expect(wallet.transactions).toHaveLength(2);
      expect(wallet.transactions[0].type).toBe('mint');
      expect(wallet.transactions[1].type).toBe('mint');
    });
  });

  describe('NFT Buying', () => {
    beforeEach(async () => {
      await wallet.connect();
    });

    it('should buy NFT successfully', async () => {
      const initialBalance = wallet.balance;
      const price = 10;
      const tx = await wallet.buyNFT('nft-123', price);
      
      expect(tx.status).toBe('success');
      expect(tx.type).toBe('buy');
      expect(wallet.balance).toBe(initialBalance - price);
    });

    it('should throw error for insufficient balance', async () => {
      wallet.setBalance(1);
      await expect(
        wallet.buyNFT('nft-123', 100)
      ).rejects.toThrow('Insufficient balance');
    });

    it('should emit balance change event', async () => {
      let newBalance: number | null = null;
      wallet.on('balanceChange', (balance: number) => {
        newBalance = balance;
      });

      await wallet.buyNFT('nft-123', 10);
      expect(newBalance).toBeTruthy();
      expect(newBalance).toBe(wallet.balance);
    });
  });

  describe('NFT Listing', () => {
    beforeEach(async () => {
      await wallet.connect();
    });

    it('should list NFT successfully', async () => {
      const tx = await wallet.listNFT('nft-123', 50);
      
      expect(tx.status).toBe('success');
      expect(tx.type).toBe('list');
      expect(tx.data.price).toBe(50);
    });

    it('should cancel listing successfully', async () => {
      await wallet.listNFT('nft-123', 50);
      const tx = await wallet.cancelListing('nft-123');
      
      expect(tx.status).toBe('success');
      expect(tx.type).toBe('cancel');
    });
  });

  describe('NFT Transfer', () => {
    beforeEach(async () => {
      await wallet.connect();
    });

    it('should transfer NFT successfully', async () => {
      const recipient = '0xabcdef1234567890';
      const initialBalance = wallet.balance;
      const tx = await wallet.transferNFT('nft-123', recipient);
      
      expect(tx.status).toBe('success');
      expect(tx.type).toBe('transfer');
      expect(tx.data.recipient).toBe(recipient);
      expect(wallet.balance).toBeLessThan(initialBalance);
    });
  });

  describe('NFT Burning', () => {
    beforeEach(async () => {
      await wallet.connect();
    });

    it('should burn NFT successfully', async () => {
      const tx = await wallet.burnNFT('nft-123');
      
      expect(tx.status).toBe('success');
      expect(tx.type).toBe('burn');
    });
  });

  describe('Balance Management', () => {
    beforeEach(async () => {
      await wallet.connect();
    });

    it('should add balance', () => {
      const initial = wallet.balance;
      wallet.addBalance(50);
      expect(wallet.balance).toBe(initial + 50);
    });

    it('should set balance', () => {
      wallet.setBalance(200);
      expect(wallet.balance).toBe(200);
    });
  });

  describe('Event Handling', () => {
    it('should register and trigger event listeners', async () => {
      let called = false;
      wallet.on('connect', () => {
        called = true;
      });

      await wallet.connect();
      expect(called).toBe(true);
    });

    it('should remove event listeners', async () => {
      let callCount = 0;
      const callback = () => {
        callCount++;
      };

      wallet.on('connect', callback);
      await wallet.connect();
      expect(callCount).toBe(1);

      wallet.off('connect', callback);
      await wallet.disconnect();
      await wallet.connect();
      expect(callCount).toBe(1); // Should not increase
    });
  });

  describe('Predefined Mock Wallets', () => {
    it('should have rich wallet with high balance', () => {
      expect(mockWallets.rich.balance).toBe(1000);
      expect(mockWallets.rich.address).toBeTruthy();
    });

    it('should have poor wallet with low balance', () => {
      expect(mockWallets.poor.balance).toBe(0.5);
    });

    it('should have empty wallet with zero balance', () => {
      expect(mockWallets.empty.balance).toBe(0);
    });
  });

  describe('Reset Functionality', () => {
    it('should reset wallet state', async () => {
      await wallet.connect();
      await wallet.mintNFT('Test', 'Desc', 'url');
      
      wallet.reset();
      
      expect(wallet.connected).toBe(false);
      expect(wallet.address).toBeNull();
      expect(wallet.balance).toBe(0);
      expect(wallet.transactions).toHaveLength(0);
    });
  });
});
