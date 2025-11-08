import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { NFT } from '@/types/marketplace';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { updateDescription, isContractDeployed } from '@/lib/suiContract';

interface UpdateDescriptionDialogProps {
  nft: NFT | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function UpdateDescriptionDialog({ nft, open, onOpenChange }: UpdateDescriptionDialogProps) {
  const [description, setDescription] = useState(nft?.description || '');
  const [loading, setLoading] = useState(false);
  
  const { updateNft, addActivity } = useMarketplaceStore();
  const { toast } = useToast();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleUpdate = async () => {
    if (!nft || !description) {
      toast({
        title: 'Invalid Description',
        description: 'Please enter a description',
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
      const tx = updateDescription(nft.id, description);
      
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
              description,
            });
            
            addActivity({
              id: 'activity_' + Date.now(),
              type: 'update',
              nftId: nft.id,
              nftName: nft.name,
              timestamp: Date.now(),
              txHash: result.digest,
            });
            
            toast({
              title: 'Description Updated!',
              description: `${nft.name} description has been updated`,
            });
            
            setLoading(false);
            onOpenChange(false);
          },
          onError: (error) => {
            console.error('Update error:', error);
            toast({
              title: 'Update Failed',
              description: error.message || 'Failed to update description',
              variant: 'destructive',
            });
            setLoading(false);
          },
        }
      );
    } catch (error: any) {
      console.error('Update error:', error);
      toast({
        title: 'Update Failed',
        description: error.message || 'Failed to update description',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-[#0f0f14] border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>Update Description</DialogTitle>
          <DialogDescription className="text-white/60">
            Update the description for {nft?.name}
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="description">New Description</Label>
            <Textarea
              id="description"
              placeholder="Enter new description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="bg-[#0a0a0f] border-white/10"
            />
          </div>
        </div>
        
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)} disabled={loading} className="border-white/10 hover:bg-white/5">
            Cancel
          </Button>
          <Button onClick={handleUpdate} disabled={loading} className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Update
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}