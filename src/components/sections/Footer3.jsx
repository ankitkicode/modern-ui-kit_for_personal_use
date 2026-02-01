import React, { useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Disc, Twitter, Github, MessageCircle, Send, Radio } from "lucide-react";

// --- SUB-COMPONENT: Glitch Link ---
const GlitchLink = ({ href, text }) => {
  return (
    <motion.a
      href={href}
      className="block text-zinc-500 font-mono text-sm uppercase tracking-widest relative overflow-hidden group w-fit"
      whileHover="hover"
    >
      <span className="relative z-10 group-hover:text-[#00ff9d] transition-colors duration-100">
        {text}
      </span>
      <motion.span
        className="absolute top-0 left-0 z-0 text-[#00ff9d] opacity-0"
        variants={{
          hover: {
            opacity: [0, 1, 0, 1, 0],
            x: [0, -2, 2, -1, 0],
            transition: { duration: 0.3 }
          }
        }}
      >
        {text}
      </motion.span>
      <div className="h-[1px] w-full bg-[#00ff9d] absolute bottom-0 left-0 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
    </motion.a>
  );
};

// --- SUB-COMPONENT: Magnetic Social Button ---
const SocialBtn = ({ icon: Icon, label }) => {
  return (
    <button className="group relative w-12 h-12 border border-zinc-800 bg-zinc-900/50 flex items-center justify-center overflow-hidden transition-all hover:border-[#00ff9d]">
      <div className="absolute inset-0 bg-[#00ff9d] translate-y-full group-hover:translate-y-0 transition-transform duration-200"></div>
      <Icon size={20} className="relative z-10 text-zinc-400 group-hover:text-black transition-colors" />
    </button>
  );
};

// --- SUB-COMPONENT: Massive Hover Text ---
const MassiveCall = () => {
  const [hovered, setHovered] = useState(false);
  
  return (
    <div 
      className="relative border-y border-zinc-800 py-20 overflow-hidden cursor-pointer group bg-black"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Moving Background Pattern on Hover */}
      <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]`}></div>
      <motion.div 
        className="absolute inset-0 bg-[#00ff9d]/5 scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-bottom"
      />

      <div className="max-w-[1400px] mx-auto px-6 relative z-10">
        <div className="overflow-hidden">
           <motion.h1 
             className="text-[12vw] leading-[0.8] font-black tracking-tighter text-white uppercase mix-blend-difference"
             animate={{ x: hovered ? -20 : 0 }}
             transition={{ duration: 0.5, ease: "circOut" }}
           >
             JOIN_THE
           </motion.h1>
        </div>
        <div className="overflow-hidden flex items-center justify-end">
           <motion.h1 
             className="text-[12vw] leading-[0.8] font-black tracking-tighter text-transparent stroke-white uppercase"
             style={{ WebkitTextStroke: "2px white" }}
             animate={{ x: hovered ? 20 : 0, color: hovered ? "#00ff9d" : "transparent" }}
             transition={{ duration: 0.5, ease: "circOut" }}
           >
             RESISTANCE
           </motion.h1>
        </div>
      </div>
      
      {/* Floating Arrow */}
      <motion.div 
        className="absolute top-1/2 left-1/2 text-[#00ff9d] opacity-0 group-hover:opacity-100 pointer-events-none"
        animate={{ rotate: hovered ? 45 : 0, scale: hovered ? 1 : 0 }}
      >
         <ArrowUpRight size={100} />
      </motion.div>
    </div>
  );
};

const Footer3 = () => {
  return (
    <footer className="bg-black text-white relative pt-20">
      
      {/* 1. CALL TO ACTION */}
      <MassiveCall />

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          
          {/* Left: Newsletter Terminal */}
          <div>
             <div className="flex items-center gap-2 text-[#00ff9d] font-mono text-xs mb-6">
                <span className="animate-pulse">_</span> 
                INITIALIZE_UPLINK
             </div>
             <h3 className="text-3xl font-bold mb-6 font-mono">
               STAY AHEAD OF THE BLOCK.
             </h3>
             <form className="relative max-w-md group">
                <input 
                  type="email" 
                  placeholder="enter_email_address..." 
                  className="w-full bg-zinc-900/30 border-b border-zinc-700 py-4 px-2 text-white font-mono placeholder:text-zinc-600 focus:outline-none focus:border-[#00ff9d] transition-colors"
                />
                <button className="absolute right-0 top-0 bottom-0 text-zinc-500 hover:text-[#00ff9d] transition-colors">
                   <Send size={20} />
                </button>
                <div className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#00ff9d] group-hover:w-full transition-all duration-700"></div>
             </form>
             <p className="mt-4 text-xs text-zinc-600 font-mono">
                By subscribing, you agree to the encryption protocols.
             </p>
          </div>

          {/* Right: Sitemap & Socials */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-10">
             <div>
                <h4 className="font-bold mb-6 text-white">PROTOCOL</h4>
                <div className="space-y-4">
                   <GlitchLink href="#" text="Governance" />
                   <GlitchLink href="#" text="Tokenomics" />
                   <GlitchLink href="#" text="Whitepaper" />
                   <GlitchLink href="#" text="Audits" />
                </div>
             </div>
             <div>
                <h4 className="font-bold mb-6 text-white">NETWORK</h4>
                <div className="space-y-4">
                   <GlitchLink href="#" text="Validators" />
                   <GlitchLink href="#" text="Explorers" />
                   <GlitchLink href="#" text="Bridge" />
                   <GlitchLink href="#" text="Status" />
                </div>
             </div>
             <div>
                <h4 className="font-bold mb-6 text-white">SOCIAL_LAYER</h4>
                <div className="flex gap-2">
                   <SocialBtn icon={Twitter} />
                   <SocialBtn icon={Github} />
                   <SocialBtn icon={MessageCircle} />
                </div>
             </div>
          </div>

        </div>
      </div>

      {/* 3. SYSTEM STATUS BAR */}
      <div className="border-t border-zinc-900 bg-[#050505] py-2">
         <div className="max-w-[1400px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
            
            <div className="flex gap-6">
               <span className="hover:text-white cursor-pointer transition-colors">© 2025 NEXUS LABS</span>
               <span className="hover:text-white cursor-pointer transition-colors">PRIVACY_HASH</span>
               <span className="hover:text-white cursor-pointer transition-colors">TERMS_OF_EXECUTION</span>
            </div>

            <div className="flex items-center gap-6 mt-2 md:mt-0">
               <div className="flex items-center gap-2">
                  <Radio size={10} className="text-[#00ff9d] animate-pulse" />
                  <span>MAINNET: LIVE</span>
               </div>
               <div className="hidden md:block">
                  BLOCK: #18,293,002
               </div>
               <div className="flex items-center gap-2 text-green-500">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full"></div>
                  <span>ALL SYSTEMS OPERATIONAL</span>
               </div>
            </div>

         </div>
      </div>

    </footer>
  );
};

export default Footer3;