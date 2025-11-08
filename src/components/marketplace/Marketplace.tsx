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
import AdminDashboard from "./AdminDashboard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  Search,
  TrendingUp,
  Flame,
  Sparkles,
  ChevronRight,
} from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { Badge } from "@/components/ui/badge";

export default function Marketplace() {
  const {
    wallet,
    nfts,
    filterType,
    setFilterType,
    searchQuery,
    setSearchQuery,
  } = useMarketplaceStore();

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
          nft.description.toLowerCase().includes(searchQuery.toLowerCase()),
      );
    }

    return filtered;
  }, [nfts, filterType, searchQuery, wallet.address]);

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

  const stats = useMemo(() => {
    const totalNFTs = nfts.length;
    const listedNFTs = nfts.filter((n) => n.isListed).length;
    const myNFTs = nfts.filter((n) => n.owner === wallet.address).length;
    return { totalNFTs, listedNFTs, myNFTs };
  }, [nfts, wallet.address]);

  return (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      {/* Header */}
      <header className="border-b border-white/10 bg-[#0a0a0f]/95 backdrop-blur supports-[backdrop-filter]:bg-[#0a0a0f]/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <Sparkles className="h-5 w-5 text-white" />
                </div>
                <span className="text-xl font-bold">SUIM.</span>
              </div>
              <nav className="hidden md:flex items-center gap-6 text-sm">
                <a
                  href="#"
                  className="text-white hover:text-purple-400 transition-colors"
                >
                  Home
                </a>
                <a
                  href="#"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  Discover
                </a>
                <a
                  href="#"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  Community
                </a>
                <a
                  href="#"
                  className="text-white/60 hover:text-white transition-colors"
                >
                  About
                </a>
              </nav>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="sm"
                className="hidden md:flex text-white/80 hover:text-white"
              >
                <Search className="h-4 w-4" />
              </Button>
              <WalletConnect />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {!wallet.connected ? (
          <>
            {/* Hero Section */}
            <div className="relative py-20 mb-16">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                  <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                    Discover, collect and sell{" "}
                    <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                      dope NFTs
                    </span>
                  </h1>
                  <p className="text-lg text-white/60 max-w-lg">
                    The world's first and largest digital marketplace for crypto
                    collectibles and non-fungible tokens (NFTs).
                  </p>
                  <div className="flex gap-4">
                    <Button
                      size="lg"
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      Explore
                    </Button>
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
                    >
                      Create
                    </Button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-6 pt-8">
                    <div>
                      <div className="text-3xl font-bold">0</div>
                      <div className="text-sm text-white/60">Artworks</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">0</div>
                      <div className="text-sm text-white/60">Artists</div>
                    </div>
                    <div>
                      <div className="text-3xl font-bold">0</div>
                      <div className="text-sm text-white/60">Auctions</div>
                    </div>
                  </div>
                </div>

                {/* Hero Image */}
                <div className="relative">
                  <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-8">
                    <img
                      src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&q=80"
                      alt="Featured NFT"
                      className="w-full h-[400px] object-cover rounded-xl"
                    />
                    <div className="absolute bottom-12 left-12 right-12 bg-black/60 backdrop-blur-xl rounded-xl p-4 border border-white/10">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-sm text-white/60">
                            Current Bid
                          </div>
                          <div className="text-2xl font-bold text-purple-400">
                            1.00 SUI
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-white/60">Ends in</div>
                          <div className="flex gap-2 text-lg font-semibold">
                            <span>00</span>:<span>00</span>:<span>00</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* How it works */}
            <div className="py-16 border-t border-white/10">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold mb-4 flex items-center justify-center gap-2">
                  How it works 👍
                </h2>
              </div>
              <div className="grid md:grid-cols-4 gap-8">
                {[
                  {
                    icon: "💼",
                    title: "Set up your wallet",
                    desc: "Connect your wallet to start trading NFTs",
                  },
                  {
                    icon: "📁",
                    title: "Create collection",
                    desc: "Upload your work and create your collection",
                  },
                  {
                    icon: "📝",
                    title: "Add your NFTs",
                    desc: "Add your NFTs to your collection",
                  },
                  {
                    icon: "💰",
                    title: "List them for sale",
                    desc: "Choose between auctions and fixed-price listings",
                  },
                ].map((item, i) => (
                  <div key={i} className="text-center space-y-3">
                    <div className="text-4xl mb-4">{item.icon}</div>
                    <h3 className="text-lg font-semibold">{item.title}</h3>
                    <p className="text-sm text-white/60">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <Tabs defaultValue="marketplace" className="space-y-8">
            <div className="flex items-center justify-between">
              <TabsList className="bg-white/5 border border-white/10">
                <TabsTrigger
                  value="marketplace"
                  className="data-[state=active]:bg-purple-500"
                >
                  Marketplace
                </TabsTrigger>
                <TabsTrigger
                  value="activity"
                  className="data-[state=active]:bg-purple-500"
                >
                  Activity
                </TabsTrigger>
                <TabsTrigger
                  value="admin"
                  className="data-[state=active]:bg-purple-500"
                >
                  Admin
                </TabsTrigger>
              </TabsList>

              <Button
                onClick={() => setMintDialogOpen(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 gap-2"
              >
                <Plus className="h-4 w-4" />
                Mint NFT
              </Button>
            </div>

            <TabsContent value="marketplace" className="space-y-8">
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
                  <Button
                    variant={filterType === "my-nfts" ? "default" : "outline"}
                    onClick={() => setFilterType("my-nfts")}
                    size="sm"
                    className={
                      filterType === "my-nfts"
                        ? "bg-purple-500 hover:bg-purple-600"
                        : "border-white/10 text-white/80 hover:bg-white/5"
                    }
                  >
                    My NFTs
                  </Button>
                </div>
              </div>

              {/* Section Header */}
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold flex items-center gap-2">
                  {filterType === "listed" ? (
                    <>
                      Live Auction <Flame className="h-6 w-6 text-orange-500" />
                    </>
                  ) : filterType === "my-nfts" ? (
                    "My Collection"
                  ) : (
                    <>
                      Hot Collection{" "}
                      <Flame className="h-6 w-6 text-orange-500" />
                    </>
                  )}
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-purple-400 hover:text-purple-300"
                >
                  View All <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>

              {/* NFT Grid */}
              {filteredNFTs.length === 0 ? (
                <div className="text-center py-20 border border-white/10 rounded-2xl bg-white/5">
                  <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-4">
                    <Sparkles className="h-8 w-8 text-white/40" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">No NFTs Found</h3>
                  <p className="text-white/60 mb-6">
                    {filterType === "my-nfts"
                      ? "You don't own any NFTs yet. Start by minting your first NFT!"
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
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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

            <TabsContent value="activity">
              <ActivityFeed />
            </TabsContent>

            <TabsContent value="admin">
              <AdminDashboard />
            </TabsContent>
          </Tabs>
        )}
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
