import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useMarketplaceStore } from "@/store/marketplaceStore";
import { NFT } from "@/types/marketplace";
import WalletConnect from "@/components/marketplace/WalletConnect";
import MintNFTDialog from "@/components/marketplace/MintNFTDialog";
import ListNFTDialog from "@/components/marketplace/ListNFTDialog";
import BuyNFTDialog from "@/components/marketplace/BuyNFTDialog";
import TransferNFTDialog from "@/components/marketplace/TransferNFTDialog";
import BurnNFTDialog from "@/components/marketplace/BurnNFTDialog";
import UpdateDescriptionDialog from "@/components/marketplace/UpdateDescriptionDialog";
import CancelListingDialog from "@/components/marketplace/CancelListingDialog";
import NFTCard from "@/components/marketplace/NFTCard";
import ActivityFeed from "@/components/marketplace/ActivityFeed";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  Search,
  TrendingUp,
  Wallet,
  Home,
  Filter,
  Grid3x3,
  LayoutGrid,
  SlidersHorizontal,
  Flame,
  Clock,
  DollarSign,
  Activity,
  BarChart3,
  Sparkles,
} from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { useToast } from "@/components/ui/use-toast";

export default function MarketplacePage() {
  const navigate = useNavigate();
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
  const [sortBy, setSortBy] = useState<string>("recent");
  const [priceRange, setPriceRange] = useState<string>("all");
  const [gridView, setGridView] = useState<"large" | "small">("large");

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

    // Price range filter
    if (priceRange !== "all" && filterType === "listed") {
      filtered = filtered.filter((nft) => {
        if (!nft.price) return false;
        switch (priceRange) {
          case "0-10":
            return nft.price < 10;
          case "10-50":
            return nft.price >= 10 && nft.price < 50;
          case "50-100":
            return nft.price >= 50 && nft.price < 100;
          case "100+":
            return nft.price >= 100;
          default:
            return true;
        }
      });
    }

    // Sorting
    filtered = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return (a.price || 0) - (b.price || 0);
        case "price-high":
          return (b.price || 0) - (a.price || 0);
        case "recent":
          return b.createdAt - a.createdAt;
        case "oldest":
          return a.createdAt - b.createdAt;
        default:
          return 0;
      }
    });

    return filtered;
  }, [nfts, filterType, searchQuery, wallet.address, sortBy, priceRange]);

  const marketStats = useMemo(() => {
    const listedNFTs = nfts.filter((n) => n.isListed);
    const totalVolume = activities
      .filter((a) => a.type === "sale")
      .reduce((sum, a) => sum + (a.price || 0), 0);
    const floorPrice = listedNFTs.length > 0
      ? Math.min(...listedNFTs.map((n) => n.price || Infinity))
      : 0;
    const avgPrice = listedNFTs.length > 0
      ? listedNFTs.reduce((sum, n) => sum + (n.price || 0), 0) / listedNFTs.length
      : 0;

    return {
      totalNFTs: nfts.length,
      listedNFTs: listedNFTs.length,
      totalVolume,
      floorPrice,
      avgPrice,
      totalSales: activities.filter((a) => a.type === "sale").length,
    };
  }, [nfts, activities]);

  if (!wallet.connected) {
    return (
      <div className="min-h-screen bg-[#0a0a0f] text-white flex items-center justify-center">
        <div className="text-center space-y-6 max-w-md px-4">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto">
            <Wallet className="h-10 w-10" />
          </div>
          <h1 className="text-4xl font-bold">Connect Your Wallet</h1>
          <p className="text-gray-400 text-lg">
            Connect your SUI wallet to access the marketplace
          </p>
          <WalletConnect />
          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="border-purple-500/30 hover:bg-purple-500/20 mt-4"
          >
            <Home className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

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

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0a0a0f]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div
                className="flex items-center gap-2 cursor-pointer"
                onClick={() => navigate("/")}
              >
                <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center font-bold text-lg">
                  S
                </div>
                <span className="text-2xl font-bold">SUIM</span>
              </div>
              <Separator orientation="vertical" className="h-8 bg-white/10" />
              <nav className="hidden md:flex items-center gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate("/")}
                  className="text-white/60 hover:text-white hover:bg-white/5"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white hover:bg-white/5"
                >
                  <Sparkles className="h-4 w-4 mr-2" />
                  Explore
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white/60 hover:text-white hover:bg-white/5"
                >
                  <Activity className="h-4 w-4 mr-2" />
                  Activity
                </Button>
              </nav>
            </div>
            <div className="flex items-center gap-4">
              <Button
                onClick={() => setMintDialogOpen(true)}
                size="sm"
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 gap-2"
              >
                <Plus className="h-4 w-4" />
                Create
              </Button>
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-white/10 bg-[#0f0f14]">
        <div className="container mx-auto px-4 py-4">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Total Items</div>
              <div className="text-lg font-bold">{marketStats.totalNFTs}</div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Listed</div>
              <div className="text-lg font-bold text-green-400">
                {marketStats.listedNFTs}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Floor Price</div>
              <div className="text-lg font-bold text-purple-400">
                {marketStats.floorPrice > 0
                  ? `${marketStats.floorPrice.toFixed(2)} SUI`
                  : "—"}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Avg Price</div>
              <div className="text-lg font-bold">
                {marketStats.avgPrice > 0
                  ? `${marketStats.avgPrice.toFixed(2)} SUI`
                  : "—"}
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Total Volume</div>
              <div className="text-lg font-bold text-pink-400">
                {marketStats.totalVolume.toFixed(2)} SUI
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-400 mb-1">Total Sales</div>
              <div className="text-lg font-bold">{marketStats.totalSales}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar Filters */}
          <aside className="lg:w-64 space-y-4">
            <Card className="bg-[#0f0f14] border-white/10">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <Filter className="h-4 w-4" />
                  Filters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 mb-2 block">
                    Status
                  </label>
                  <div className="space-y-2">
                    <Button
                      variant={filterType === "all" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterType("all")}
                      className={`w-full justify-start ${
                        filterType === "all"
                          ? "bg-purple-500 hover:bg-purple-600"
                          : "border-white/10 hover:bg-white/5"
                      }`}
                    >
                      All Items
                    </Button>
                    <Button
                      variant={filterType === "listed" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterType("listed")}
                      className={`w-full justify-start ${
                        filterType === "listed"
                          ? "bg-purple-500 hover:bg-purple-600"
                          : "border-white/10 hover:bg-white/5"
                      }`}
                    >
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Listed
                    </Button>
                    <Button
                      variant={filterType === "my-nfts" ? "default" : "outline"}
                      size="sm"
                      onClick={() => setFilterType("my-nfts")}
                      className={`w-full justify-start ${
                        filterType === "my-nfts"
                          ? "bg-purple-500 hover:bg-purple-600"
                          : "border-white/10 hover:bg-white/5"
                      }`}
                    >
                      <Wallet className="h-4 w-4 mr-2" />
                      My NFTs
                    </Button>
                  </div>
                </div>

                <Separator className="bg-white/10" />

                <div>
                  <label className="text-xs text-gray-400 mb-2 block">
                    Price Range
                  </label>
                  <Select value={priceRange} onValueChange={setPriceRange}>
                    <SelectTrigger className="bg-[#0a0a0f] border-white/10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0f0f14] border-white/10">
                      <SelectItem value="all">All Prices</SelectItem>
                      <SelectItem value="0-10">0 - 10 SUI</SelectItem>
                      <SelectItem value="10-50">10 - 50 SUI</SelectItem>
                      <SelectItem value="50-100">50 - 100 SUI</SelectItem>
                      <SelectItem value="100+">100+ SUI</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Separator className="bg-white/10" />

                <div>
                  <label className="text-xs text-gray-400 mb-2 block">
                    Sort By
                  </label>
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="bg-[#0a0a0f] border-white/10">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#0f0f14] border-white/10">
                      <SelectItem value="recent">Recently Listed</SelectItem>
                      <SelectItem value="oldest">Oldest</SelectItem>
                      <SelectItem value="price-low">Price: Low to High</SelectItem>
                      <SelectItem value="price-high">Price: High to Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="bg-[#0f0f14] border-white/10">
              <CardHeader>
                <CardTitle className="text-sm flex items-center gap-2">
                  <BarChart3 className="h-4 w-4" />
                  Your Stats
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Owned</span>
                  <span className="font-bold">
                    {nfts.filter((n) => n.owner === wallet.address).length}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Listed</span>
                  <span className="font-bold text-green-400">
                    {
                      nfts.filter(
                        (n) => n.owner === wallet.address && n.isListed
                      ).length
                    }
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Balance</span>
                  <span className="font-bold text-purple-400">
                    {wallet.balance.toFixed(2)} SUI
                  </span>
                </div>
              </CardContent>
            </Card>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-6">
            {/* Search and View Controls */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
              <div className="flex-1 w-full relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/40" />
                <Input
                  placeholder="Search NFTs by name or description..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-[#0f0f14] border-white/10 text-white placeholder:text-white/40 h-11"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setGridView("large")}
                  className={`border-white/10 ${
                    gridView === "large"
                      ? "bg-purple-500 hover:bg-purple-600"
                      : "hover:bg-white/5"
                  }`}
                >
                  <Grid3x3 className="h-4 w-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setGridView("small")}
                  className={`border-white/10 ${
                    gridView === "small"
                      ? "bg-purple-500 hover:bg-purple-600"
                      : "hover:bg-white/5"
                  }`}
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Results Count */}
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">
                {filteredNFTs.length} {filteredNFTs.length === 1 ? "item" : "items"}
              </p>
            </div>

            {/* NFT Grid */}
            {filteredNFTs.length === 0 ? (
              <Card className="bg-[#0f0f14] border-white/10">
                <CardContent className="text-center py-20">
                  <div className="h-16 w-16 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-8 w-8 text-white/40" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No NFTs Found</h3>
                  <p className="text-white/60 mb-6">
                    {filterType === "my-nfts"
                      ? "You don't own any NFTs yet. Start by minting your first one!"
                      : "No NFTs match your search criteria"}
                  </p>
                  {filterType === "my-nfts" && (
                    <Button
                      onClick={() => setMintDialogOpen(true)}
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 gap-2"
                    >
                      <Plus className="h-4 w-4" />
                      Mint Your First NFT
                    </Button>
                  )}
                </CardContent>
              </Card>
            ) : (
              <div
                className={`grid gap-6 ${
                  gridView === "large"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                    : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4"
                }`}
              >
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
          </main>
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