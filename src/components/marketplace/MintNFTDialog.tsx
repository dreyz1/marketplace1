import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { useToast } from '@/components/ui/use-toast';
import { Loader2 } from 'lucide-react';
import { useSignAndExecuteTransaction } from '@mysten/dapp-kit';
import { mintNFT, isContractDeployed } from '@/lib/suiContract';

interface MintNFTDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function MintNFTDialog({ open, onOpenChange }: MintNFTDialogProps) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  
  const { wallet, addNft, addActivity } = useMarketplaceStore();
  const { toast } = useToast();
  const { mutate: signAndExecute } = useSignAndExecuteTransaction();

  const handleMint = async () => {
    if (!name || !description || !imageUrl) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all fields',
        variant: 'destructive',
      });
      return;
    }

    if (!isContractDeployed()) {
      toast({
        title: 'Contract Not Deployed',
        description: 'Please deploy the smart contract first. Check the README for deployment instructions.',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);
    
    try {
      const tx = mintNFT(name, description, imageUrl);
      
      if (!tx) {
        throw new Error('Failed to create transaction');
      }
      
      signAndExecute(
        {
          transaction: tx,
        },
        {
          onSuccess: (result) => {
            const newNFT = {
              id: result.digest,
              name,
              description,
              imageUrl,
              owner: wallet.address!,
              creator: wallet.address!,
              isListed: false,
              createdAt: Date.now(),
            };
            
            addNft(newNFT);
            addActivity({
              id: 'activity_' + Date.now(),
              type: 'mint',
              nftId: newNFT.id,
              nftName: name,
              to: wallet.address!,
              timestamp: Date.now(),
              txHash: result.digest,
            });
            
            toast({
              title: 'NFT Minted Successfully!',
              description: `${name} has been created on the SUI blockchain`,
            });
            
            setLoading(false);
            setName('');
            setDescription('');
            setImageUrl('');
            onOpenChange(false);
          },
          onError: (error) => {
            console.error('Mint error:', error);
            toast({
              title: 'Minting Failed',
              description: error.message || 'Failed to mint NFT. Please try again.',
              variant: 'destructive',
            });
            setLoading(false);
          },
        }
      );
    } catch (error: any) {
      console.error('Mint error:', error);
      toast({
        title: 'Minting Failed',
        description: error.message || 'Failed to mint NFT',
        variant: 'destructive',
      });
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px] bg-[#0f0f14] border-white/10 text-white">
        <DialogHeader>
          <DialogTitle>Mint New NFT</DialogTitle>
          <DialogDescription className="text-white/60">
            Create a new NFT on the SUI blockchain
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              placeholder="My Awesome NFT"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-[#0a0a0f] border-white/10"
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Describe your NFT..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="bg-[#0a0a0f] border-white/10"
            />
          </div>
          
          <div className="grid gap-2">
            <Label htmlFor="imageUrl">Image URL</Label>
            <Input
              id="imageUrl"
              placeholder="https://images.unsplash.com/..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="bg-[#0a0a0f] border-white/10"
            />
            <p className="text-xs text-white/40">
              Use a direct image URL (IPFS, Arweave, or any public URL)
            </p>
          </div>
          
          {imageUrl && (
            <div className="rounded-lg border border-white/10 overflow-hidden">
              <img
                src={imageUrl}
                alt="Preview"
                className="w-full h-48 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80';
                }}
              />
            </div>
          )}
        </div>
        
        <DialogFooter>
          <Button 
            variant="outline" 
            onClick={() => onOpenChange(false)} 
            disabled={loading}
            className="border-white/10 hover:bg-white/5"
          >
            Cancel
          </Button>
          <Button 
            onClick={handleMint} 
            disabled={loading}
            className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
          >
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Mint NFT
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}