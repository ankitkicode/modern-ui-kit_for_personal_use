import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Wallet, Zap, Activity, ChevronDown } from "lucide-react";

// --- Glitch Text Component ---
const GlitchText = ({ text }) => {
  return (
    <div className="relative group cursor-pointer font-mono font-bold text-xl tracking-tighter">
      <span className="relative z-10">{text}</span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-[#00ff9d] opacity-0 group-hover:opacity-100 group-hover:translate-x-[2px] transition-all duration-100">
        {text}
      </span>
      <span className="absolute top-0 left-0 -z-10 w-full h-full text-purple-500 opacity-0 group-hover:opacity-100 group-hover:-translate-x-[2px] transition-all duration-100">
        {text}
      </span>
    </div>
  );
};

// --- Gas Tracker Component ---
const GasTracker = () => {
  const [gwei, setGwei] = useState(12);
  
  // Fake update gas fee
  useEffect(() => {
    const interval = setInterval(() => {
      setGwei(prev => Math.max(8, prev + Math.floor(Math.random() * 5 - 2)));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden lg:flex items-center gap-2 text-[10px] font-mono text-zinc-500 bg-zinc-900/50 px-3 py-1.5 rounded border border-zinc-800">
       <Zap size={10} className="text-[#00ff9d]" />
       <span>GAS: {gwei} GWEI</span>
       <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse ml-1"></span>
    </div>
  );
};

const Navbar3 = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);

  const handleConnect = () => {
    setIsConnecting(true);
    setTimeout(() => setIsConnecting(false), 2000);
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10">
      
      {/* Top Bar for Ticker/Status (Optional, adds pro feel) */}
      <div className="w-full bg-[#00ff9d] text-black text-[10px] font-bold font-mono py-1 px-4 flex justify-between items-center">
         <span>/// SYSTEM_STATUS: ONLINE</span>
         <span>NEXUS_PROTOCOL_V.1.0</span>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-6">
           <div className="text-white flex items-center gap-2">
              <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold text-lg rounded-sm skew-x-[-10deg]">
                 N
              </div>
              <GlitchText text="NEXUS" />
           </div>
           
           {/* Gas Tracker (Desktop) */}
           <GasTracker />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
           {["Marketplace", "Drops", "Activity", "Community"].map((link) => (
              <a 
                key={link} 
                href="#" 
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors uppercase tracking-widest font-mono relative group"
              >
                 {link}
                 <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#00ff9d] transition-all group-hover:w-full"></span>
              </a>
           ))}
        </div>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-4">
           {/* Search or other icon */}
           <button className="text-zinc-400 hover:text-white"><Activity size={20} /></button>
           
           {/* Connect Wallet Button */}
           <button 
             onClick={handleConnect}
             className="relative group px-6 py-2.5 bg-zinc-900 border border-zinc-700 text-white font-mono text-sm uppercase tracking-wide overflow-hidden hover:border-[#00ff9d] transition-colors"
           >
              <span className="relative z-10 flex items-center gap-2">
                 {isConnecting ? (
                    <>Connecting...</> 
                 ) : (
                    <><Wallet size={16} /> Connect Wallet</>
                 )}
              </span>
              
              {/* Hover Fill Effect */}
              <div className="absolute inset-0 bg-[#00ff9d] translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-0"></div>
              <span className="absolute inset-0 z-10 flex items-center gap-2 justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                 <Wallet size={16} /> Connect Wallet
              </span>
           </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
           {isOpen ? <X /> : <Menu />}
        </button>

      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "100vh" }}
            exit={{ height: 0 }}
            className="md:hidden bg-black fixed top-[84px] left-0 w-full overflow-hidden border-t border-zinc-800"
          >
             <div className="p-6 flex flex-col gap-6 font-mono text-xl uppercase">
                {["Marketplace", "Drops", "Activity", "Community"].map((link, i) => (
                   <motion.a 
                     key={link}
                     href="#"
                     initial={{ x: -20, opacity: 0 }}
                     animate={{ x: 0, opacity: 1 }}
                     transition={{ delay: i * 0.1 }}
                     className="text-zinc-400 hover:text-[#00ff9d]"
                   >
                      {link}
                   </motion.a>
                ))}
                <button className="w-full py-4 bg-[#00ff9d] text-black font-bold mt-4">
                   Connect Wallet
                </button>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar3;