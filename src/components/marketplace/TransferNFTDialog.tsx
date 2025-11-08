import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { NFT } from '@/types/marketplace';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';

interface TransferNFTDialogProps {
  nft: NFT | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function TransferNFTDialog({ nft, open, onOpenChange }: TransferNFTDialogProps) {
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { updateNft, addActivity, wallet } = useMarketplaceStore();
  const { toast } = useToast();

  const handleTransfer = async () => {
    if (!nft || !address) {
      toast({
        title: 'Invalid Address',
        description: 'Please enter a valid SUI address',
        variant: 'destructive',
      });
      return;
    }

    if (!address.startsWith('0x') || address.length < 10) {
      toast({
        title: 'Invalid Address Format',
        description: 'Address must start with 0x',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    updateNft(nft.id, {
      owner: address,
      isListed: false,
      price: undefined,
    });
    
    addActivity({
      id: 'activity_' + Date.now(),
      type: 'transfer',
      nftId: nft.id,
      nftName: nft.name,
      from: wallet.address!,
      to: address,
      timestamp: Date.now(),
      txHash: '0x' + Math.random().toString(16).substring(2),
    });
    
    toast({
      title: 'Transfer Successful!',
      description: `${nft.name} has been transferred`,
    });
    
    setLoading(false);
    setAddress('');
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Transfer NFT</DialogTitle>
          <DialogDescription>
            Transfer {nft?.name} to another address
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="address">Recipient Address</Label>
            <Input
              id="address"
              placeholder="0x..."
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="font-mono"
            />
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p className="text-yellow-600 dark:text-yellow-500">
              ⚠️ This action cannot be undone. Make sure the address is correct.
            </p>
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleTransfer} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Transfer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
