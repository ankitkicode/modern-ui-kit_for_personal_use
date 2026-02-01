import React from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Star, Zap, Shield, ArrowRight } from "lucide-react";

// --- LOOT DATA ---
const products = [
  {
    id: 1,
    name: "Nexus Pro Jersey",
    price: "$85.00",
    tier: "LEGENDARY",
    color: "text-yellow-400",
    border: "border-yellow-500/50",
    bg: "bg-yellow-500/10",
    image: "https://images.unsplash.com/photo-1578768079052-aa76e52ff62e?q=80&w=2187&auto=format&fit=crop", // Placeholder
    stats: ["+10 Style", "+5 Agility"]
  },
  {
    id: 2,
    name: "Stealth Hoodie",
    price: "$110.00",
    tier: "EPIC",
    color: "text-purple-400",
    border: "border-purple-500/50",
    bg: "bg-purple-500/10",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=2187&auto=format&fit=crop",
    stats: ["+20 Comfort", "Stealth Mode"]
  },
  {
    id: 3,
    name: "Tactical Mousepad",
    price: "$45.00",
    tier: "RARE",
    color: "text-blue-400",
    border: "border-blue-500/50",
    bg: "bg-blue-500/10",
    image: "https://images.unsplash.com/photo-1629429408209-1f912961dbd8?q=80&w=2532&auto=format&fit=crop",
    stats: ["Precision Surface", "RGB Lighting"]
  },
];

// --- COMPONENT: Loot Card ---
const LootCard = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative bg-[#111] border-2 border-zinc-800 hover:border-white/50 transition-all duration-300 w-full h-[550px] flex flex-col overflow-hidden"
    >
      {/* Rarity Glow (Top Border) */}
      <div className={`absolute top-0 left-0 w-full h-1 ${item.bg.replace('/10', '')} shadow-[0_0_20px_currentColor] z-20`}></div>

      {/* --- Image Area (The Crate) --- */}
      <div className="relative h-[65%] w-full bg-[#0a0a0a] overflow-hidden flex items-center justify-center">
         {/* Holographic Grid Background (Visible on Hover) */}
         <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform scale-150 group-hover:rotate-12"></div>
         
         {/* Product Image */}
         <img 
            src={item.image} 
            alt={item.name} 
            className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500 ease-out relative z-10"
         />

         {/* Tier Badge */}
         <div className={`absolute top-4 left-4 ${item.bg} ${item.color} ${item.border} border px-3 py-1 text-[10px] font-black uppercase tracking-widest backdrop-blur-md transform -skew-x-12`}>
            {item.tier} Drop
         </div>
      </div>

      {/* --- Stats & Info Area --- */}
      <div className="flex-1 p-6 relative bg-[#111] z-20 border-t border-white/5 flex flex-col justify-between">
         
         <div>
            <div className="flex justify-between items-start mb-2">
               <h3 className="text-2xl font-black italic uppercase text-white tracking-tight">{item.name}</h3>
               <div className="text-xl font-bold text-[#ff003c]">{item.price}</div>
            </div>
            
            {/* Item Stats */}
            <div className="space-y-2 mt-4">
               {item.stats.map((stat, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-mono text-zinc-500 group-hover:text-zinc-300 transition-colors">
                     <div className="w-1 h-1 bg-white"></div>
                     {stat}
                  </div>
               ))}
            </div>
         </div>

         {/* Equip Button */}
         <button className="group/btn relative w-full py-4 bg-zinc-800 text-white font-bold uppercase tracking-widest overflow-hidden hover:bg-white hover:text-black transition-colors clip-corner">
            <span className="relative z-10 flex items-center justify-center gap-2">
               <ShoppingBag size={16} /> Equip Now
            </span>
            {/* Loading Bar Effect */}
            <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#ff003c] group-hover/btn:w-full transition-all duration-300"></div>
         </button>

      </div>
    </motion.div>
  );
};

// --- MAIN SECTION ---
const Merch5 = () => {
  return (
    <section className="bg-[#050505] py-32 relative overflow-hidden">
      
      {/* Industrial Background Accents */}
      <div className="absolute top-0 right-0 w-64 h-full border-l border-white/5 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none hidden lg:block"></div>
      <div className="absolute bottom-10 left-10 text-[20vw] font-black text-[#111] leading-none select-none pointer-events-none -z-0">
         GEAR
      </div>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
           <div>
              <span className="block text-[#ff003c] font-bold uppercase tracking-widest text-sm mb-2">
                 Nexus Armory
              </span>
              <h2 className="text-5xl md:text-7xl font-black italic uppercase text-white tracking-tighter">
                 Official <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">Loadout</span>
              </h2>
           </div>
           
           <a href="#" className="flex items-center gap-2 text-zinc-400 hover:text-[#ff003c] font-bold uppercase tracking-wider transition-colors group">
              Visit Full Store 
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
           </a>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
           {products.map((item, index) => (
              <LootCard key={item.id} item={item} index={index} />
           ))}
        </div>

        {/* Limited Drop Banner */}
        <div className="mt-20 relative h-[300px] w-full bg-[#ff003c] flex items-center overflow-hidden group cursor-pointer clip-banner">
           {/* Background Video/Image */}
           <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center mix-blend-multiply opacity-50 group-hover:scale-105 transition-transform duration-700"></div>
           
           <div className="relative z-10 px-8 md:px-20 w-full flex flex-col md:flex-row justify-between items-center">
              <div>
                 <div className="bg-black text-white text-xs font-bold px-3 py-1 inline-block mb-4 transform -skew-x-12">
                    LIMITED TIME EVENT
                 </div>
                 <h3 className="text-4xl md:text-6xl font-black italic uppercase text-white tracking-tighter mb-2">
                    Worlds 2025 <br/> Collector's Kit
                 </h3>
              </div>
              
              <div className="mt-8 md:mt-0">
                 <button className="w-20 h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ArrowRight size={32} className="text-[#ff003c]" />
                 </button>
              </div>
           </div>
        </div>

      </div>

      <style jsx>{`
         .clip-corner {
            clip-path: polygon(0 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%);
         }
         .clip-banner {
            clip-path: polygon(0 0, 100% 0, 100% 85%, 95% 100%, 0 100%);
         }
      `}</style>
    </section>
  );
};

export default Merch5;