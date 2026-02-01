import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { CheckCircle, Circle, Lock, Crosshair, ChevronDown } from "lucide-react";

// --- DATA ---
const phases = [
  {
    id: "01",
    title: "GENESIS_MINT",
    status: "COMPLETED",
    desc: "Deployment of the Nexus smart contract on Ethereum Mainnet. Initial whitelist allocation and public minting event.",
    specs: ["10,000 Assets", "ERC-721A Optimized", "IPFS Storage"],
    active: true,
  },
  {
    id: "02",
    title: "TOKEN_AIRDROP",
    status: "LIVE_NOW",
    desc: "Distribution of $NEX utility tokens to all Genesis holders. Staking dashboard activation for passive yield generation.",
    specs: ["$NEX Liquidity Pool", "Staking v1.0", "DAO Governance"],
    active: true,
  },
  {
    id: "03",
    title: "THE_METAVERSE",
    status: "IN_PROGRESS",
    desc: "3D Rigging of all artifacts for sandbox integration. Launch of the proprietary 'Nexus City' virtual environment.",
    specs: ["Unreal Engine 5", "VR Compatible", "Digital Land"],
    active: false,
  },
  {
    id: "04",
    title: "PHYSICAL_BRIDGE",
    status: "LOCKED",
    desc: "Merch store unlock. 3D Printed collectibles sent to top tier holders. Real-world event in Tokyo.",
    specs: ["NFC Chip Merch", "IRL Events", "Brand Collabs"],
    active: false,
  },
];

// --- COMPONENT: Phase Card ---
const PhaseCard = ({ phase, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0.2, x: index % 2 === 0 ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ margin: "-20% 0px -20% 0px", once: false }}
      transition={{ duration: 0.6 }}
      className={`relative p-8 border ${
        phase.active ? "border-[#00ff9d] bg-[#00ff9d]/5" : "border-zinc-800 bg-zinc-900/20"
      } backdrop-blur-sm group hover:bg-zinc-900/80 transition-colors`}
    >
      {/* Connector Line to Center */}
      <div className={`absolute top-1/2 ${index % 2 === 0 ? "-right-12" : "-left-12"} w-12 h-[1px] bg-zinc-800 hidden md:block`}>
         <div className={`absolute top-1/2 -translate-y-1/2 ${index % 2 === 0 ? "right-0" : "left-0"} w-2 h-2 rounded-full ${phase.active ? "bg-[#00ff9d]" : "bg-zinc-800"}`}></div>
      </div>

      {/* Header */}
      <div className="flex justify-between items-start mb-6">
        <div className="font-mono text-4xl font-bold text-zinc-800 group-hover:text-zinc-700 transition-colors select-none">
           {phase.id}
        </div>
        <div className={`px-3 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border ${
            phase.status === "COMPLETED" ? "border-green-500 text-green-500" :
            phase.status === "LIVE_NOW" ? "border-[#00ff9d] text-black bg-[#00ff9d] animate-pulse" :
            "border-zinc-700 text-zinc-600"
        }`}>
            {phase.status}
        </div>
      </div>

      <h3 className={`text-2xl font-bold mb-4 tracking-tight ${phase.active ? "text-white" : "text-zinc-500"}`}>
        {phase.title}
      </h3>
      
      <p className="text-zinc-400 font-mono text-sm leading-relaxed mb-6">
        {phase.desc}
      </p>

      {/* Specs Grid */}
      <div className="grid grid-cols-1 gap-2">
         {phase.specs.map((spec, i) => (
            <div key={i} className="flex items-center gap-3 text-xs font-mono text-zinc-500 group-hover:text-[#00ff9d] transition-colors">
               <Crosshair size={12} /> {spec}
            </div>
         ))}
      </div>

      {/* Corner Accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#00ff9d] opacity-0 group-hover:opacity-100 transition-opacity"></div>
    </motion.div>
  );
};

const Roadmap = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <section ref={containerRef} className="bg-black py-32 relative overflow-hidden">
      
      {/* Hexagon Mesh Background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-color-dodge"></div>
      
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-32">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="inline-block border-b border-[#00ff9d] pb-2 mb-4"
           >
              <span className="font-mono text-[#00ff9d] text-xs tracking-[0.5em]">TRAJECTORY</span>
           </motion.div>
           <h2 className="text-5xl md:text-8xl font-black text-white tracking-tighter uppercase mb-6">
              Protocol <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-800">Roadmap</span>
           </h2>
        </div>

        {/* --- ROADMAP TIMELINE --- */}
        <div className="relative">
           
           {/* Center Beam (Background) */}
           <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-800 -translate-x-1/2 hidden md:block"></div>
           
           {/* Center Beam (Active/Filling) */}
           <motion.div 
              style={{ scaleY, transformOrigin: "top" }}
              className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-[#00ff9d] -translate-x-1/2 shadow-[0_0_20px_#00ff9d] hidden md:block z-20"
           >
              {/* Glowing Head of the beam */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#00ff9d] rounded-full shadow-[0_0_20px_#00ff9d] translate-y-1/2"></div>
           </motion.div>

           {/* Phases Container */}
           <div className="space-y-24">
              {phases.map((phase, index) => (
                 <div key={index} className={`flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0 ${index % 2 !== 0 ? "md:flex-row-reverse" : ""}`}>
                    
                    {/* Content Side */}
                    <div className="w-full md:w-[45%]">
                       <PhaseCard phase={phase} index={index} />
                    </div>

                    {/* Center Node (Mobile Hidden) */}
                    <div className="absolute left-1/2 -translate-x-1/2 w-12 h-12 bg-black border border-zinc-800 rounded-full hidden md:flex items-center justify-center z-30">
                       <div className={`w-3 h-3 rounded-full ${phase.active ? "bg-[#00ff9d] shadow-[0_0_10px_#00ff9d]" : "bg-zinc-800"}`}></div>
                    </div>

                    {/* Empty Side for Layout Balance */}
                    <div className="w-full md:w-[45%] hidden md:block"></div>

                 </div>
              ))}
           </div>

        </div>

        {/* Bottom CTA */}
        <div className="mt-32 text-center">
           <button className="group relative px-8 py-4 bg-zinc-900 border border-zinc-800 text-zinc-400 font-mono text-sm uppercase tracking-widest hover:text-[#00ff9d] hover:border-[#00ff9d] transition-all">
              <span className="flex items-center gap-2">
                 View Full Whitepaper <ChevronDown size={16} className="group-hover:translate-y-1 transition-transform" />
              </span>
           </button>
        </div>

      </div>
    </section>
  );
};

export default Roadmap;