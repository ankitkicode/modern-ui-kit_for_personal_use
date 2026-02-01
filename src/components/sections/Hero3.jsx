import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion";
import { ArrowRight, Disc, Zap, Copy, ExternalLink, Activity, Hexagon } from "lucide-react";

// --- ASSETS ---
const NFT_IMAGE = "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop";

// --- SUB-COMPONENT: Reactive Dot Grid (Background) ---
const ReactiveGrid = () => {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  useEffect(() => {
    const handleMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
      {/* Moving Spotlight revealing grid */}
      <motion.div
        className="absolute inset-0 opacity-20"
        style={{
          background: useMotionTemplate`radial-gradient(
            600px circle at ${mouseX}px ${mouseY}px,
            rgba(0, 255, 157, 0.15),
            transparent 80%
          )`
        }}
      />
    </div>
  );
};

// --- SUB-COMPONENT: Aggressive Glitch Header ---
const GlitchHeader = ({ text }) => {
  return (
    <div className="relative inline-block group mb-2">
      <h1 className="text-7xl md:text-[9rem] font-black tracking-tighter text-white leading-[0.9] relative z-10 mix-blend-normal">
        {text}
      </h1>
      {/* Cyan Layer */}
      <motion.h1
        className="absolute top-0 left-0 text-7xl md:text-[9rem] font-black tracking-tighter text-[#00ff9d] opacity-0 group-hover:opacity-100 -z-10 leading-[0.9]"
        animate={{ x: [-3, 3, -3], y: [1, -1, 0] }}
        transition={{ repeat: Infinity, duration: 0.1, repeatType: "mirror" }}
      >
        {text}
      </motion.h1>
      {/* Magenta Layer */}
      <motion.h1
        className="absolute top-0 left-0 text-7xl md:text-[9rem] font-black tracking-tighter text-[#ff00ff] opacity-0 group-hover:opacity-100 -z-20 leading-[0.9] mix-blend-screen"
        animate={{ x: [3, -3, 3], y: [-1, 1, 0] }}
        transition={{ repeat: Infinity, duration: 0.15, repeatType: "mirror" }}
      >
        {text}
      </motion.h1>
    </div>
  );
};

// --- SUB-COMPONENT: Prism Holo Card ---
const PrismCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    x.set((clientX - left) / width - 0.5);
    y.set((clientY - top) / height - 0.5);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const rotateX = useTransform(mouseY, [-0.5, 0.5], [20, -20]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-20, 20]);
  
  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[340px] h-[480px] md:w-[450px] md:h-[600px] perspective-1000 group cursor-pointer"
    >
        {/* Floating Elements (Parallax) */}
        <motion.div 
           style={{ x: useTransform(mouseX, [-0.5, 0.5], [-40, 40]), y: useTransform(mouseY, [-0.5, 0.5], [-20, 20]), z: 50 }}
           className="absolute -top-12 -right-12 w-24 h-24 bg-[#00ff9d] rounded-full blur-[50px] opacity-60 pointer-events-none mix-blend-screen"
        />

        {/* Card Container */}
        <div className="absolute inset-0 bg-[#0a0a0a] rounded-[2rem] border border-white/20 overflow-hidden shadow-2xl">
            
            {/* Image Layer */}
            <div className="relative w-full h-full">
                <img src={NFT_IMAGE} alt="NFT" className="w-full h-full object-cover scale-110 group-hover:scale-100 transition-transform duration-700 filter contrast-125" />
                
                {/* Scanline Texture */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-10"></div>
                
                {/* Prism Glare */}
                <motion.div 
                    className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent z-20"
                    style={{ 
                        opacity: useTransform(mouseX, [-0.5, 0.5], [0, 0.5]),
                        background: useMotionTemplate`linear-gradient(${useTransform(mouseX, [-0.5, 0.5], [100, 250])}deg, transparent, rgba(255,255,255,0.4) 40%, rgba(0,255,157,0.2) 60%, transparent)` 
                    }}
                />

                {/* HUD Overlay */}
                <div className="absolute inset-0 p-6 flex flex-col justify-between z-30 font-mono">
                    <div className="flex justify-between items-start">
                        <div className="bg-black/50 backdrop-blur-md border border-white/20 px-3 py-1 rounded text-[#00ff9d] text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                           <Hexagon size={12} fill="currentColor" /> Genesis
                        </div>
                        <div className="bg-black/50 backdrop-blur-md border border-white/20 px-3 py-1 rounded text-white text-xs font-bold">
                           1 of 1
                        </div>
                    </div>
                    
                    {/* Floating Info Box */}
                    <motion.div 
                       style={{ z: 30, transform: "translateZ(30px)" }}
                       className="bg-[#0a0a0a]/90 backdrop-blur-xl border border-[#00ff9d]/30 p-4 rounded-xl translate-y-4 group-hover:translate-y-0 transition-transform duration-500"
                    >
                        <h3 className="text-xl font-bold text-white mb-1">CYBER_DRAGON #09</h3>
                        <div className="flex justify-between items-end border-t border-white/10 pt-3 mt-3">
                            <div>
                                <div className="text-[10px] text-zinc-500 uppercase">Highest Bid</div>
                                <div className="text-[#00ff9d] font-bold text-lg">42.5 ETH</div>
                            </div>
                            <div className="text-right">
                                <div className="text-[10px] text-zinc-500 uppercase">Ends In</div>
                                <div className="text-white font-mono">12h 45m</div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
        
        {/* Border Glow */}
        <div className="absolute -inset-0.5 bg-gradient-to-br from-[#00ff9d] to-purple-600 rounded-[2rem] opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500 -z-10"></div>
    </motion.div>
  );
};


const Hero3 = () => {
  return (
    <section className="relative min-h-screen bg-black text-white pt-32 pb-20 overflow-hidden flex flex-col justify-center">
      
      {/* 1. Reactive Background Grid */}
      <ReactiveGrid />
      
      <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* --- LEFT: Typography & Actions --- */}
        <div className="relative z-20">
           
           {/* Top Meta Tags */}
           <div className="flex flex-wrap items-center gap-4 mb-10 font-mono text-xs text-[#00ff9d]">
              <div className="flex items-center gap-2 px-2 py-1 bg-[#00ff9d]/10 border border-[#00ff9d]/30 rounded-sm">
                 <span className="w-2 h-2 bg-[#00ff9d] rounded-full animate-pulse"></span>
                 SYSTEM_ONLINE
              </div>
             
           </div>

           {/* Glitch Typography */}
           <div className="mb-8 leading-none">
              <GlitchHeader text="FUTURE" />
              <GlitchHeader text="RELICS" />
           </div>

           <p className="text-zinc-400 text-lg md:text-xl max-w-lg mb-12 font-mono border-l-2 border-[#00ff9d] pl-6 py-2 leading-relaxed bg-gradient-to-r from-[#00ff9d]/5 to-transparent">
              Own a piece of the digital frontier. <br/>
              <span className="text-white">Generative. Immutable. Eternal.</span>
           </p>

           {/* Brutalist Actions */}
           <div className="flex flex-col sm:flex-row gap-5">
              <button className="relative group px-10 py-5 bg-[#00ff9d] text-black font-black font-mono text-lg uppercase tracking-wider overflow-hidden clip-button">
                 <span className="relative z-10 flex items-center gap-3">
                    Start Collecting <ArrowRight size={22} />
                 </span>
                 {/* Hover Glitch Effect */}
                 <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-200 z-0"></div>
              </button>
              
              <button className="group px-10 py-5 bg-transparent border border-zinc-700 text-white font-mono uppercase tracking-wider hover:border-white transition-colors flex items-center gap-3">
                 <Activity size={18} className="text-zinc-500 group-hover:text-[#00ff9d] transition-colors" />
                 View Activity
              </button>
           </div>
           
           {/* Smart Contract Info */}
           <div className="mt-12 flex items-center gap-4 text-xs font-mono text-zinc-600">
               <div className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
                  <ExternalLink size={12} /> Etherscan
               </div>
               <div className="h-4 w-[1px] bg-zinc-800"></div>
               <div className="flex items-center gap-2 hover:text-white cursor-pointer transition-colors">
                  <Copy size={12} /> 0x82...3f1a
               </div>
           </div>

        </div>

        {/* --- RIGHT: 3D Prism Card --- */}
        <div className="flex justify-center lg:justify-end relative z-20">
           {/* Huge Number behind */}
           <div className="absolute -top-20 -right-20 text-[250px] font-black text-white/[0.03] pointer-events-none select-none leading-none z-0">
              01
           </div>
           <PrismCard />
        </div>

      </div>

      {/* --- BOTTOM: Tech Ticker --- */}
      <div className="absolute bottom-0 w-full border-t border-zinc-900 bg-black/80 backdrop-blur-sm z-30">
         <div className="flex overflow-hidden py-3">
             <motion.div 
                className="flex gap-16 whitespace-nowrap font-mono text-xs text-zinc-500 uppercase tracking-widest"
                animate={{ x: "-50%" }}
                transition={{ duration: 30, ease: "linear", repeat: Infinity }}
             >
                {[...Array(20)].map((_, i) => (
                   <span key={i} className="flex items-center gap-4">
                      <Zap size={10} className="text-[#00ff9d]" /> LATEST_BID: 42.5 ETH <span className="text-zinc-700">|</span> 
                      BLOCK: #1459203 <span className="text-zinc-700">|</span> 
                      GAS: 12 GWEI
                   </span>
                ))}
             </motion.div>
         </div>
      </div>

      <style jsx>{`
         .clip-button {
             clip-path: polygon(15px 0, 100% 0, 100% calc(100% - 15px), calc(100% - 15px) 100%, 0 100%, 0 15px);
         }
      `}</style>
    </section>
  );
};

export default Hero3;