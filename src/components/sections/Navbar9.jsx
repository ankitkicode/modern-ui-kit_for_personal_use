import React, { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const Navbar9 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* 1. TOP MARQUEE */}
      <div className="bg-black text-white py-2 overflow-hidden border-b-4 border-black font-mono text-sm font-bold uppercase tracking-widest relative z-50">
        <div className="flex whitespace-nowrap">
          <motion.div 
             animate={{ x: "-50%" }}
             transition={{ duration: 20, ease: "linear", repeat: Infinity }}
             className="flex gap-8"
          >
             {[...Array(10)].map((_, i) => (
                <span key={i}>💥 50% OFF FOR THE NEXT 24 HOURS • DON'T MISS OUT 💥</span>
             ))}
          </motion.div>
        </div>
      </div>

      {/* 2. MAIN NAVBAR */}
      <nav className="sticky top-0 z-40 bg-[#FFDE59] border-b-4 border-black px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
           
           {/* Brand */}
           <a href="#" className="text-3xl font-black italic tracking-tighter hover:-rotate-2 transition-transform">
              RETRO<span className="text-white text-stroke-black">POP</span>.
           </a>

           {/* Desktop Menu */}
           <div className="hidden md:flex items-center gap-8 font-bold text-lg">
              {["Features", "Pricing", "Blog", "Community"].map((link) => (
                 <a key={link} href="#" className="hover:underline decoration-4 underline-offset-4 decoration-black">
                    {link}
                 </a>
              ))}
           </div>

           {/* CTA Button */}
           <div className="hidden md:block">
              <button className="bg-[#FF914D] border-2 border-black px-6 py-3 font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">
                 Get Access
              </button>
           </div>

           {/* Mobile Toggle */}
           <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
              {isOpen ? <X size={32} strokeWidth={3} /> : <Menu size={32} strokeWidth={3} />}
           </button>

        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
         <motion.div 
            initial={{ height: 0 }} animate={{ height: "100vh" }}
            className="fixed inset-0 bg-white z-30 pt-32 px-6 border-t-4 border-black md:hidden"
         >
            <div className="flex flex-col gap-6 text-4xl font-black uppercase">
               {["Features", "Pricing", "Blog", "Community"].map((link) => (
                  <a key={link} href="#" className="border-b-4 border-black pb-2 hover:text-[#FF914D]">{link}</a>
               ))}
            </div>
         </motion.div>
      )}

      <style jsx>{`
         .text-stroke-black {
            -webkit-text-stroke: 1.5px black;
         }
      `}</style>
    </>
  );
};

export default Navbar9;