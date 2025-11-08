import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { NFT } from '@/types/marketplace';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { buyNFT, isContractDeployed, MARKETPLACE_ID } from '@/lib/suiContract';

interface BuyNFTDialogProps {
  nft: NFT | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

// Placeholder marketplace ID - should be set after deployment
const MARKETPLACE_ID = '0x0';

export default function BuyNFTDialog({ nft, open, onOpenChange }: BuyNFTDialogProps) {
  const [loading, setLoading] = useState(false);
  
  const { wallet, updateNft, addActivity, accumulatedFees, setAccumulatedFees } = useMarketplaceStore();
  const { toast } = useToast();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleBuy = async () => {
    if (!nft || !nft.price) return;

    if (wallet.balance < nft.price) {
      toast({
        title: 'Insufficient Balance',
        description: 'You do not have enough SUI to purchase this NFT',
        variant: 'destructive',
      });
      return;
    }

    if (!isContractDeployed()) {
      toast({
        title: 'Contract Not Deployed',
        description: 'Please deploy the smart contract first.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    
    try {
      const tx = buyNFT(nft.id, MARKETPLACE_ID, nft.price);
      
      if (!tx) {
        throw new Error('Failed to create transaction');
      }
      
      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            const fee = nft.price! * 0.02;
            
            updateNft(nft.id, {
              owner: wallet.address!,
              isListed: false,
              price: undefined,
            });
            
            setAccumulatedFees(accumulatedFees + fee);
            
            addActivity({
              id: 'activity_' + Date.now(),
              type: 'sale',
              nftId: nft.id,
              nftName: nft.name,
              from: nft.owner,
              to: wallet.address!,
              price: nft.price,
              timestamp: Date.now(),
              txHash: result.digest,
            });
            
            toast({
              title: 'Purchase Successful!',
              description: `You now own ${nft.name}`,
            });
            
            setLoading(false);
            onOpenChange(false);
          },
          onError: (error) => {
            console.error('Purchase error:', error);
            toast({
              title: 'Purchase Failed',
              description: error.message || 'Failed to purchase NFT. Please try again.',
              variant: 'destructive',
            });
            setLoading(false);
          },
        }
      );
    } catch (error: any) {
      console.error('Purchase error:', error);
      toast({
        title: 'Purchase Failed',
        description: error.message || 'Failed to purchase NFT',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-[#0f0f14] border-white/10 text-white">
        <AlertDialogHeader>
          <AlertDialogTitle>Purchase NFT</AlertDialogTitle>
          <AlertDialogDescription className="text-white/60">
            Are you sure you want to buy <span className="font-semibold text-white">{nft?.name}</span> for{' '}
            <span className="font-semibold text-purple-400">{nft?.price} SUI</span>?
          </AlertDialogDescription>
        </AlertDialogHeader>
        
        <div className="space-y-2 text-sm bg-[#0a0a0f] rounded-lg p-4 border border-white/10">
          <div className="flex justify-between">
            <span className="text-white/60">Price:</span>
            <span className="font-medium">{nft?.price} SUI</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/60">Marketplace Fee (2%):</span>
            <span className="font-medium">{nft?.price ? (nft.price * 0.02).toFixed(4) : 0} SUI</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-white/10">
            <span className="font-semibold">Your Balance After:</span>
            <span className="font-semibold text-purple-400">
              {nft?.price ? (wallet.balance - nft.price).toFixed(4) : wallet.balance} SUI
            </span>
          </div>
        </div>
        
        <AlertDialogFooter>
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)} 
            disabled={loading}
            className="border-white/10 hover:bg-white/5"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleBuy} 
            disabled={loading}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Confirm Purchase
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}