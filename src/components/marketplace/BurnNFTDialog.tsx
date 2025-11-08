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
import { burnNFT, isContractDeployed } from '@/lib/suiContract';

interface BurnNFTDialogProps {
  nft: NFT | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function BurnNFTDialog({ nft, open, onOpenChange }: BurnNFTDialogProps) {
  const [loading, setLoading] = useState(false);
  
  const { removeNft, addActivity } = useMarketplaceStore();
  const { toast } = useToast();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleBurn = async () => {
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
      const tx = burnNFT(nft.id);
      
      if (!tx) {
        throw new Error('Failed to create transaction');
      }
      
      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            removeNft(nft.id);
            
            addActivity({
              id: 'activity_' + Date.now(),
              type: 'burn',
              nftId: nft.id,
              nftName: nft.name,
              timestamp: Date.now(),
              txHash: result.digest,
            });
            
            toast({
              title: 'NFT Burned',
              description: `${nft.name} has been permanently destroyed`,
            });
            
            setLoading(false);
            onOpenChange(false);
          },
          onError: (error) => {
            console.error('Burn error:', error);
            toast({
              title: 'Burn Failed',
              description: error.message || 'Failed to burn NFT',
              variant: 'destructive',
            });
            setLoading(false);
          },
        }
      );
    } catch (error: any) {
      console.error('Burn error:', error);
      toast({
        title: 'Burn Failed',
        description: error.message || 'Failed to burn NFT',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent className="bg-[#0f0f14] border-white/10 text-white">
        <AlertDialogHeader>
          <AlertDialogTitle>Burn NFT</AlertDialogTitle>
          <AlertDialogDescription className="text-white/60">
            Are you sure you want to permanently destroy <span className="font-semibold text-white">{nft?.name}</span>?
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        
        <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 text-sm">
          <p className="text-red-400 font-semibold">⚠️ Warning</p>
          <p className="text-white/60 mt-1">
            This will permanently delete the NFT from the blockchain. You will not be able to recover it.
          </p>
        </div>
        
        <AlertDialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="border-white/10 hover:bg-white/5">
            Cancel
          </Button>
          <Button variant="destructive" onClick={handleBurn} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Burn NFT
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}