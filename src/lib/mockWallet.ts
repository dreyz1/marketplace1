/**
 * Mock Wallet for Unit Testing
 * Simulates SUI wallet functionality without requiring actual blockchain connection
 */

export interface MockWalletConfig {
  address?: string;
  balance?: number;
  autoConnect?: boolean;
}

export interface MockTransaction {
  id: string;
  type: 'mint' | 'buy' | 'sell' | 'transfer' | 'burn' | 'list' | 'cancel';
  status: 'pending' | 'success' | 'failed';
  timestamp: number;
  data: any;
}

export class MockWallet {
  private _address: string | null = null;
  private _balance: number = 0;
  private _connected: boolean = false;
  private _transactions: MockTransaction[] = [];
  private _listeners: Map<string, Function[]> = new Map();

  constructor(config: MockWalletConfig = {}) {
    if (config.address) {
      this._address = config.address;
    }
    if (config.balance !== undefined) {
      this._balance = config.balance;
    }
    if (config.autoConnect) {
      this.connect();
    }
  }

  // Connection methods
  async connect(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        if (!this._address) {
          this._address = this.generateMockAddress();
        }
        this._connected = true;
        this._balance = this._balance || 100.0;
        this.emit('connect', { address: this._address, balance: this._balance });
        resolve();
      }, 100);
    });
  }

  async disconnect(): Promise<void> {
    return new Promise((resolve) => {
      setTimeout(() => {
        this._connected = false;
        this.emit('disconnect');
        resolve();
      }, 50);
    });
  }

  // Getters
  get address(): string | null {
    return this._address;
  }

  get balance(): number {
    return this._balance;
  }

  get connected(): boolean {
    return this._connected;
  }

  get transactions(): MockTransaction[] {
    return [...this._transactions];
  }

  // Transaction methods
  async mintNFT(name: string, description: string, imageUrl: string): Promise<MockTransaction> {
    this.ensureConnected();
    
    const transaction: MockTransaction = {
      id: this.generateTransactionId(),
      type: 'mint',
      status: 'pending',
      timestamp: Date.now(),
      data: { name, description, imageUrl }
    };

    this._transactions.push(transaction);
    this.emit('transaction', transaction);

    return new Promise((resolve) => {
      setTimeout(() => {
        transaction.status = 'success';
        this._balance -= 0.1; // Mint fee
        this.emit('transactionComplete', transaction);
        resolve(transaction);
      }, 500);
    });
  }

  async buyNFT(nftId: string, price: number): Promise<MockTransaction> {
    this.ensureConnected();
    
    if (this._balance < price) {
      throw new Error('Insufficient balance');
    }

    const transaction: MockTransaction = {
      id: this.generateTransactionId(),
      type: 'buy',
      status: 'pending',
      timestamp: Date.now(),
      data: { nftId, price }
    };

    this._transactions.push(transaction);
    this.emit('transaction', transaction);

    return new Promise((resolve) => {
      setTimeout(() => {
        transaction.status = 'success';
        this._balance -= price;
        this.emit('transactionComplete', transaction);
        this.emit('balanceChange', this._balance);
        resolve(transaction);
      }, 500);
    });
  }

  async listNFT(nftId: string, price: number): Promise<MockTransaction> {
    this.ensureConnected();

    const transaction: MockTransaction = {
      id: this.generateTransactionId(),
      type: 'list',
      status: 'pending',
      timestamp: Date.now(),
      data: { nftId, price }
    };

    this._transactions.push(transaction);
    this.emit('transaction', transaction);

    return new Promise((resolve) => {
      setTimeout(() => {
        transaction.status = 'success';
        this.emit('transactionComplete', transaction);
        resolve(transaction);
      }, 300);
    });
  }

  async transferNFT(nftId: string, recipient: string): Promise<MockTransaction> {
    this.ensureConnected();

    const transaction: MockTransaction = {
      id: this.generateTransactionId(),
      type: 'transfer',
      status: 'pending',
      timestamp: Date.now(),
      data: { nftId, recipient }
    };

    this._transactions.push(transaction);
    this.emit('transaction', transaction);

    return new Promise((resolve) => {
      setTimeout(() => {
        transaction.status = 'success';
        this._balance -= 0.01; // Transfer fee
        this.emit('transactionComplete', transaction);
        resolve(transaction);
      }, 400);
    });
  }

  async burnNFT(nftId: string): Promise<MockTransaction> {
    this.ensureConnected();

    const transaction: MockTransaction = {
      id: this.generateTransactionId(),
      type: 'burn',
      status: 'pending',
      timestamp: Date.now(),
      data: { nftId }
    };

    this._transactions.push(transaction);
    this.emit('transaction', transaction);

    return new Promise((resolve) => {
      setTimeout(() => {
        transaction.status = 'success';
        this.emit('transactionComplete', transaction);
        resolve(transaction);
      }, 300);
    });
  }

  async cancelListing(nftId: string): Promise<MockTransaction> {
    this.ensureConnected();

    const transaction: MockTransaction = {
      id: this.generateTransactionId(),
      type: 'cancel',
      status: 'pending',
      timestamp: Date.now(),
      data: { nftId }
    };

    this._transactions.push(transaction);
    this.emit('transaction', transaction);

    return new Promise((resolve) => {
      setTimeout(() => {
        transaction.status = 'success';
        this.emit('transactionComplete', transaction);
        resolve(transaction);
      }, 200);
    });
  }

  // Balance management
  addBalance(amount: number): void {
    this._balance += amount;
    this.emit('balanceChange', this._balance);
  }

  setBalance(amount: number): void {
    this._balance = amount;
    this.emit('balanceChange', this._balance);
  }

  // Event handling
  on(event: string, callback: Function): void {
    if (!this._listeners.has(event)) {
      this._listeners.set(event, []);
    }
    this._listeners.get(event)!.push(callback);
  }

  off(event: string, callback: Function): void {
    const listeners = this._listeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }

  private emit(event: string, data?: any): void {
    const listeners = this._listeners.get(event);
    if (listeners) {
      listeners.forEach(callback => callback(data));
    }
  }

  // Utility methods
  private ensureConnected(): void {
    if (!this._connected) {
      throw new Error('Wallet not connected');
    }
  }

  private generateMockAddress(): string {
    const chars = '0123456789abcdef';
    let address = '0x';
    for (let i = 0; i < 40; i++) {
      address += chars[Math.floor(Math.random() * chars.length)];
    }
    return address;
  }

  private generateTransactionId(): string {
    return `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  // Test utilities
  reset(): void {
    this._address = null;
    this._balance = 0;
    this._connected = false;
    this._transactions = [];
    this._listeners.clear();
  }

  simulateTransactionFailure(shouldFail: boolean = true): void {
    // This can be used to test error handling
    if (shouldFail && this._transactions.length > 0) {
      const lastTx = this._transactions[this._transactions.length - 1];
      lastTx.status = 'failed';
      this.emit('transactionFailed', lastTx);
    }
  }
}

// Factory function for creating mock wallets
export function createMockWallet(config?: MockWalletConfig): MockWallet {
  return new MockWallet(config);
}

// Predefined mock wallets for testing
export const mockWallets = {
  rich: createMockWallet({
    address: '0x1234567890abcdef1234567890abcdef12345678',
    balance: 1000.0,
  }),
  
  poor: createMockWallet({
    address: '0xabcdef1234567890abcdef1234567890abcdef12',
    balance: 0.5,
  }),
  
  empty: createMockWallet({
    address: '0x9876543210fedcba9876543210fedcba98765432',
    balance: 0,
  }),
  
  default: createMockWallet({
    address: '0x1111222233334444555566667777888899990000',
    balance: 100.0,
  }),
};
