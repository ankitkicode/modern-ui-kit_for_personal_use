import React from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Zap, Layers, Command, Hexagon } from "lucide-react";

const logos = [
  { name: "Acme Corp", icon: Hexagon },
  { name: "Global Bank", icon: Globe },
  { name: "SaaS Inc", icon: Layers },
  { name: "DevTools", icon: Command },
  { name: "NextGen", icon: Zap },
  { name: "Quantum", icon: Cpu },
];

const Logos8 = () => {
  return (
    <section className="bg-[#050505] py-12 border-y border-white/5 overflow-hidden relative">
      
      {/* Fade Masks */}
      <div className="absolute top-0 left-0 h-full w-20 md:w-40 bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none"></div>
      <div className="absolute top-0 right-0 h-full w-20 md:w-40 bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none"></div>

      <div className="flex">
        <motion.div 
          animate={{ x: "-50%" }}
          transition={{ duration: 30, ease: "linear", repeat: Infinity }}
          className="flex items-center gap-16 md:gap-32 pr-16 md:pr-32"
        >
          {[...logos, ...logos, ...logos].map((logo, i) => (
            <div key={i} className="flex items-center gap-3 text-zinc-500 hover:text-white transition-colors cursor-pointer group">
               <logo.icon size={32} className="group-hover:text-pink-500 transition-colors" />
               <span className="text-xl font-bold tracking-tight">{logo.name}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Logos8;