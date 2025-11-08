import { useState, useEffect, useCallback } from 'react';
import { MockWallet, createMockWallet, MockTransaction } from '@/lib/mockWallet';

interface UseMockWalletReturn {
  wallet: MockWallet | null;
  address: string | null;
  balance: number;
  connected: boolean;
  transactions: MockTransaction[];
  connect: () => Promise<void>;
  disconnect: () => Promise<void>;
  mintNFT: (name: string, description: string, imageUrl: string) => Promise<MockTransaction>;
  buyNFT: (nftId: string, price: number) => Promise<MockTransaction>;
  listNFT: (nftId: string, price: number) => Promise<MockTransaction>;
  transferNFT: (nftId: string, recipient: string) => Promise<MockTransaction>;
  burnNFT: (nftId: string) => Promise<MockTransaction>;
  cancelListing: (nftId: string) => Promise<MockTransaction>;
  addBalance: (amount: number) => void;
  setBalance: (amount: number) => void;
}

export function useMockWallet(): UseMockWalletReturn {
  const [wallet] = useState<MockWallet>(() => createMockWallet());
  const [address, setAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState<number>(0);
  const [connected, setConnected] = useState<boolean>(false);
  const [transactions, setTransactions] = useState<MockTransaction[]>([]);

  useEffect(() => {
    // Set up event listeners
    const handleConnect = (data: any) => {
      setAddress(data.address);
      setBalance(data.balance);
      setConnected(true);
    };

    const handleDisconnect = () => {
      setConnected(false);
    };

    const handleBalanceChange = (newBalance: number) => {
      setBalance(newBalance);
    };

    const handleTransaction = (tx: MockTransaction) => {
      setTransactions(prev => [...prev, tx]);
    };

    const handleTransactionComplete = (tx: MockTransaction) => {
      setTransactions(prev => 
        prev.map(t => t.id === tx.id ? tx : t)
      );
    };

    wallet.on('connect', handleConnect);
    wallet.on('disconnect', handleDisconnect);
    wallet.on('balanceChange', handleBalanceChange);
    wallet.on('transaction', handleTransaction);
    wallet.on('transactionComplete', handleTransactionComplete);

    return () => {
      wallet.off('connect', handleConnect);
      wallet.off('disconnect', handleDisconnect);
      wallet.off('balanceChange', handleBalanceChange);
      wallet.off('transaction', handleTransaction);
      wallet.off('transactionComplete', handleTransactionComplete);
    };
  }, [wallet]);

  const connect = useCallback(async () => {
    await wallet.connect();
  }, [wallet]);

  const disconnect = useCallback(async () => {
    await wallet.disconnect();
  }, [wallet]);

  const mintNFT = useCallback(async (name: string, description: string, imageUrl: string) => {
    return await wallet.mintNFT(name, description, imageUrl);
  }, [wallet]);

  const buyNFT = useCallback(async (nftId: string, price: number) => {
    return await wallet.buyNFT(nftId, price);
  }, [wallet]);

  const listNFT = useCallback(async (nftId: string, price: number) => {
    return await wallet.listNFT(nftId, price);
  }, [wallet]);

  const transferNFT = useCallback(async (nftId: string, recipient: string) => {
    return await wallet.transferNFT(nftId, recipient);
  }, [wallet]);

  const burnNFT = useCallback(async (nftId: string) => {
    return await wallet.burnNFT(nftId);
  }, [wallet]);

  const cancelListing = useCallback(async (nftId: string) => {
    return await wallet.cancelListing(nftId);
  }, [wallet]);

  const addBalance = useCallback((amount: number) => {
    wallet.addBalance(amount);
  }, [wallet]);

  const setBalanceAmount = useCallback((amount: number) => {
    wallet.setBalance(amount);
  }, [wallet]);

  return {
    wallet,
    address,
    balance,
    connected,
    transactions,
    connect,
    disconnect,
    mintNFT,
    buyNFT,
    listNFT,
    transferNFT,
    burnNFT,
    cancelListing,
    addBalance,
    setBalance: setBalanceAmount,
  };
}
