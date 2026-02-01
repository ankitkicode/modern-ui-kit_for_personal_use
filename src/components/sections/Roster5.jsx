import React, { useState } from "react";
import { motion } from "framer-motion";
import { Crosshair, Shield, Zap, Target, MousePointer2 } from "lucide-react";

// --- ROSTER DATA ---
const players = [
  {
    id: 1,
    ign: "VOID_WALKER",
    name: "Alex Mercer",
    role: "Duelist",
    kda: "2.4",
    winRate: "68%",
    img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974&auto=format&fit=crop", // Placeholder: Replace with transparent PNG of gamer for best results
    icon: Crosshair,
  },
  {
    id: 2,
    ign: "PHANTOM",
    name: "Sarah Jenkin",
    role: "Controller",
    kda: "1.9",
    winRate: "72%",
    img: "https://images.unsplash.com/photo-1615586663321-7299a9a30431?q=80&w=1974&auto=format&fit=crop",
    icon: Shield,
  },
  {
    id: 3,
    ign: "NITRO",
    name: "Marcus Chen",
    role: "Entry Frag",
    kda: "3.1",
    winRate: "65%",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
    icon: Zap,
  },
  {
    id: 4,
    ign: "DEADSHOT",
    name: "Elena G.",
    role: "Sniper",
    kda: "4.5",
    winRate: "80%",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
    icon: Target,
  },
];

// --- PLAYER CARD COMPONENT ---
const PlayerCard = ({ player, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      viewport={{ once: true }}
      className="group relative w-full h-[500px] cursor-pointer"
    >
      {/* THE CONTAINER IS SKEWED (-12deg)
         But the inner content is UN-SKEWED (12deg) to keep images straight.
      */}
      <div className="absolute inset-0 transform -skew-x-12 overflow-hidden border-2 border-zinc-800 group-hover:border-[#ff003c] transition-colors duration-300 bg-[#111]">
        
        {/* Background Image (Un-skewed) */}
        <div className="absolute inset-[-20%] transform skew-x-12">
           <img 
             src={player.img} 
             alt={player.ign} 
             className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
           />
           {/* Dark Gradient Overlay */}
           <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity"></div>
        </div>

        {/* Content Overlay (Un-skewed) */}
        <div className="absolute inset-0 transform skew-x-12 p-8 flex flex-col justify-end">
           
           {/* Role Badge */}
           <div className="flex items-center gap-2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
              <player.icon size={16} className="text-[#ff003c]" />
              <span className="text-[#ff003c] font-black uppercase text-xs tracking-widest">{player.role}</span>
           </div>

           {/* IGN (In Game Name) */}
           <h3 className="text-4xl md:text-5xl font-black italic text-white tracking-tighter uppercase mb-1 leading-[0.85] group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-400 transition-all">
              {player.ign}
           </h3>
           
           {/* Real Name */}
           <p className="text-zinc-500 font-bold uppercase text-sm tracking-wider mb-6 group-hover:text-white transition-colors">
              {player.name}
           </p>

           {/* Stats Reveal */}
           <div className="h-0 group-hover:h-16 overflow-hidden transition-all duration-300">
              <div className="flex gap-8 border-t-2 border-[#ff003c] pt-4">
                 <div>
                    <span className="block text-xs text-zinc-400 uppercase font-bold">K/D Ratio</span>
                    <span className="block text-xl font-black text-white">{player.kda}</span>
                 </div>
                 <div>
                    <span className="block text-xs text-zinc-400 uppercase font-bold">Win Rate</span>
                    <span className="block text-xl font-black text-white">{player.winRate}</span>
                 </div>
              </div>
           </div>

        </div>

        {/* Flash Effect on Hover */}
        <div className="absolute inset-0 bg-white opacity-0 group-hover:animate-flash pointer-events-none z-20"></div>
        
      </div>
    </motion.div>
  );
};

// --- MAIN SECTION ---
const Roster5 = () => {
  return (
    <section className="bg-[#050505] py-32 relative overflow-hidden">
      
      {/* Background Graphic: Giant Text */}
      <div className="absolute top-20 left-0 w-full overflow-hidden leading-none z-0 pointer-events-none opacity-5 select-none">
         <h1 className="text-[20vw] font-black text-white italic uppercase whitespace-nowrap -ml-20">
            Active Roster
         </h1>
      </div>

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-20">
           <div>
              <div className="flex items-center gap-2 mb-2">
                 <div className="w-10 h-[2px] bg-[#ff003c]"></div>
                 <span className="text-[#ff003c] font-bold uppercase tracking-widest text-sm">Squad Alpha</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black italic uppercase text-white tracking-tighter">
                 Meet The <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff003c] to-purple-600">Legends</span>
              </h2>
           </div>
           
           <div className="flex gap-4 mt-8 md:mt-0">
              <button className="w-12 h-12 border-2 border-zinc-800 hover:border-[#ff003c] hover:bg-[#ff003c] flex items-center justify-center text-white transition-colors transform -skew-x-12">
                 <div className="transform skew-x-12">{"<"}</div>
              </button>
              <button className="w-12 h-12 border-2 border-zinc-800 hover:border-[#ff003c] hover:bg-[#ff003c] flex items-center justify-center text-white transition-colors transform -skew-x-12">
                 <div className="transform skew-x-12">{">"}</div>
              </button>
           </div>
        </div>

        {/* The Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
           {players.map((player, index) => (
              <PlayerCard key={player.id} player={player} index={index} />
           ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-24 text-center">
           <p className="text-zinc-500 font-bold uppercase tracking-widest text-sm mb-4">
              Think you have what it takes?
           </p>
           <button className="group relative px-12 py-4 bg-white text-black font-black uppercase tracking-wider transform -skew-x-12 hover:bg-[#ff003c] hover:text-white transition-all duration-200">
              <span className="flex items-center gap-2 transform skew-x-12 relative z-10">
                 <MousePointer2 size={18} /> Apply for Tryouts
              </span>
           </button>
        </div>

      </div>

      <style jsx>{`
         @keyframes flash {
            0% { opacity: 0.3; }
            100% { opacity: 0; }
         }
         .animate-flash {
            animation: flash 0.3s ease-out forwards;
         }
      `}</style>
    </section>
  );
};

export default Roster5;