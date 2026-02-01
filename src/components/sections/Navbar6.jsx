import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Copy, Check, Menu, X, ArrowRight } from "lucide-react";

const navItems = [
  { name: "Home", href: "#" },
  { name: "Work", href: "#" },
  { name: "About", href: "#" },
  { name: "Process", href: "#" },
];

const Navbar6 = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState("Home");
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // --- 1. Smart Scroll Logic ---
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    // Hide only if scrolling down AND moved more than 150px
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
    setScrolled(latest > 50);
  });

  // --- 2. Copy Email Function ---
  const handleCopy = () => {
    navigator.clipboard.writeText("hello@alex.dev");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      {/* --- DESKTOP & MOBILE CAPSULE --- */}
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-150%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none"
      >
        <div className={`pointer-events-auto flex items-center gap-2 p-2 rounded-full border transition-all duration-300 ${
            scrolled 
            ? "bg-[#111]/80 backdrop-blur-xl border-white/10 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]" 
            : "bg-[#111]/50 backdrop-blur-sm border-white/5"
        }`}>
          
          {/* A. AVATAR (Always Visible) */}
          <a href="#" className="group flex items-center gap-3 pl-2 pr-2 md:pr-4 py-2 bg-[#1a1a1a] rounded-full border border-white/5 hover:border-white/20 transition-colors w-40">
             <div className="relative w-10 h-10 rounded-full overflow-hidden bg-neutral-800 shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop" 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute bottom-1 right-1 w-2.5 h-2.5 bg-black rounded-full flex items-center justify-center">
                    <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                </div>
             </div>
             
             <span className="text-sm font-medium text-white hidden md:block group-hover:text-neutral-300 transition-colors">
                Alex
             </span>
          </a>

          {/* B. NAVIGATION LINKS (Desktop Only) */}
          <ul className="hidden md:flex items-center gap-1 bg-[#1a1a1a] rounded-full p-1 border border-white/5">
             {navItems.map((item) => (
               <li key={item.name}>
                 <button
                   onClick={() => setActiveTab(item.name)}
                   className={`relative px-5 py-2 text-xs font-medium transition-colors rounded-full ${
                     activeTab === item.name ? "" : "text-neutral-400 hover:text-white"
                   }`}
                 >
                   {activeTab === item.name && (
                     <motion.div
                       layoutId="nav-pill"
                       className="absolute inset-0 bg-white rounded-full"
                       transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                     />
                   )}
                   <span className="relative z-10 mix-blend-exclusion">{item.name}</span>
                 </button>
               </li>
             ))}
          </ul>

          {/* C. ACTION BUTTON (Desktop Only) */}
          <button 
            onClick={handleCopy}
            className="hidden md:flex group relative items-center gap-2 px-5 py-3 bg-white text-black rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#e0e0e0] transition-all active:scale-95"
          >
             <span className="relative z-10 flex items-center gap-2">
               {copied ? "Copied" : "Email Me"} 
               {copied ? <Check size={14} /> : <Copy size={14} />}
             </span>
          </button>

          {/* D. MOBILE MENU TOGGLE (Mobile Only) */}
          <button 
            onClick={() => setIsMobileOpen(true)}
            className="md:hidden w-10 h-10 flex items-center justify-center bg-[#1a1a1a] rounded-full border border-white/5 text-white active:scale-90 transition-transform"
          >
             <Menu size={18} />
          </button>

        </div>
      </motion.nav>

      {/* --- MOBILE MENU OVERLAY --- */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-[#0a0a0a] p-6 flex flex-col md:hidden"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-10">
               <span className="text-xl font-bold text-white tracking-tighter">Menu</span>
               <button 
                 onClick={() => setIsMobileOpen(false)}
                 className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white"
               >
                 <X size={20} />
               </button>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-4">
               {navItems.map((item, i) => (
                 <motion.a
                   key={item.name}
                   href={item.href}
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   transition={{ delay: 0.1 + (i * 0.1) }}
                   onClick={() => setIsMobileOpen(false)}
                   className="text-4xl font-light text-neutral-400 hover:text-white flex items-center justify-between group border-b border-white/10 pb-4"
                 >
                   {item.name}
                   <ArrowRight className="opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0 transition-all" />
                 </motion.a>
               ))}
            </div>

            {/* Mobile Actions */}
            <div className="mt-auto space-y-4">
               {/* Status */}
               <div className="flex items-center gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                  <span className="text-sm font-mono uppercase text-neutral-300">Available for Freelance</span>
               </div>

               {/* Copy Email */}
               <button 
                  onClick={handleCopy}
                  className="w-full py-4 bg-white text-black font-bold uppercase tracking-wider rounded-xl flex items-center justify-center gap-2"
               >
                  {copied ? "Copied!" : "Copy Email"} 
                  {copied ? <Check size={16} /> : <Copy size={16} />}
               </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar6;