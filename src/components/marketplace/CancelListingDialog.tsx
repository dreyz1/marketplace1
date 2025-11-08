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
import { cancelListing, isContractDeployed, MARKETPLACE_ID } from '@/lib/suiContract';

interface CancelListingDialogProps {
  nft: NFT | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function CancelListingDialog({ nft, open, onOpenChange }: CancelListingDialogProps) {
  const [loading, setLoading] = useState(false);
  
  const { updateNft, addActivity } = useMarketplaceStore();
  const { toast } = useToast();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleCancel = async () => {
    if (!nft) return;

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
      const tx = cancelListing(nft.id, MARKETPLACE_ID);
      
      if (!tx) {
        throw new Error('Failed to create transaction');
      }
      
      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            updateNft(nft.id, {
              isListed: false,
              price: undefined,
            });
            
            addActivity({
              id: 'activity_' + Date.now(),
              type: 'cancel',
              nftId: nft.id,
              nftName: nft.name,
              timestamp: Date.now(),
              txHash: result.digest,
            });
            
            toast({
              title: 'Listing Cancelled',
              description: `${nft.name} is no longer listed for sale`,
            });
            
            setLoading(false);
            onOpenChange(false);
          },
          onError: (error) => {
            console.error('Cancel error:', error);
            toast({
              title: 'Cancel Failed',
              description: error.message || 'Failed to cancel listing',
              variant: 'destructive',
            });
            setLoading(false);
          },
        }
      );
    } catch (error: any) {
      console.error('Cancel error:', error);
      toast({
        title: 'Cancel Failed',
        description: error.message || 'Failed to cancel listing',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-[#0f0f14] border-white/10 text-white">
        <AlertDialogHeader>
          <AlertDialogTitle>Cancel Listing</AlertDialogTitle>
          <AlertDialogDescription className="text-white/60">
            Are you sure you want to cancel the listing for <span className="font-semibold text-white">{nft?.name}</span>?
          </AlertDialogDescription>
        </AlertDialogHeader>
        
        <AlertDialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="border-white/10 hover:bg-white/5">
            No, Keep Listed
          </Button>
          <Button onClick={handleCancel} disabled={loading} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Yes, Cancel Listing
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}