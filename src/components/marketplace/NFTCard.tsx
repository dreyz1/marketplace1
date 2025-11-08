import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { NFT } from '@/types/marketplace';
import { useMarketplaceStore } from '@/store/marketplaceStore';
import { ShoppingCart, Tag, Send, Flame, Edit, X, Heart, Eye, Share2, TrendingUp, Clock } from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { MoreVertical } from 'lucide-react';
import { useState } from 'react';
import { useToast } from '@/components/ui/use-toast';
import { Separator } from '@/components/ui/separator';

interface NFTCardProps {
  nft: NFT;
  onList: (nft: NFT) => void;
  onBuy: (nft: NFT) => void;
  onTransfer: (nft: NFT) => void;
  onBurn: (nft: NFT) => void;
  onUpdateDescription: (nft: NFT) => void;
  onCancelListing: (nft: NFT) => void;
}

export default function NFTCard({
  nft,
  onList,
  onBuy,
  onTransfer,
  onBurn,
  onUpdateDescription,
  onCancelListing,
}: NFTCardProps) {
  const { wallet } = useMarketplaceStore();
  const { toast } = useToast();
  const isOwner = wallet.address === nft.owner;
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}/nft/${nft.id}`);
    toast({
      title: "Link Copied",
      description: "NFT link copied to clipboard",
    });
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    toast({
      title: isLiked ? "Removed from favorites" : "Added to favorites",
      description: isLiked ? "NFT removed from your favorites" : "NFT added to your favorites",
    });
  };

  const handleQuickBuy = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!wallet.connected) {
      toast({
        title: "Wallet Not Connected",
        description: "Please connect your wallet to buy NFTs",
        variant: "destructive",
      });
      return;
    }
    onBuy(nft);
  };

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation();
    console.log("Opening dialog for NFT:", nft.id);
    setViewDialogOpen(true);
  };

  return (
    <>
      <Card className="overflow-hidden bg-gradient-to-br from-purple-900/20 to-pink-900/20 border-purple-500/20 hover:border-pink-500/50 transition-all duration-300 group backdrop-blur-sm">
        <CardHeader className="p-0">
          <div className="relative aspect-square overflow-hidden">
            <img
              src={nft.imageUrl}
              alt={nft.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              onError={(e) => {
                e.currentTarget.src = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=400&q=80';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            {nft.isListed && (
              <Badge className="absolute top-3 right-3 bg-green-500/90 backdrop-blur-sm border-0">
                <TrendingUp className="h-3 w-3 mr-1" />
                Listed
              </Badge>
            )}
            
            <div className="absolute top-3 left-3 flex gap-2 z-10">
              <Button
                size="icon"
                variant="ghost"
                onClick={handleLike}
                className={`h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity ${
                  isLiked ? 'text-pink-500' : 'text-white'
                }`}
              >
                <Heart className={`h-4 w-4 ${isLiked ? 'fill-current' : ''}`} />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={handleShare}
                className="h-8 w-8 rounded-full bg-black/40 backdrop-blur-sm hover:bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity text-white"
              >
                <Share2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Quick Actions Overlay */}
            <div className="absolute bottom-0 left-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity z-10">
              <Button
                onClick={handleViewDetails}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 gap-2"
              >
                <Eye className="h-4 w-4" />
                View Details
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-white truncate text-lg">{nft.name}</h3>
              <p className="text-sm text-white/60 truncate">
                by {nft.owner.slice(0, 6)}...{nft.owner.slice(-4)}
              </p>
            </div>
            {isOwner && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-white/60 hover:text-white">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-[#1a1a2e] border-white/10">
                  {!nft.isListed && (
                    <DropdownMenuItem onClick={() => onList(nft)} className="text-white hover:bg-white/10">
                      <Tag className="mr-2 h-4 w-4" />
                      List for Sale
                    </DropdownMenuItem>
                  )}
                  {nft.isListed && (
                    <DropdownMenuItem onClick={() => onCancelListing(nft)} className="text-white hover:bg-white/10">
                      <X className="mr-2 h-4 w-4" />
                      Cancel Listing
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => onUpdateDescription(nft)} className="text-white hover:bg-white/10">
                    <Edit className="mr-2 h-4 w-4" />
                    Update Description
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onTransfer(nft)} className="text-white hover:bg-white/10">
                    <Send className="mr-2 h-4 w-4" />
                    Transfer
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => onBurn(nft)} className="text-red-400 hover:bg-red-500/10">
                    <Flame className="mr-2 h-4 w-4" />
                    Burn NFT
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          
          <p className="text-sm text-white/60 line-clamp-2">
            {nft.description}
          </p>
        </CardContent>
        
        {nft.isListed && nft.price && (
          <CardFooter className="p-4 pt-0 flex items-center justify-between border-t border-white/10">
            <div>
              <p className="text-xs text-white/60">Current Price</p>
              <p className="text-xl font-bold text-pink-500">{nft.price} SUI</p>
            </div>
            {!isOwner && (
              <Button 
                onClick={handleQuickBuy} 
                size="sm"
                className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 gap-2"
              >
                <ShoppingCart className="h-4 w-4" />
                Buy Now
              </Button>
            )}
          </CardFooter>
        )}
      </Card>

      {/* Detailed View Dialog */}
      <Dialog open={viewDialogOpen} onOpenChange={setViewDialogOpen}>
        <DialogContent className="max-w-4xl bg-gradient-to-br from-[#1a0a2e] to-[#2d1b3d] border-purple-500/30 text-white backdrop-blur-xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold">{nft.name}</DialogTitle>
            <DialogDescription className="text-white/60">
              Owned by {nft.owner.slice(0, 8)}...{nft.owner.slice(-6)}
            </DialogDescription>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="aspect-square rounded-xl overflow-hidden border border-purple-500/30">
                <img
                  src={nft.imageUrl}
                  alt={nft.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.src = 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80';
                  }}
                />
              </div>
              
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="flex-1 border-purple-500/30 hover:bg-purple-500/20"
                  onClick={handleLike}
                >
                  <Heart className={`h-4 w-4 mr-2 ${isLiked ? 'fill-current text-pink-500' : ''}`} />
                  {isLiked ? 'Liked' : 'Like'}
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-purple-500/30 hover:bg-purple-500/20"
                  onClick={handleShare}
                >
                  <Share2 className="h-4 w-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Details Section */}
            <div className="space-y-6">
              {/* Price Section */}
              {nft.isListed && nft.price && (
                <div className="bg-black/40 rounded-xl p-6 border border-purple-500/20">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm text-white/60 mb-1">Current Price</p>
                      <p className="text-3xl font-bold text-pink-500">{nft.price} SUI</p>
                    </div>
                    <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                      <Clock className="h-3 w-3 mr-1" />
                      Available
                    </Badge>
                  </div>
                  
                  {!isOwner ? (
                    <Button
                      onClick={handleQuickBuy}
                      className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 gap-2 h-12"
                    >
                      <ShoppingCart className="h-5 w-5" />
                      Buy Now for {nft.price} SUI
                    </Button>
                  ) : (
                    <div className="space-y-2">
                      <Button
                        onClick={() => {
                          setViewDialogOpen(false);
                          onCancelListing(nft);
                        }}
                        variant="outline"
                        className="w-full border-red-500/30 hover:bg-red-500/20 text-red-400"
                      >
                        <X className="h-4 w-4 mr-2" />
                        Cancel Listing
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {/* Description */}
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2">
                  <span className="text-purple-400">📝</span> Description
                </h4>
                <p className="text-white/80 text-sm leading-relaxed">
                  {nft.description}
                </p>
              </div>

              <Separator className="bg-white/10" />

              {/* NFT Details */}
              <div className="space-y-3">
                <h4 className="font-semibold flex items-center gap-2">
                  <span className="text-purple-400">ℹ️</span> Details
                </h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-white/60">Token ID</span>
                    <span className="font-mono">{nft.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Owner</span>
                    <span className="font-mono">{nft.owner.slice(0, 8)}...{nft.owner.slice(-6)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/60">Status</span>
                    <Badge variant={nft.isListed ? "default" : "secondary"} className={nft.isListed ? "bg-green-500/20 text-green-400" : ""}>
                      {nft.isListed ? "Listed" : "Not Listed"}
                    </Badge>
                  </div>
                </div>
              </div>

              {/* Owner Actions */}
              {isOwner && (
                <>
                  <Separator className="bg-white/10" />
                  <div className="space-y-2">
                    <h4 className="font-semibold mb-3">Owner Actions</h4>
                    {!nft.isListed && (
                      <Button
                        onClick={() => {
                          setViewDialogOpen(false);
                          onList(nft);
                        }}
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 gap-2"
                      >
                        <Tag className="h-4 w-4" />
                        List for Sale
                      </Button>
                    )}
                    <Button
                      onClick={() => {
                        setViewDialogOpen(false);
                        onTransfer(nft);
                      }}
                      variant="outline"
                      className="w-full border-purple-500/30 hover:bg-purple-500/20"
                    >
                      <Send className="h-4 w-4 mr-2" />
                      Transfer NFT
                    </Button>
                    <Button
                      onClick={() => {
                        setViewDialogOpen(false);
                        onUpdateDescription(nft);
                      }}
                      variant="outline"
                      className="w-full border-purple-500/30 hover:bg-purple-500/20"
                    >
                      <Edit className="h-4 w-4 mr-2" />
                      Update Description
                    </Button>
                    <Button
                      onClick={() => {
                        setViewDialogOpen(false);
                        onBurn(nft);
                      }}
                      variant="outline"
                      className="w-full border-red-500/30 hover:bg-red-500/20 text-red-400"
                    >
                      <Flame className="h-4 w-4 mr-2" />
                      Burn NFT
                    </Button>
                  </div>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}