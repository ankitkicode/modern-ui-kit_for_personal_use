import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, Zap, Crosshair } from "lucide-react";

const navLinks = ["Roster", "Tournaments", "Merch", "News"];

const GlitchLink = ({ text }) => {
  return (
    <a href="#" className="relative group px-4 py-2 block overflow-hidden transform -skew-x-12 font-bold uppercase tracking-wider text-sm">
      {/* Background Slash */}
      <div className="absolute inset-0 bg-[#ff003c] translate-y-full group-hover:translate-y-0 transition-transform duration-200 z-0"></div>
      {/* Text */}
      <span className="relative z-10 text-slate-300 group-hover:text-white transition-colors duration-200 inline-block transform skew-x-12">
        {text}
      </span>
    </a>
  );
};

const Navbar5 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 pt-4 px-4">
      {/* Main Slanted Container */}
      <div className="max-w-[1400px] mx-auto bg-[#0a0a0a]/90 backdrop-blur-md border-b-2 border-[#ff003c] transform -skew-x-6 p-1">
        
        <div className="flex justify-between items-center h-16 px-6 transform skew-x-6">
           
           {/* Logo */}
           <div className="flex items-center gap-2 font-black text-2xl tracking-tighter italic text-white uppercase">
              <Zap size={24} className="text-[#ff003c] fill-[#ff003c]" />
              <span>Nexus<span className="text-[#ff003c]">.GG</span></span>
           </div>

           {/* Desktop Links */}
           <div className="hidden md:flex items-center gap-1">
              {navLinks.map(link => (
                 <GlitchLink key={link} text={link} />
              ))}
           </div>

           {/* CTA & Mobile Toggle */}
           <div className="flex items-center gap-4">
              <button className="hidden md:flex group relative px-8 py-3 bg-[#ff003c] text-white font-bold uppercase tracking-wider transform -skew-x-12 hover:bg-white hover:text-[#ff003c] transition-colors overflow-hidden">
                 <span className="relative z-10 flex items-center gap-2 transform skew-x-12">
                    <Crosshair size={18} /> Join The Fight
                 </span>
                 {/* Button Glitch Overlay */}
                 <div className="absolute inset-0 bg-white mix-blend-overlay opacity-0 group-hover:opacity-30 animate-pulse z-0"></div>
              </button>
              
              <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                 {isOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
           </div>
        </div>
      </div>

      {/* Mobile Menu (Simple Slide for now) */}
      {isOpen && (
         <motion.div 
            initial={{ x: "100%" }} animate={{ x: 0 }}
            className="fixed inset-0 bg-[#0a0a0a] z-[60] flex flex-col items-center justify-center gap-8 md:hidden"
         >
             <button className="absolute top-8 right-8 text-white" onClick={() => setIsOpen(false)}>
               <X size={32} />
             </button>
            {navLinks.map(link => (
               <a key={link} href="#" className="text-4xl font-black uppercase text-white hover:text-[#ff003c] italic tracking-tighter">{link}</a>
            ))}
         </motion.div>
      )}
    </nav>
  );
};

export default Navbar5;