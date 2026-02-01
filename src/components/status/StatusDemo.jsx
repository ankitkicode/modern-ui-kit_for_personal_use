import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Search, Wifi, WifiOff, AlertTriangle, Lock, 
  Trash2, CheckCircle2, FileQuestion, Server, 
  RefreshCw, Home, ArrowLeft, Coffee, Construction 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 text-center ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <AlertTriangle size={12} /> {title}
    </h3>
    <div className="w-full flex flex-col items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

// --- 1. GLITCH 404 (Cyberpunk) ---
const Glitch404 = () => {
  return (
    <div className="relative group cursor-default">
       <h1 className="text-8xl font-black text-white tracking-tighter relative z-10 mix-blend-difference">
          404
       </h1>
       <motion.h1 
          className="text-8xl font-black text-red-500 tracking-tighter absolute top-0 left-0 opacity-50"
          animate={{ x: [-2, 2, -2], y: [1, -1, 0] }}
          transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
       >
          404
       </motion.h1>
       <motion.h1 
          className="text-8xl font-black text-blue-500 tracking-tighter absolute top-0 left-0 opacity-50"
          animate={{ x: [2, -2, 2], y: [-1, 1, 0] }}
          transition={{ duration: 0.3, repeat: Infinity, repeatType: "mirror" }}
       >
          404
       </motion.h1>
       <p className="text-zinc-500 font-mono text-sm mt-4">SYSTEM_FAILURE: PAGE_NOT_FOUND</p>
       <button className="mt-6 px-6 py-2 border border-white/10 rounded-full text-xs font-bold text-white hover:bg-white hover:text-black transition-colors">
          REBOOT SYSTEM
       </button>
    </div>
  );
};

// --- 2. NO SEARCH RESULTS (Magnifier) ---
const EmptySearch = () => {
  return (
    <div className="flex flex-col items-center">
       <div className="relative w-24 h-24 mb-6">
          <motion.div 
             animate={{ x: [-10, 10, -10], y: [-5, 5, -5], rotate: [0, 10, -10, 0] }}
             transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
             className="text-zinc-700"
          >
             <Search size={96} strokeWidth={1} />
          </motion.div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-4xl">
             🤷‍♂️
          </div>
       </div>
       <h3 className="text-white font-bold text-lg">No results found</h3>
       <p className="text-zinc-500 text-sm mt-2 max-w-xs">We couldn't find what you searched for. Try adjusting your keywords.</p>
    </div>
  );
};

// --- 3. NO CONNECTION (Wifi Radar) ---
const OfflineState = () => {
  return (
    <div className="flex flex-col items-center">
       <div className="relative w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mb-6 border border-white/5">
          <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping"></div>
          <WifiOff size={32} className="text-red-500 relative z-10" />
       </div>
       <h3 className="text-white font-bold">You are offline</h3>
       <p className="text-zinc-500 text-sm mt-2">Check your connection.</p>
       <button className="mt-4 flex items-center gap-2 text-xs font-bold text-white bg-zinc-800 px-4 py-2 rounded-lg hover:bg-zinc-700">
          <RefreshCw size={14} /> Retry
       </button>
    </div>
  );
};

// --- 4. SUCCESS CELEBRATION (Burst) ---
const SuccessState = () => {
   const [show, setShow] = useState(false);

   useEffect(() => {
      const timer = setInterval(() => { setShow(true); setTimeout(() => setShow(false), 2000); }, 3000);
      return () => clearInterval(timer);
   }, []);

   return (
      <div className="flex flex-col items-center">
         <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Particles */}
            {show && [...Array(8)].map((_, i) => (
               <motion.div
                  key={i}
                  initial={{ opacity: 1, scale: 0, x: 0, y: 0 }}
                  animate={{ opacity: 0, scale: 1, x: Math.cos(i * 45) * 60, y: Math.sin(i * 45) * 60 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="absolute w-2 h-2 bg-emerald-500 rounded-full"
               />
            ))}
            
            <motion.div 
               animate={{ scale: show ? [1, 1.2, 1] : 1 }}
               className="w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-black shadow-[0_0_30px_#10b981]"
            >
               <CheckCircle2 size={32} />
            </motion.div>
         </div>
         <h3 className="text-white font-bold text-xl">Payment Successful</h3>
         <p className="text-zinc-500 text-sm mt-2">Your order #20492 is being processed.</p>
      </div>
   );
};

// --- 5. ACCESS DENIED (Lock Shake) ---
const PermissionDenied = () => {
   return (
      <div className="flex flex-col items-center group cursor-pointer">
         <motion.div 
            whileHover={{ x: [-5, 5, -5, 5, 0], rotate: [0, -5, 5, 0] }}
            transition={{ duration: 0.4 }}
            className="w-20 h-20 bg-zinc-900 rounded-2xl flex items-center justify-center mb-6 border border-white/10 group-hover:border-red-500/50 group-hover:bg-red-500/10 transition-colors"
         >
            <Lock size={32} className="text-zinc-400 group-hover:text-red-500 transition-colors" />
         </motion.div>
         <h3 className="text-white font-bold">Access Denied</h3>
         <p className="text-zinc-500 text-sm mt-2 max-w-xs">You don't have permission to view this resource. Contact admin.</p>
      </div>
   );
};

// --- 6. EMPTY CART (Ghost) ---
const EmptyCart = () => {
   return (
      <div className="flex flex-col items-center">
         <div className="w-24 h-24 mb-4 relative">
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="absolute inset-0 bg-gradient-to-t from-zinc-800 to-zinc-900 rounded-full opacity-50 blur-xl"
            />
            <motion.div 
               animate={{ y: [0, -15, 0] }}
               transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
               className="relative z-10 flex items-center justify-center h-full"
            >
               <span className="text-6xl grayscale opacity-80">🛒</span>
            </motion.div>
         </div>
         <h3 className="text-white font-bold">Your cart is empty</h3>
         <p className="text-zinc-500 text-sm mt-2 mb-6">Looks like you haven't added anything yet.</p>
         <button className="px-6 py-2 bg-white text-black font-bold rounded-full text-sm hover:bg-zinc-200">Start Shopping</button>
      </div>
   );
};

// --- 7. DELETED STATE (Trash) ---
const DeletedState = () => {
   const [deleted, setDeleted] = useState(false);

   return (
      <div className="flex flex-col items-center h-48 justify-center">
         <AnimatePresence mode="wait">
            {!deleted ? (
               <motion.div 
                  key="active"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                  className="flex flex-col items-center"
               >
                  <div className="w-16 h-16 bg-red-500/10 text-red-500 rounded-full flex items-center justify-center mb-4 cursor-pointer hover:bg-red-500 hover:text-black transition-colors" onClick={() => setDeleted(true)}>
                     <Trash2 size={24} />
                  </div>
                  <p className="text-zinc-400 text-sm">Tap to delete item</p>
               </motion.div>
            ) : (
               <motion.div 
                  key="deleted"
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center"
               >
                  <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-zinc-400 mb-2">
                     <CheckCircle2 size={20} />
                  </div>
                  <p className="text-white font-bold text-sm">Item Deleted</p>
                  <button onClick={() => setDeleted(false)} className="text-xs text-blue-400 mt-2 hover:underline">Undo</button>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
};

// --- 8. MAINTENANCE MODE (Gears) ---
const MaintenanceMode = () => {
   return (
      <div className="flex flex-col items-center">
         <div className="relative w-24 h-24 mb-6 flex items-center justify-center">
            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="absolute"
            >
               <Construction size={64} className="text-zinc-800" />
            </motion.div>
            <motion.div 
               animate={{ rotate: -360 }}
               transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
               className="absolute top-0 right-0"
            >
               <Construction size={40} className="text-yellow-500" />
            </motion.div>
         </div>
         <h3 className="text-white font-bold text-lg">Under Maintenance</h3>
         <p className="text-zinc-500 text-sm mt-2 max-w-xs">We are improving our servers. Back in 15 mins.</p>
      </div>
   );
};

// --- 9. INBOX ZERO (Zen) ---
const InboxZero = () => {
   return (
      <div className="flex flex-col items-center">
         <div className="w-20 h-20 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-full flex items-center justify-center mb-6 relative">
            <Coffee size={32} className="text-emerald-400" />
            <motion.div 
               className="absolute -top-4 right-2 text-emerald-500/50"
               animate={{ y: -10, opacity: 0 }}
               transition={{ duration: 2, repeat: Infinity }}
            >
               ~
            </motion.div>
         </div>
         <h3 className="text-white font-bold">Inbox Zero</h3>
         <p className="text-zinc-500 text-sm mt-2">You're all caught up! Enjoy your day.</p>
      </div>
   );
};

// --- 10. FILE NOT FOUND (Ghost File) ---
const FileNotFound = () => {
   return (
      <div className="flex flex-col items-center group">
         <div className="relative mb-6">
            <FileQuestion size={64} className="text-zinc-700" />
            <motion.div 
               className="absolute -bottom-2 -right-2 bg-[#050505] p-1 rounded-full"
               animate={{ scale: [1, 1.2, 1] }}
               transition={{ duration: 2, repeat: Infinity }}
            >
               <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-black font-bold text-xs">!</div>
            </motion.div>
         </div>
         <h3 className="text-zinc-300 font-bold">File Corrupted</h3>
         <p className="text-zinc-600 text-xs mt-1">This file cannot be previewed.</p>
      </div>
   );
};

// --- MAIN PAGE ---
const StatusDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-red-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Status <span className="text-zinc-600">& Empty States.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Playful and interactive feedback for errors, success, and empty data scenarios.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Glitch 404" className="lg:col-span-2">
             <Glitch404 />
          </Section>

          <Section title="02 — No Results">
             <EmptySearch />
          </Section>

          <Section title="03 — Offline Radar">
             <OfflineState />
          </Section>

          <Section title="04 — Success Burst">
             <SuccessState />
          </Section>

          <Section title="05 — Permission Denied">
             <PermissionDenied />
          </Section>

          <Section title="06 — Empty Cart">
             <EmptyCart />
          </Section>

          <Section title="07 — Deleted Action">
             <DeletedState />
          </Section>

          <Section title="08 — Maintenance">
             <MaintenanceMode />
          </Section>

          <Section title="09 — Inbox Zero (Zen)">
             <InboxZero />
          </Section>

          <Section title="10 — File Error">
             <FileNotFound />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default StatusDemo;