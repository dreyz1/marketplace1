import Marketplace from './marketplace/Marketplace';
import BlendedNFTCard from './BlendedNFTCard';
import WalletConnect from './marketplace/WalletConnect';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const navigate = useNavigate();

  const featuredNFTs = [
    {
      id: 1,
      name: "Cosmic Dreams #1",
      image:
        "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&q=80",
      price: "2.5 SUI",
      creator: "0x1234...5678",
    },
    {
      id: 2,
      name: "Digital Sunset #42",
      image:
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80",
      price: "1.8 SUI",
      creator: "0xabcd...efgh",
    },
    {
      id: 3,
      name: "Abstract Wave #7",
      image:
        "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=400&q=80",
      price: "3.2 SUI",
      creator: "0x9876...5432",
    },
  ];

  const communityPosts = [
    {
      id: 1,
      author: "CryptoArtist",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=CryptoArtist",
      content:
        "Just minted my latest collection! Check out the new pieces in the marketplace.",
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      author: "NFTCollector",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=NFTCollector",
      content:
        "Amazing community here! Loving the quality of art on this platform.",
      timestamp: "5 hours ago",
    },
    {
      id: 3,
      author: "DigitalCreator",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=DigitalCreator",
      content: "Sold my first NFT today! Thank you all for the support!",
      timestamp: "1 day ago",
    },
  ];

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black min-h-screen text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center font-bold">
              S
            </div>
            <span className="text-xl font-bold">SUIM.</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <button 
              onClick={() => scrollToSection('home')}
              className={`hover:text-pink-500 transition-colors ${activeSection === 'home' ? 'text-pink-500' : ''}`}
            >
              Home
            </button>
            <button 
              onClick={() => scrollToSection('discover')}
              className={`hover:text-pink-500 transition-colors ${activeSection === 'discover' ? 'text-pink-500' : ''}`}
            >
              Discover
            </button>
            <button 
              onClick={() => scrollToSection('community')}
              className={`hover:text-pink-500 transition-colors ${activeSection === 'community' ? 'text-pink-500' : ''}`}
            >
              Community
            </button>
            <button 
              onClick={() => scrollToSection('about')}
              className={`hover:text-pink-500 transition-colors ${activeSection === 'about' ? 'text-pink-500' : ''}`}
            >
              About
            </button>
            <button 
              onClick={() => navigate('/marketplace')}
              className="hover:text-pink-500 transition-colors"
            >
              Marketplace
            </button>
          </div>

          <WalletConnect />
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="pt-24 pb-16 px-4 min-h-screen flex items-center"
      >
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl md:text-7xl font-bold mb-6">
                Discover, collect and sell{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
                  dope NFTs
                </span>
              </h1>
              <p className="text-gray-400 text-lg mb-8">
                The world's first and largest digital marketplace for crypto
                collectibles and non-fungible tokens (NFTs).
              </p>
              <div className="flex gap-4 mb-12">
                <button
                  onClick={() => scrollToSection("discover")}
                  className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-8 py-3 rounded-lg font-semibold transition-all"
                >
                  Explore
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="bg-purple-600/20 hover:bg-purple-600/30 px-8 py-3 rounded-lg font-semibold transition-all border border-purple-600"
                >
                  Create
                </button>
              </div>

              <div className="flex gap-12">
                <div>
                  <div className="text-3xl font-bold">0</div>
                  <div className="text-gray-400 text-sm">Artworks</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">0</div>
                  <div className="text-gray-400 text-sm">Artists</div>
                </div>
                <div>
                  <div className="text-3xl font-bold">0</div>
                  <div className="text-gray-400 text-sm">Auctions</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <BlendedNFTCard />
            </div>
          </div>
        </div>
      </section>

      {/* Discover Section */}
      <section id="discover" className="py-16 px-4 min-h-screen">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Collections</h2>
            <p className="text-gray-400 text-lg">
              Explore trending NFTs from top creators
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredNFTs.map((nft) => (
              <div
                key={nft.id}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl overflow-hidden border border-purple-500/20 hover:border-pink-500/50 transition-all transform hover:-translate-y-2 cursor-pointer backdrop-blur-sm"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={nft.image}
                    alt={nft.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2">{nft.name}</h3>
                  <p className="text-gray-400 text-sm mb-4">by {nft.creator}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-pink-500">
                      {nft.price}
                    </span>
                    <button className="bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 px-6 py-2 rounded-lg transition-all">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Community Section */}
      <section
        id="community"
        className="py-16 px-4 min-h-screen bg-gradient-to-b from-purple-950/20 to-black"
      >
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Community Highlights</h2>
            <p className="text-gray-400 text-lg">
              Join thousands of creators and collectors
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {communityPosts.map((post) => (
              <div
                key={post.id}
                className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-6 border border-purple-500/20 hover:border-pink-500/50 transition-all backdrop-blur-sm"
              >
                <div className="flex items-center mb-4">
                  <img
                    src={post.avatar}
                    alt={post.author}
                    className="w-12 h-12 rounded-full mr-4 border-2 border-pink-500"
                  />
                  <div>
                    <h4 className="font-bold">{post.author}</h4>
                    <p className="text-sm text-gray-400">{post.timestamp}</p>
                  </div>
                </div>
                <p className="text-gray-300">{post.content}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 px-4 min-h-screen">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">About Our Marketplace</h2>
            <p className="text-gray-400 text-lg">
              Built on SUI blockchain for speed and security
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 text-center border border-purple-500/20 backdrop-blur-sm">
              <div className="text-6xl mb-4">🎨</div>
              <h3 className="text-2xl font-bold mb-3">Create</h3>
              <p className="text-gray-400">
                Mint your unique NFTs with custom metadata and showcase your
                creativity
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 text-center border border-purple-500/20 backdrop-blur-sm">
              <div className="text-6xl mb-4">💎</div>
              <h3 className="text-2xl font-bold mb-3">Collect</h3>
              <p className="text-gray-400">
                Discover and collect rare digital assets from talented creators
                worldwide
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl p-8 text-center border border-purple-500/20 backdrop-blur-sm">
              <div className="text-6xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-3">Trade</h3>
              <p className="text-gray-400">
                Buy and sell NFTs with instant transactions and low fees on SUI
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black border-t border-gray-800 py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="text-gray-400 mb-4">
            © 2025 SUI NFT Marketplace. All rights reserved.
          </p>
          <div className="flex justify-center gap-6">
            <a
              href="#"
              className="text-gray-400 hover:text-pink-500 transition-colors"
            >
              Terms
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-pink-500 transition-colors"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-pink-500 transition-colors"
            >
              Support
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}