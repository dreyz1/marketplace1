export default function BlendedNFTCard() {
  return (
    <div className="bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-3xl overflow-hidden border border-purple-500/20 backdrop-blur-sm max-w-sm">
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-purple-600 via-pink-500 to-purple-800">
        <img 
          src="/statue-coin.png" 
          alt="ACT Token NFT" 
          className="w-full h-full object-cover mix-blend-overlay opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-purple-600/50 via-pink-500/50 to-purple-800/50 mix-blend-multiply"></div>
      </div>
      <div className="p-6 bg-black/40">
        <div className="flex justify-between items-center mb-4">
          <div>
            <div className="text-gray-400 text-sm mb-1">Current bid</div>
            <div className="text-2xl font-bold text-white">1.00 SUI</div>
          </div>
          <div className="text-right">
            <div className="text-gray-400 text-sm mb-1">Ends in</div>
            <div className="font-mono text-white">00 : 00 : 00</div>
          </div>
        </div>
      </div>
    </div>
  );
}
