import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Clock, ArrowUpRight, Zap, ArrowRight } from "lucide-react";

// --- DUMMY DATA ---
const drops = [
  {
    id: 1,
    title: "NEON_GENESIS_01",
    creator: "@cyber_punk",
    price: "4.20 ETH",
    timeLeft: "02h 45m 12s",
    likes: 240,
    image: "https://images.unsplash.com/photo-1633469924738-52101af51d87?q=80&w=1974&auto=format&fit=crop",
    category: "3D Art"
  },
  {
    id: 2,
    title: "VOID_WALKER",
    creator: "@null_ptr",
    price: "2.50 ETH",
    timeLeft: "05h 12m 30s",
    likes: 185,
    image: "https://images.unsplash.com/photo-1618172193622-9380e219ad0a?q=80&w=2070&auto=format&fit=crop",
    category: "Abstract"
  },
  {
    id: 3,
    title: "CHROMATIC_SOUL",
    creator: "@prism_labs",
    price: "8.00 ETH",
    timeLeft: "01h 05m 00s",
    likes: 542,
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
    category: "3D Art"
  },
  {
    id: 4,
    title: "MECH_RUNNER",
    creator: "@robo_v2",
    price: "1.25 ETH",
    timeLeft: "12h 00m 00s",
    likes: 92,
    image: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?q=80&w=2508&auto=format&fit=crop",
    category: "Character"
  },
  {
    id: 5,
    title: "DATA_STORM",
    creator: "@glitch_god",
    price: "3.75 ETH",
    timeLeft: "08h 30m 15s",
    likes: 310,
    image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop",
    category: "Abstract"
  },
  {
    id: 6,
    title: "ETHEREAL_GATE",
    creator: "@crypto_wiz",
    price: "12.5 ETH",
    timeLeft: "00h 45m 20s",
    likes: 850,
    image: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=1976&auto=format&fit=crop",
    category: "Landscape"
  },
];

const categories = ["Live Auctions", "Top Rated", "Trending", "New Arrivals"];

// --- CARD COMPONENT ---
const DropCard = ({ item }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="group relative bg-[#0a0a0a] border border-white/10 overflow-hidden hover:border-[#00ff9d] transition-colors duration-300"
    >
      {/* --- Image Section with Glitch Hover --- */}
      <div className="relative aspect-square overflow-hidden bg-[#111]">
        {/* Main Image */}
        <img 
          src={item.image} 
          alt={item.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        
        {/* Glitch Overlay (Visible on Hover) */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none mix-blend-color-dodge">
             <div className="w-full h-full bg-[#00ff9d]/20" />
        </div>

        {/* Top Overlay UI */}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-start opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
           <div className="bg-black/70 backdrop-blur-md px-3 py-1 text-[#00ff9d] text-[10px] font-bold uppercase tracking-widest border border-[#00ff9d]/30">
              Live
           </div>
           <button className="w-8 h-8 bg-black/70 backdrop-blur-md rounded-full flex items-center justify-center text-white hover:bg-[#00ff9d] hover:text-black transition-colors">
              <Heart size={14} />
           </button>
        </div>

        {/* Bottom Slide-Up Action */}
        <div className="absolute bottom-0 left-0 w-full p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-12">
           <button className="w-full py-3 bg-[#00ff9d] text-black font-bold uppercase tracking-wider text-xs hover:bg-white transition-colors clip-button">
              Place Bid
           </button>
        </div>
      </div>

      {/* --- Info Section --- */}
      <div className="p-5 relative z-20 bg-[#0a0a0a]">
        <div className="flex justify-between items-start mb-4">
           <div>
              <h3 className="text-white font-bold text-lg tracking-wide group-hover:text-[#00ff9d] transition-colors">{item.title}</h3>
              <p className="text-zinc-500 text-xs font-mono mt-1">{item.creator}</p>
           </div>
           <div className="text-right">
              <p className="text-zinc-500 text-[10px] uppercase">Current Bid</p>
              <div className="flex items-center gap-1 text-white font-mono font-bold">
                 <Zap size={12} className="text-[#00ff9d] fill-[#00ff9d]" /> {item.price}
              </div>
           </div>
        </div>

        <div className="pt-4 border-t border-white/5 flex justify-between items-center text-xs font-mono text-zinc-400">
           <div className="flex items-center gap-2">
              <Clock size={12} />
              <span>{item.timeLeft}</span>
           </div>
           <div className="flex items-center gap-1 group-hover:text-white transition-colors cursor-pointer">
              View Details <ArrowRight size={12} />
           </div>
        </div>
      </div>
      
    </motion.div>
  );
};

// --- MAIN SECTION ---
const LiveDrops = () => {
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <section className="bg-black py-32 px-6 relative">
      
      {/* Grid Lines Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:100px_100px] pointer-events-none"></div>

      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div>
              <motion.div 
                 initial={{ opacity: 0, x: -20 }}
                 whileInView={{ opacity: 1, x: 0 }}
                 className="flex items-center gap-2 text-[#00ff9d] font-mono text-xs tracking-widest uppercase mb-4"
              >
                 <span className="w-2 h-2 bg-[#00ff9d] rounded-full animate-pulse"></span>
                 Marketplace
              </motion.div>
              <motion.h2 
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 className="text-5xl md:text-7xl font-black text-white tracking-tighter uppercase"
              >
                 Live <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9d] to-purple-600">Drops</span>
              </motion.h2>
           </div>

           {/* Filter Tabs */}
           <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                 <button 
                   key={cat}
                   onClick={() => setActiveTab(cat)}
                   className={`px-6 py-2 rounded-full border text-xs font-mono uppercase tracking-wider transition-all ${
                     activeTab === cat 
                     ? "bg-[#00ff9d] border-[#00ff9d] text-black font-bold" 
                     : "bg-transparent border-zinc-800 text-zinc-500 hover:border-zinc-600 hover:text-white"
                   }`}
                 >
                    {cat}
                 </button>
              ))}
           </div>
        </div>

        {/* Drops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <AnimatePresence mode="popLayout">
              {drops.map((item) => (
                 <DropCard key={item.id} item={item} />
              ))}
           </AnimatePresence>
        </div>

        {/* View All Button */}
        <div className="mt-20 flex justify-center">
           <button className="group relative px-10 py-5 bg-transparent border border-white/20 text-white font-mono uppercase tracking-wider overflow-hidden hover:border-[#00ff9d] transition-colors">
              <span className="relative z-10 flex items-center gap-3 group-hover:text-black transition-colors">
                 View All Collections <ArrowRight size={18} />
              </span>
              <div className="absolute inset-0 bg-[#00ff9d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
           </button>
        </div>

      </div>

      <style jsx>{`
        .clip-button {
            clip-path: polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px);
        }
      `}</style>
    </section>
  );
};

export default LiveDrops;