import { Button } from '@/components/ui/button';
import { Wallet, LogOut } from 'lucide-react';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { Badge } from '@/components/ui/badge';
import { ConnectButton, useCurrentAccount, useDisconnectWallet, useSuiClientQuery } from '@mysten/dapp-kit';
import { useEffect } from 'react';

export default function WalletConnect() {
  const { wallet, setWallet } = useMarketplaceStore();
  const currentAccount = useCurrentAccount();
  const { mutate: disconnect } = useDisconnectWallet();

  const { data: balance } = useSuiClientQuery(
    'getBalance',
    { owner: currentAccount?.address || '' },
    { enabled: !!currentAccount }
  );

  useEffect(() => {
    if (currentAccount) {
      const suiBalance = balance ? Number(balance.totalBalance) / 1_000_000_000 : 0;
      setWallet({
        address: currentAccount.address,
        connected: true,
        balance: suiBalance,
      });
    } else {
      setWallet({
        address: null,
        connected: false,
        balance: 0,
      });
    }
  }, [currentAccount, balance, setWallet]);

  if (wallet.connected && wallet.address) {
    return (
      <div className="flex items-center gap-3">
        <Badge variant="secondary" className="px-3 py-1.5 bg-purple-500/20 text-purple-300 border-purple-500/30">
          {wallet.balance.toFixed(2)} SUI
        </Badge>
        <Badge variant="outline" className="px-3 py-1.5 font-mono border-white/20 text-white/80">
          {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
        </Badge>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => disconnect()}
          className="gap-2 text-white/80 hover:text-white hover:bg-white/10"
        >
          <LogOut className="h-4 w-4" />
          Disconnect
        </Button>
      </div>
    );
  }

  return (
    <div className="[&_button]:bg-gradient-to-r [&_button]:from-purple-500 [&_button]:to-pink-500 [&_button]:hover:from-purple-600 [&_button]:hover:to-pink-600 [&_button]:border-0">
      <ConnectButton />
    </div>
  );
}