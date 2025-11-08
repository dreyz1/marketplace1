import { useState, useMemo } from "react";
import { useMarketplaceStore } from "@/store/marketplaceStore";
import { NFT } from "@/types/marketplace";
import WalletConnect from "./WalletConnect";
import MintNFTDialog from "./MintNFTDialog";
import ListNFTDialog from "./ListNFTDialog";
import BuyNFTDialog from "./BuyNFTDialog";
import TransferNFTDialog from "./TransferNFTDialog";
import BurnNFTDialog from "./BurnNFTDialog";
import UpdateDescriptionDialog from "./UpdateDescriptionDialog";
import CancelListingDialog from "./CancelListingDialog";
import NFTCard from "./NFTCard";
import ActivityFeed from "./ActivityFeed";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Plus,
  Search,
  TrendingUp,
  Wallet,
  Copy,
  ExternalLink,
  Activity,
  ShoppingBag,
  Send,
  History,
  Settings,
} from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";

export default function MarketplacePage() {
  const {
    wallet,
    nfts,
    filterType,
    setFilterType,
    searchQuery,
    setSearchQuery,
    activities,
  } = useMarketplaceStore();

  const { toast } = useToast();
  const [mintDialogOpen, setMintDialogOpen] = useState(false);
  const [listDialogOpen, setListDialogOpen] = useState(false);
  const [buyDialogOpen, setBuyDialogOpen] = useState(false);
  const [transferDialogOpen, setTransferDialogOpen] = useState(false);
  const [burnDialogOpen, setBurnDialogOpen] = useState(false);
  const [updateDialogOpen, setUpdateDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [selectedNFT, setSelectedNFT] = useState<NFT | null>(null);

  const filteredNFTs = useMemo(() => {
    let filtered = nfts;

    if (filterType === "listed") {
      filtered = filtered.filter((nft) => nft.isListed);
    } else if (filterType === "my-nfts") {
      filtered = filtered.filter((nft) => nft.owner === wallet.address);
    }

    if (searchQuery) {
      filtered = filtered.filter(
        (nft) =>
          nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          nft.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  }, [nfts, filterType, searchQuery, wallet.address]);

  const userStats = useMemo(() => {
    const owned = nfts.filter((n) => n.owner === wallet.address).length;
    const listed = nfts.filter(
      (n) => n.owner === wallet.address && n.isListed
    ).length;
    const totalValue = nfts
      .filter((n) => n.owner === wallet.address && n.isListed)
      .reduce((sum, n) => sum + (n.price || 0), 0);
    const recentActivity = activities.filter(
      (a) => a.from === wallet.address || a.to === wallet.address
    ).length;

    return { owned, listed, totalValue, recentActivity };
  }, [nfts, wallet.address, activities]);

  const copyAddress = () => {
    if (wallet.address) {
      navigator.clipboard.writeText(wallet.address);
      toast({
        title: "Address Copied",
        description: "Wallet address copied to clipboard",
      });
    }
  };

  const handleList = (nft: NFT) => {
    setSelectedNFT(nft);
    setListDialogOpen(true);
  };

  const handleBuy = (nft: NFT) => {
    setSelectedNFT(nft);
    setBuyDialogOpen(true);
  };

  const handleTransfer = (nft: NFT) => {
    setSelectedNFT(nft);
    setTransferDialogOpen(true);
  };

  const handleBurn = (nft: NFT) => {
    setSelectedNFT(nft);
    setBurnDialogOpen(true);
  };

  const handleUpdateDescription = (nft: NFT) => {
    setSelectedNFT(nft);
    setUpdateDialogOpen(true);
  };

  const handleCancelListing = (nft: NFT) => {
    setSelectedNFT(nft);
    setCancelDialogOpen(true);
  };

  if (!wallet.connected) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md px-4">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
            <Wallet className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-bold">Connect Your Wallet</h1>
          <p className="text-gray-400 text-lg">
            Connect your wallet to access the marketplace and start trading NFTs
          </p>
          <WalletConnect />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-black/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center font-bold">
                S
              </div>
              <span className="text-xl font-bold">SUIM.</span>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* User Profile Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Profile Card */}
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-500/20 backdrop-blur-sm">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 border-2 border-pink-500">
                    <AvatarImage
                      src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${wallet.address}`}
                    />
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500">
                      {wallet.address?.slice(2, 4).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg">My Profile</h3>
                    <p className="text-sm text-gray-400">Collector</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="text-xs text-gray-400 mb-1">Wallet Address</div>
                  <div className="flex items-center gap-2">
                    <code className="text-xs bg-black/40 px-2 py-1 rounded flex-1 truncate">
                      {wallet.address?.slice(0, 8)}...{wallet.address?.slice(-6)}
                    </code>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={copyAddress}
                      className="h-7 w-7 p-0"
                    >
                      <Copy className="h-3 w-3" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 w-7 p-0"
                    >
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-400 mb-1">Balance</div>
                  <div className="text-2xl font-bold text-pink-500">
                    {wallet.balance.toFixed(2)} SUI
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div>
                    <div className="text-2xl font-bold">{userStats.owned}</div>
                    <div className="text-xs text-gray-400">Owned</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{userStats.listed}</div>
                    <div className="text-xs text-gray-400">Listed</div>
                  </div>
                </div>

                <Button
                  variant="outline"
                  className="w-full border-purple-500/30 hover:bg-purple-500/20"
                  size="sm"
                >
                  <Settings className="h-4 w-4 mr-2" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-sm">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <ShoppingBag className="h-4 w-4 text-purple-400" />
                    <span className="text-gray-400">Total Value</span>
                  </div>
                  <span className="font-bold">{userStats.totalValue.toFixed(2)} SUI</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Activity className="h-4 w-4 text-pink-400" />
                    <span className="text-gray-400">Activity</span>
                  </div>
                  <span className="font-bold">{userStats.recentActivity}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm">
                    <Send className="h-4 w-4 text-purple-400" />
                    <span className="text-gray-400">Transfers</span>
                  </div>
                  <span className="font-bold">
                    {activities.filter((a) => a.type === "transfer").length}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Activity */}
            <Card className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 border-purple-500/20 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <History className="h-4 w-4" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {activities.slice(0, 5).map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-start gap-3 text-xs"
                    >
                      <Badge
                        variant="outline"
                        className="capitalize border-purple-500/30"
                      >
                        {activity.type}
                      </Badge>
                      <div className="flex-1">
                        <p className="text-gray-400 line-clamp-2">
                          {activity.description}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {new Date(activity.timestamp).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                  {activities.length === 0 && (
                    <p className="text-gray-500 text-sm text-center py-4">
                      No activity yet
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            <Tabs defaultValue="browse" className="space-y-6">
              <div className="flex items-center justify-between">
                <TabsList className="bg-white/5 border border-white/10">
                  <TabsTrigger
                    value="browse"
                    className="data-[state=active]:bg-purple-500"
                  >
                    Browse
                  </TabsTrigger>
                  <TabsTrigger
                    value="my-collection"
                    className="data-[state=active]:bg-purple-500"
                  >
                    My Collection
                  </TabsTrigger>
                  <TabsTrigger
                    value="activity"
                    className="data-[state=active]:bg-purple-500"
                  >
                    Activity Feed
                  </TabsTrigger>
                </TabsList>

                <Button
                  onClick={() => setMintDialogOpen(true)}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 gap-2"
                >
                  <Plus className="h-4 w-4" />
                  Mint NFT
                </Button>
              </div>

              <TabsContent value="browse" className="space-y-6">
                {/* Search and Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                    <Input
                      placeholder="Search NFTs..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 bg-white/5 border-white/10 text-white placeholder:text-white/40"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant={filterType === "all" ? "default" : "outline"}
                      onClick={() => setFilterType("all")}
                      size="sm"
                      className={
                        filterType === "all"
                          ? "bg-purple-500 hover:bg-purple-600"
                          : "border-white/10 text-white/80 hover:bg-white/5"
                      }
                    >
                      All NFTs
                    </Button>
                    <Button
                      variant={filterType === "listed" ? "default" : "outline"}
                      onClick={() => setFilterType("listed")}
                      size="sm"
                      className={
                        filterType === "listed"
                          ? "bg-purple-500 hover:bg-purple-600"
                          : "border-white/10 text-white/80 hover:bg-white/5"
                      }
                    >
                      <TrendingUp className="h-4 w-4 mr-1" />
                      Listed
                    </Button>
                  </div>
                </div>

                {/* NFT Grid */}
                {filteredNFTs.length === 0 ? (
                  <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/5">
                    <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                      <ShoppingBag className="h-8 w-8 text-white/40" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">No NFTs Found</h3>
                    <p className="text-white/60">
                      No NFTs match your search criteria
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredNFTs.map((nft) => (
                      <NFTCard
                        key={nft.id}
                        nft={nft}
                        onList={handleList}
                        onBuy={handleBuy}
                        onTransfer={handleTransfer}
                        onBurn={handleBurn}
                        onUpdateDescription={handleUpdateDescription}
                        onCancelListing={handleCancelListing}
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="my-collection" className="space-y-6">
                {nfts.filter((n) => n.owner === wallet.address).length === 0 ? (
                  <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/5">
                    <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                      <ShoppingBag className="h-8 w-8 text-white/40" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">
                      No NFTs in Your Collection
                    </h3>
                    <p className="text-white/60 mb-6">
                      Start by minting your first NFT!
                    </p>
                    <Button
                      onClick={() => setMintDialogOpen(true)}
                      className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 gap-2"
                    >
                      <Plus className="h-4 w-4" />
                      Mint Your First NFT
                    </Button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {nfts
                      .filter((n) => n.owner === wallet.address)
                      .map((nft) => (
                        <NFTCard
                          key={nft.id}
                          nft={nft}
                          onList={handleList}
                          onBuy={handleBuy}
                          onTransfer={handleTransfer}
                          onBurn={handleBurn}
                          onUpdateDescription={handleUpdateDescription}
                          onCancelListing={handleCancelListing}
                        />
                      ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="activity">
                <ActivityFeed />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      {/* Dialogs */}
      <MintNFTDialog open={mintDialogOpen} onOpenChange={setMintDialogOpen} />
      <ListNFTDialog
        nft={selectedNFT}
        open={listDialogOpen}
        onOpenChange={setListDialogOpen}
      />
      <BuyNFTDialog
        nft={selectedNFT}
        open={buyDialogOpen}
        onOpenChange={setBuyDialogOpen}
      />
      <TransferNFTDialog
        nft={selectedNFT}
        open={transferDialogOpen}
        onOpenChange={setTransferDialogOpen}
      />
      <BurnNFTDialog
        nft={selectedNFT}
        open={burnDialogOpen}
        onOpenChange={setBurnDialogOpen}
      />
      <UpdateDescriptionDialog
        nft={selectedNFT}
        open={updateDialogOpen}
        onOpenChange={setUpdateDialogOpen}
      />
      <CancelListingDialog
        nft={selectedNFT}
        open={cancelDialogOpen}
        onOpenChange={setCancelDialogOpen}
      />

      <Toaster />
    </div>
  );
}
