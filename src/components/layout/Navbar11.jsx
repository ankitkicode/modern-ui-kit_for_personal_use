import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Landmark, Menu, X, ArrowRight } from "lucide-react";

const Navbar11 = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = ["Banking", "Wealth", "Loans", "Corporate"];

  return (
    <>
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
      >
        <div className="max-w-7xl mx-auto bg-[#050505]/80 backdrop-blur-xl border border-white/5 rounded-2xl px-6 h-16 flex items-center justify-between shadow-2xl shadow-emerald-900/10">
          
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group">
            <div className="w-9 h-9 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center text-black shadow-[0_0_15px_rgba(52,211,153,0.4)] group-hover:shadow-[0_0_25px_rgba(52,211,153,0.6)] transition-all duration-500">
               <Landmark size={20} fill="currentColor" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white">
              Vault<span className="text-emerald-400">X</span>
            </span>
          </div>
          
          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <button key={link} className="relative px-5 py-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors group overflow-hidden rounded-full">
                <span className="relative z-10">{link}</span>
                <div className="absolute inset-0 bg-white/5 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300"></div>
              </button>
            ))}
          </div>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <button className="text-sm font-medium text-zinc-300 hover:text-white transition-colors">
              Log In
            </button>
            <button className="group relative px-6 py-2.5 bg-white text-black rounded-full text-sm font-bold overflow-hidden transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]">
               <span className="relative z-10 flex items-center gap-2">
                 Get Started <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
               </span>
               <div className="absolute inset-0 bg-gradient-to-r from-emerald-300 to-cyan-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-24 z-40 bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <div key={link} className="text-lg font-medium text-zinc-300 border-b border-white/5 pb-4 last:border-0">
                  {link}
                </div>
              ))}
              <button className="w-full py-4 bg-emerald-500 text-black font-bold rounded-xl mt-4">
                Open Account
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar11;