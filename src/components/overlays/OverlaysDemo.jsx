import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Layers, X, CheckCircle2, AlertCircle, Bell, 
  Trash2, Settings, User, CreditCard, ChevronRight, 
  Info, Share2, Copy, Search, Command, LogOut, 
  MoreVertical, MessageSquare, Plus, FileText, Download
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative overflow-hidden bg-zinc-950/50 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Layers size={14} /> {title}
    </h3>
    <div className="w-full h-full min-h-[300px] flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. GLASS MODAL ---
const ModalDemo = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsOpen(true)} className="px-6 py-3 bg-white text-black font-bold rounded-full hover:bg-zinc-200 transition-colors">
        Open Modal
      </button>
      <AnimatePresence>
        {isOpen && (
          <div className="absolute inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.95, opacity: 0, y: 20 }} 
              className="relative w-full max-w-sm bg-[#09090b] border border-white/10 rounded-2xl p-6 shadow-2xl z-10"
            >
               <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
               <h3 className="text-lg font-bold text-white mb-2 mt-2">Action Required</h3>
               <p className="text-zinc-400 text-sm mb-6">Are you sure you want to proceed?</p>
               <div className="flex gap-3">
                  <button onClick={() => setIsOpen(false)} className="flex-1 py-2 rounded-lg bg-white text-black font-bold">Confirm</button>
                  <button onClick={() => setIsOpen(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-white">Cancel</button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- 2. SIDE DRAWER ---
const DrawerDemo = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <button onClick={() => setIsOpen(true)} className="px-6 py-3 bg-zinc-800 text-white font-bold rounded-full border border-white/10">
        Open Drawer
      </button>
      <AnimatePresence>
        {isOpen && (
          <div className="absolute inset-0 z-50 flex justify-end overflow-hidden rounded-xl">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
            <motion.div initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 30 }} className="relative w-[280px] h-full bg-[#0a0a0a] border-l border-white/10 p-6 z-10">
               <h3 className="text-lg font-bold text-white mb-4">Menu</h3>
               <div className="space-y-2">
                  {["Home", "Profile", "Settings", "Logout"].map((item) => (
                     <div key={item} className="p-3 hover:bg-zinc-800 rounded-lg text-zinc-400 hover:text-white cursor-pointer transition-colors">{item}</div>
                  ))}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- 3. COMMAND PALETTE (CMDK) ---
const CommandPalette = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="text-center">
         <p className="text-zinc-500 text-xs mb-2">Press <kbd className="bg-zinc-800 px-1 rounded border border-white/10 text-white">⌘K</kbd></p>
         <button onClick={() => setIsOpen(true)} className="px-6 py-3 bg-zinc-900 border border-white/10 text-zinc-400 rounded-xl w-64 text-left flex items-center justify-between hover:border-white/30 transition-colors">
            <span>Search...</span>
            <Search size={16} />
         </button>
      </div>
      <AnimatePresence>
        {isOpen && (
          <div className="absolute inset-0 z-50 flex items-start justify-center pt-20">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setIsOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.95, opacity: 0 }} className="relative w-[320px] bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-10">
               <div className="p-3 border-b border-white/5 flex items-center gap-2">
                  <Search size={16} className="text-zinc-500" />
                  <input autoFocus placeholder="Type a command..." className="bg-transparent text-white w-full outline-none text-sm placeholder:text-zinc-600" />
                  <button onClick={() => setIsOpen(false)}><kbd className="text-[10px] bg-zinc-800 px-1 rounded text-zinc-400">ESC</kbd></button>
               </div>
               <div className="p-2">
                  <div className="text-[10px] text-zinc-500 uppercase px-2 py-1">Suggestions</div>
                  {["Copy Link", "Share Project", "Delete"].map((item, i) => (
                     <div key={i} className="flex items-center gap-2 px-2 py-2 hover:bg-zinc-800 rounded-lg cursor-pointer text-sm text-zinc-300 hover:text-white">
                        <Command size={14} /> {item}
                     </div>
                  ))}
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- 4. FLOATING ACTION BUTTON (FAB) ---
const FabMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="absolute bottom-8 right-8 flex flex-col items-end gap-3">
       <AnimatePresence>
          {isOpen && (
             <motion.div initial={{ opacity: 0, y: 10, scale: 0.8 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.8 }} className="flex flex-col gap-3 items-end">
                {[
                   { icon: FileText, label: "New Doc" }, 
                   { icon: MessageSquare, label: "Chat" }
                ].map((action, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <span className="bg-black/80 text-white text-xs px-2 py-1 rounded backdrop-blur">{action.label}</span>
                      <button className="w-10 h-10 bg-zinc-800 rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-zinc-700">
                         <action.icon size={18} />
                      </button>
                   </div>
                ))}
             </motion.div>
          )}
       </AnimatePresence>
       <button 
         onClick={() => setIsOpen(!isOpen)} 
         className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-colors ${isOpen ? "bg-white text-black rotate-45" : "bg-blue-600 text-white"}`}
       >
          <Plus size={24} className={`transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} />
       </button>
    </div>
  );
};

// --- 5. CONTEXT MENU (Right Click) ---
const ContextMenuDemo = () => {
  const [menu, setMenu] = useState(null); // { x, y }

  const handleContextMenu = (e) => {
    e.preventDefault();
    const rect = e.currentTarget.getBoundingClientRect();
    setMenu({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div 
      onContextMenu={handleContextMenu}
      onClick={() => setMenu(null)}
      className="w-full h-full bg-zinc-900/30 rounded-xl border border-dashed border-zinc-700 flex items-center justify-center cursor-context-menu relative"
    >
       <p className="text-zinc-500 text-sm">Right click anywhere inside</p>
       
       <AnimatePresence>
          {menu && (
             <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                style={{ top: menu.y, left: menu.x }}
                className="absolute z-50 w-48 bg-[#111] border border-white/10 rounded-lg shadow-xl p-1 overflow-hidden"
             >
                {["Copy", "Paste", "Duplicate", "Delete"].map((item) => (
                   <div key={item} className="px-3 py-2 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white rounded cursor-pointer flex justify-between items-center group">
                      {item}
                      {item === "Delete" && <Trash2 size={14} className="text-red-500" />}
                   </div>
                ))}
             </motion.div>
          )}
       </AnimatePresence>
    </div>
  );
};

// --- 6. COOKIE CONSENT ---
const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(true);
  if (!isVisible) return <button onClick={() => setIsVisible(true)} className="text-xs text-zinc-500 underline">Reset Banner</button>;
  
  return (
    <div className="absolute bottom-0 left-0 right-0 p-4">
       <motion.div 
          initial={{ y: 100 }} animate={{ y: 0 }}
          className="bg-[#111] border border-white/10 rounded-xl p-4 flex flex-col md:flex-row items-center gap-4 shadow-2xl"
       >
          <div className="flex-1">
             <h4 className="text-white font-bold text-sm mb-1">We use cookies 🍪</h4>
             <p className="text-zinc-400 text-xs">To improve your experience and analytics.</p>
          </div>
          <div className="flex gap-2">
             <button onClick={() => setIsVisible(false)} className="px-4 py-2 bg-zinc-800 text-white text-xs rounded-lg hover:bg-zinc-700">Decline</button>
             <button onClick={() => setIsVisible(false)} className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200">Accept</button>
          </div>
       </motion.div>
    </div>
  );
};

// --- 7. TOOLTIPS ---
const TooltipDemo = () => {
  return (
    <div className="flex gap-4">
       {/* Top Tooltip */}
       <div className="relative group">
          <button className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 border border-white/5">
             <Info size={18} />
          </button>
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-black text-white text-xs rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
             Info Details
             <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-black"></div>
          </div>
       </div>

       {/* Right Tooltip */}
       <div className="relative group">
          <button className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-400 border border-white/5">
             <Share2 size={18} />
          </button>
          <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-3 py-1 bg-black text-white text-xs rounded border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
             Share This
          </div>
       </div>
    </div>
  );
};

// --- 8. PROGRESS OVERLAY ---
const ProgressOverlay = () => {
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
     if(loading) setTimeout(() => setLoading(false), 3000);
  }, [loading]);

  return (
    <>
      <button onClick={() => setLoading(true)} className="px-6 py-3 border border-white/10 rounded-full text-white hover:bg-white/5">
         Simulate Upload
      </button>
      <AnimatePresence>
         {loading && (
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
               className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center"
            >
               <div className="w-16 h-16 border-4 border-zinc-700 border-t-blue-500 rounded-full animate-spin mb-4"></div>
               <h3 className="text-white font-bold">Uploading Assets...</h3>
               <p className="text-zinc-500 text-sm">Please wait</p>
            </motion.div>
         )}
      </AnimatePresence>
    </>
  );
};

// --- 9. NOTIFICATION BADGE (Interactive) ---
const NotificationCenter = () => {
  const [count, setCount] = useState(3);
  return (
    <div className="relative">
       <button onClick={() => setCount(0)} className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-white border border-white/10 hover:bg-zinc-700 transition-colors">
          <Bell size={20} />
       </button>
       <AnimatePresence>
          {count > 0 && (
             <motion.div 
                initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-[#0a0a0a]"
             >
                {count}
             </motion.div>
          )}
       </AnimatePresence>
    </div>
  );
};

// --- 10. COPY TO CLIPBOARD ---
const CopySnippet = () => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
     setCopied(true);
     setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button 
      onClick={handleCopy}
      className="flex items-center gap-3 px-4 py-3 bg-zinc-900 border border-white/10 rounded-lg group hover:border-white/30 transition-all w-full max-w-xs"
    >
       <code className="text-xs text-zinc-400 font-mono flex-1 text-left">npm install framer-motion</code>
       {copied ? <CheckCircle2 size={16} className="text-green-500" /> : <Copy size={16} className="text-zinc-600 group-hover:text-white" />}
    </button>
  );
};

// --- 11. DROPDOWN MENU ---
const DropdownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="relative">
       <button onClick={() => setIsOpen(!isOpen)} className="flex items-center gap-2 px-4 py-2 bg-zinc-800 rounded-lg text-white text-sm hover:bg-zinc-700">
          Options <ChevronRight size={14} className={`transition-transform ${isOpen ? "rotate-90" : ""}`} />
       </button>
       <AnimatePresence>
          {isOpen && (
             <motion.div 
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 mt-2 w-40 bg-[#111] border border-white/10 rounded-lg shadow-xl overflow-hidden z-20"
             >
                {["Edit", "Duplicate", "Archive"].map(i => (
                   <button key={i} className="w-full text-left px-4 py-2 text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
                      {i}
                   </button>
                ))}
                <div className="h-[1px] bg-white/10 my-1"></div>
                <button className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 transition-colors">Delete</button>
             </motion.div>
          )}
       </AnimatePresence>
    </div>
  );
};

// --- MAIN PAGE ---
const OverlaysDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-cyan-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Feedback <span className="text-zinc-600">& Overlays.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Essential interactive layers. Modals, drawers, toasts, and menus.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Glass Modal">
             <ModalDemo />
          </Section>

          <Section title="02 — Side Drawer">
             <DrawerDemo />
          </Section>

          <Section title="03 — Command Palette">
             <CommandPalette />
          </Section>

          <Section title="04 — Floating Action Button">
             <FabMenu />
          </Section>

          <Section title="05 — Context Menu (Right Click)">
             <ContextMenuDemo />
          </Section>

          <Section title="06 — Cookie Consent">
             <CookieBanner />
          </Section>

          <Section title="07 — Tooltips">
             <TooltipDemo />
          </Section>

          <Section title="08 — Progress Overlay">
             <ProgressOverlay />
          </Section>

          <Section title="09 — Notification Badge">
             <NotificationCenter />
          </Section>

          <Section title="10 — Copy Interaction">
             <CopySnippet />
          </Section>

          <Section title="11 — Dropdown Menu">
             <DropdownMenu />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default OverlaysDemo;