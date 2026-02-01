import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X, ArrowRight } from "lucide-react";

const navLinks = ["Product", "Solutions", "Pricing", "Docs"];

const Navbar8 = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-5xl bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 rounded-2xl md:rounded-full shadow-2xl z-50"
        >
          <div className="px-6 py-3 flex items-center justify-between">
            
            {/* Brand */}
            <div className="flex items-center gap-2 font-bold text-white tracking-tight">
              <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(236,72,153,0.5)]">
                  <Zap size={18} fill="currentColor" />
              </div>
              <span className="text-lg">Pulse.</span>
            </div>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
              {navLinks.map(link => (
                  <a key={link} href="#" className="hover:text-white transition-colors hover:scale-105 transform duration-200">
                    {link}
                  </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-4">
              <a href="#" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                Sign In
              </a>
              <button className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-pink-500 hover:text-white transition-all shadow-lg hover:shadow-pink-500/25">
                  Get Started
              </button>
            </div>

            {/* Mobile Toggle */}
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="md:hidden p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>

          {/* Mobile Menu Dropdown */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="overflow-hidden md:hidden border-t border-white/5"
              >
                <div className="p-4 flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <a 
                      key={link} 
                      href="#" 
                      className="block px-4 py-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-all font-medium text-sm"
                      onClick={() => setIsOpen(false)}
                    >
                      {link}
                    </a>
                  ))}
                  <hr className="border-white/5 my-2" />
                  <a href="#" className="block px-4 py-3 text-zinc-400 hover:text-white font-medium text-sm">
                    Sign In
                  </a>
                  <button className="w-full mt-2 bg-pink-600 text-white px-4 py-3 rounded-xl font-bold uppercase text-xs tracking-wide flex items-center justify-center gap-2 hover:bg-pink-500 transition-colors">
                    Get Started <ArrowRight size={14} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

        </motion.div>
      </nav>

      {/* Mobile Menu Overlay Backdrop (Optional: Closes menu when clicking outside) */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar8;