import React, { useState } from "react";
import { Menu, X, Cpu, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = ["Platform", "Solutions", "Pricing", "Docs"];

const Navbar2 = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }} // Apple-style spring ease
        className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4"
      >
        <div className="w-full max-w-5xl bg-[#030014]/60 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 flex justify-between items-center shadow-2xl shadow-purple-900/20">
          
          {/* --- Logo Area --- */}
          <div className="flex items-center gap-3 pl-4 cursor-pointer group">
            <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 group-hover:rotate-180 transition-transform duration-700">
              <Cpu size={16} className="text-white relative z-10" />
              <div className="absolute inset-0 bg-white/50 blur-md rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-bold text-white tracking-tight group-hover:text-cyan-400 transition-colors">
              NEBULA
            </span>
          </div>

          {/* --- Desktop Links with Sliding Spotlight --- */}
          <div className="hidden md:flex items-center bg-white/5 rounded-full px-2 py-1 border border-white/5">
            {navLinks.map((link, index) => (
              <a
                key={link}
                href="#"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative px-5 py-2 text-sm font-medium text-slate-300 transition-colors hover:text-white"
              >
                {/* Sliding Background Pill */}
                {hoveredIndex === index && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-full"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{link}</span>
              </a>
            ))}
          </div>

          {/* --- CTA Actions --- */}
          <div className="hidden md:flex items-center gap-2 pr-1">
            <button className="text-sm font-medium text-slate-400 hover:text-white px-4 py-2 transition-colors">
              Sign In
            </button>
            <button className="relative overflow-hidden bg-white text-black text-sm font-bold px-6 py-2.5 rounded-full group">
              <span className="relative z-10 flex items-center gap-1 group-hover:gap-2 transition-all">
                Get Started <ChevronRight size={14} />
              </span>
              {/* Shimmer Effect */}
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent transition-transform duration-700 ease-in-out z-0" />
            </button>
          </div>

          {/* --- Mobile Toggle --- */}
          <button 
            className="md:hidden p-3 rounded-full bg-white/5 text-white hover:bg-white/10 transition-colors"
            onClick={() => setIsOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.nav>

      {/* --- Full Screen Mobile Menu Overlay --- */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[#030014]/95 backdrop-blur-3xl flex flex-col p-6"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-12">
               <div className="flex items-center gap-2 font-bold text-white text-xl">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-600 to-cyan-500 flex items-center justify-center">
                    <Cpu size={16} />
                  </div>
                  NEBULA
               </div>
               <button 
                onClick={() => setIsOpen(false)}
                className="p-3 bg-white/10 rounded-full text-white hover:bg-white/20 hover:rotate-90 transition-all duration-300"
               >
                 <X size={24} />
               </button>
            </div>

            {/* Links Stagger Animation */}
            <div className="flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link}
                  href="#"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1, type: "spring" }}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-br from-white to-slate-500 hover:to-cyan-400 transition-all border-b border-white/10 pb-4 flex justify-between items-center group"
                >
                  {link}
                  <ChevronRight className="text-slate-600 group-hover:text-cyan-400 opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                </motion.a>
              ))}
            </div>

            {/* Mobile Footer */}
            <motion.div 
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.5 }}
               className="mt-auto grid grid-cols-2 gap-4"
            >
              <button className="py-4 rounded-2xl border border-white/10 bg-white/5 text-white font-bold hover:bg-white/10 transition-colors">
                Log In
              </button>
              <button className="py-4 rounded-2xl bg-white text-black font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.3)]">
                Get Started
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar2;