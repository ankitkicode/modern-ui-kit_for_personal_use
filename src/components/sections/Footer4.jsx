import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const Footer4 = () => {
  return (
    <footer className="bg-[#0a0a0a] text-white pt-20 pb-8 overflow-hidden">
      
      {/* 1. TOP GRID (Contact & Links) */}
      <div className="max-w-[1600px] mx-auto px-8 mb-32">
         <div className="grid grid-cols-1 md:grid-cols-2 gap-20">
            
            {/* Call to Action */}
            <div>
               <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest block mb-8">
                  (Start a Project)
               </span>
               <a 
                 href="mailto:hello@atelier.com" 
                 className="group block"
               >
                  <h2 className="text-6xl md:text-8xl font-light leading-none tracking-tighter group-hover:opacity-50 transition-opacity duration-500">
                     Let's create <br/>
                     <span className="italic font-serif">history.</span>
                  </h2>
                  <div className="flex items-center gap-4 mt-8 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-neutral-400">
                     <span className="text-lg">hello@atelier.com</span>
                     <ArrowUpRight size={20} />
                  </div>
               </a>
            </div>

            {/* Links Grid */}
            <div className="grid grid-cols-2 gap-12 md:pl-20">
               <div>
                  <h4 className="font-mono text-xs text-neutral-500 uppercase tracking-widest mb-6">Sitemap</h4>
                  <ul className="space-y-4 text-sm font-light text-neutral-300">
                     {["Work", "Studio", "Journal", "Press", "Contact"].map(item => (
                        <li key={item}><a href="#" className="hover:text-white hover:underline underline-offset-4 decoration-neutral-700 transition-all">{item}</a></li>
                     ))}
                  </ul>
               </div>
               <div>
                  <h4 className="font-mono text-xs text-neutral-500 uppercase tracking-widest mb-6">Social</h4>
                  <ul className="space-y-4 text-sm font-light text-neutral-300">
                     {["Instagram", "LinkedIn", "Twitter/X", "Behance"].map(item => (
                        <li key={item}><a href="#" className="hover:text-white hover:underline underline-offset-4 decoration-neutral-700 transition-all">{item}</a></li>
                     ))}
                  </ul>
               </div>
               <div className="col-span-2 mt-8">
                  <h4 className="font-mono text-xs text-neutral-500 uppercase tracking-widest mb-6">Office</h4>
                  <p className="text-sm font-light text-neutral-300 leading-relaxed">
                     Bahnhofstrasse 12,<br/>
                     8001 Zürich, Switzerland
                  </p>
               </div>
            </div>

         </div>
      </div>

      {/* 2. INFINITE MARQUEE LOOP */}
      <div className="border-t border-white/10 pt-4 pb-20">
         <div className="flex overflow-hidden whitespace-nowrap">
            <motion.div 
               animate={{ x: "-50%" }}
               transition={{ duration: 30, ease: "linear", repeat: Infinity }}
               className="flex gap-12 items-center"
            >
               {[...Array(4)].map((_, i) => (
                  <span key={i} className="text-[12vw] md:text-[10vw] font-bold leading-none tracking-tighter text-transparent stroke-text uppercase select-none">
                     Atelier — Design — Bureau — 
                  </span>
               ))}
            </motion.div>
         </div>
      </div>

      {/* 3. COPYRIGHT */}
      <div className="px-8 flex justify-between items-end text-[10px] uppercase tracking-widest text-neutral-600 font-mono">
         <div>© 2025 Atelier.</div>
         <div>All Rights Reserved.</div>
      </div>

      <style jsx>{`
         .stroke-text {
            -webkit-text-stroke: 1px rgba(255, 255, 255, 0.2);
         }
      `}</style>
    </footer>
  );
};

export default Footer4;