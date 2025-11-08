import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NFT } from '@/types/marketplace';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { listNFT, isContractDeployed, MARKETPLACE_ID } from '@/lib/suiContract';

interface ListNFTDialogProps {
  nft: NFT | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function ListNFTDialog({ nft, open, onOpenChange }: ListNFTDialogProps) {
  const [price, setPrice] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { updateNft, addActivity } = useMarketplaceStore();
  const { toast } = useToast();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleList = async () => {
    if (!nft || !price || parseFloat(price) <= 0) {
      toast({
        title: 'Invalid Price',
        description: 'Please enter a valid price',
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
      const tx = listNFT(nft.id, MARKETPLACE_ID, parseFloat(price));
      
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
              isListed: true,
              price: parseFloat(price),
            });
            
            addActivity({
              id: 'activity_' + Date.now(),
              type: 'list',
              nftId: nft.id,
              nftName: nft.name,
              price: parseFloat(price),
              timestamp: Date.now(),
              txHash: result.digest,
            });
            
            toast({
              title: 'NFT Listed Successfully!',
              description: `${nft.name} is now listed for ${price} SUI`,
            });
            
            setLoading(false);
            setPrice('');
            onOpenChange(false);
          },
          onError: (error) => {
            console.error('List error:', error);
            toast({
              title: 'Listing Failed',
              description: error.message || 'Failed to list NFT',
              variant: 'destructive',
            });
            setLoading(false);
          },
        }
      );
    } catch (error: any) {
      console.error('List error:', error);
      toast({
        title: 'Listing Failed',
        description: error.message || 'Failed to list NFT',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f0f14] border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>List NFT for Sale</DialogTitle>
          <DialogDescription className="text-white/60">
            Set a price for {nft?.name}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="price">Price (SUI)</Label>
            <Input
              id="price"
              type="number"
              placeholder="10.0"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              min="0"
              step="0.1"
              className="bg-[#0a0a0f] border-white/10"
            />
          </div>
          
          <div className="text-sm text-white/60 bg-[#0a0a0f] rounded-lg p-4 border border-white/10">
            <p>Marketplace fee: 2%</p>
            {price && parseFloat(price) > 0 && (
              <p className="mt-1">
                You will receive: <span className="font-semibold text-purple-400">{(parseFloat(price) * 0.98).toFixed(2)} SUI</span>
              </p>
            )}
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="border-white/10 hover:bg-white/5">
            Cancel
          </Button>
          <Button onClick={handleList} disabled={loading} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            List NFT
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}