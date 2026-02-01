import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const Navbar4 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* MIX BLEND NAV - Adapts color based on background */}
      <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-start  bg-[#0000007f] text-white">
        
        {/* Logo - Pure Typography */}
        <div className="flex flex-col leading-none">
          <span className="text-xl font-bold tracking-tighter">ATELIER.</span>
          {/* <span className="text-[10px] uppercase tracking-[0.3em] opacity-70">Design Bureau</span> */}
        </div>

        {/* Center Text (Desktop) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 text-[10px] font-mono uppercase tracking-widest opacity-60">
           Est. 2025 — Zürich / Tokyo
        </div>

        {/* Menu Trigger */}
        <button 
          onClick={() => setIsOpen(true)}
          className="group flex items-center gap-3 uppercase text-xs tracking-widest font-bold"
        >
          <span className="hidden md:block group-hover:tracking-[0.3em] transition-all duration-500">Menu</span>
          <div className="flex flex-col gap-1.5">
 <div className="w-8 h-[1px] bg-white group-hover:w-12 transition-all duration-500"></div>
          <div className="w-8 h-[1px] bg-white group-hover:w-12 transition-all duration-500"></div>
          <div className="w-8 h-[1px] bg-white group-hover:w-12 transition-all duration-500"></div>
          </div>
         
        </button>
      </nav>

      {/* FULL SCREEN OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }} // Bezier for "Luxury" feel
            className="fixed inset-0 z-[60] bg-[#0a0a0a] text-white flex flex-col justify-between p-8 md:p-16"
          >
            {/* Overlay Header */}
            <div className="flex justify-between items-start">
               <div className="flex flex-col leading-none">
                  <span className="text-xl font-bold tracking-tighter">ATELIER.</span>
               </div>
               <button onClick={() => setIsOpen(false)} className="flex items-center gap-2 group">
                  <span className="text-xs uppercase tracking-widest">Close</span>
                  <div className="bg-white rounded-full p-1 group-hover:rotate-90 transition-transform duration-500">
                     <X size={20} className="text-black" />
                  </div>
               </button>
            </div>

            {/* Huge Links */}
            <div className="flex flex-col gap-0">
               {["Work", "Studio", "Expertise", "Journal", "Contact"].map((item, i) => (
                  <motion.a
                    key={item}
                    href="#"
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: -100, opacity: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1), duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
                    className="text-6xl md:text-7xl font-light tracking-tighter hover:italic hover:pl-10 transition-all duration-500 border-b border-white/10 pb-4 md:pb-8 flex items-baseline justify-between group"
                  >
                     <span>{item}</span>
                     <span className="text-xl md:text-3xl opacity-0 group-hover:opacity-100 transition-opacity">
                        (0{i+1})
                     </span>
                  </motion.a>
               ))}
            </div>

            {/* Footer Info */}
            <div className="flex justify-between items-end text-xs md:text-sm text-neutral-500 uppercase tracking-widest">
               <div>
                  Based in Switzerland.<br/>
                  Operating Worldwide.
               </div>
               <div className="flex gap-6">
                  <a href="#" className="hover:text-white transition-colors">Instagram</a>
                  <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar4;