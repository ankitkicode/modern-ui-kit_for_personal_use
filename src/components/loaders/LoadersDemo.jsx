import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Loader2, CheckCircle2, ArrowRight, UploadCloud, 
  Wifi, Activity, Terminal, RefreshCw, Smartphone
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Loader2 size={12} className="animate-spin" /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

// --- 1. SKELETON LOADER (Shimmer) ---
const SkeletonCard = () => {
  return (
    <div className="w-64 p-4 bg-zinc-900 border border-white/5 rounded-xl space-y-4">
       {/* Image Placeholder */}
       <div className="w-full h-32 bg-zinc-800 rounded-lg relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }}></div>
       </div>
       {/* Text Lines */}
       <div className="space-y-2">
          <div className="h-4 w-3/4 bg-zinc-800 rounded relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }}></div>
          </div>
          <div className="h-3 w-1/2 bg-zinc-800 rounded relative overflow-hidden">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer" style={{ backgroundSize: "200% 100%" }}></div>
          </div>
       </div>
       <style jsx>{`
          @keyframes shimmer { 0% { transform: translateX(-100%); } 100% { transform: translateX(100%); } }
          .animate-shimmer { animation: shimmer 1.5s infinite; }
       `}</style>
    </div>
  );
};

// --- 2. CLASSIC SPINNERS ---
const Spinners = () => {
  return (
    <div className="flex gap-8">
       {/* Thin Gradient */}
       <div className="w-12 h-12 rounded-full border-4 border-zinc-800 border-t-emerald-500 animate-spin"></div>
       
       {/* Dual Ring */}
       <div className="relative w-12 h-12">
          <div className="absolute inset-0 rounded-full border-4 border-blue-500/30"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 border-r-transparent border-b-transparent border-l-transparent animate-spin"></div>
       </div>

       {/* Dashed */}
       <div className="w-12 h-12 rounded-full border-4 border-dashed border-zinc-600 animate-[spin_10s_linear_infinite]"></div>
    </div>
  );
};

// --- 3. UPLOADING STATE (Progress) ---
const FileUploadLoader = () => {
  const [progress, setProgress] = useState(0);
  
  useEffect(() => {
     const interval = setInterval(() => {
        setProgress(p => (p >= 100 ? 0 : p + 1));
     }, 50);
     return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-64 bg-zinc-900 border border-white/10 p-4 rounded-xl">
       <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-2">
             <div className="p-2 bg-zinc-800 rounded-lg text-zinc-400">
                <UploadCloud size={16} />
             </div>
             <div>
                <p className="text-xs font-bold text-white">design_v2.fig</p>
                <p className="text-[10px] text-zinc-500">24MB</p>
             </div>
          </div>
          <span className="text-xs font-mono text-emerald-500">{progress}%</span>
       </div>
       <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
             className="h-full bg-emerald-500"
             animate={{ width: `${progress}%` }}
          />
       </div>
    </div>
  );
};

// --- 4. TYPING DOTS (Message) ---
const TypingDots = () => {
  return (
    <div className="px-4 py-3 bg-zinc-800 rounded-2xl rounded-bl-none flex gap-1 items-center w-fit">
       {[0, 1, 2].map(i => (
          <motion.div 
             key={i}
             className="w-2 h-2 bg-zinc-400 rounded-full"
             animate={{ y: [0, -5, 0] }}
             transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
          />
       ))}
    </div>
  );
};

// --- 5. WIFI PULSE ---
const WifiPulse = () => {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
       {[0, 1, 2].map(i => (
          <motion.div 
             key={i}
             className="absolute border border-emerald-500 rounded-full"
             initial={{ width: 0, height: 0, opacity: 1 }}
             animate={{ width: 64, height: 64, opacity: 0 }}
             transition={{ duration: 2, repeat: Infinity, delay: i * 0.6, ease: "easeOut" }}
          />
       ))}
       <div className="w-3 h-3 bg-emerald-500 rounded-full z-10"></div>
    </div>
  );
};

// --- 6. ORBITAL LOADER ---
const OrbitalLoader = () => {
  return (
    <div className="relative w-16 h-16 flex items-center justify-center">
       {/* Core */}
       <div className="w-4 h-4 bg-white rounded-full blur-[1px]"></div>
       
       {/* Ring 1 */}
       <motion.div 
          className="absolute w-full h-full rounded-full border border-white/20"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ rotate: { duration: 4, repeat: Infinity, ease: "linear" }, scale: { duration: 2, repeat: Infinity } }}
       >
          <div className="w-2 h-2 bg-cyan-400 rounded-full absolute -top-1 left-1/2 -translate-x-1/2 shadow-[0_0_10px_cyan]"></div>
       </motion.div>

       {/* Ring 2 (Opposite) */}
       <motion.div 
          className="absolute w-10 h-10 rounded-full border border-white/20"
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
       >
          <div className="w-2 h-2 bg-purple-500 rounded-full absolute -bottom-1 left-1/2 -translate-x-1/2 shadow-[0_0_10px_purple]"></div>
       </motion.div>
    </div>
  );
};

// --- 7. BUTTON STATE (Loading -> Success) ---
const ButtonLoader = () => {
  const [status, setStatus] = useState("idle"); // idle, loading, success

  const handleClick = () => {
     setStatus("loading");
     setTimeout(() => setStatus("success"), 2000);
     setTimeout(() => setStatus("idle"), 4000);
  };

  return (
    <button 
       onClick={handleClick}
       disabled={status !== "idle"}
       className={`h-12 rounded-full font-bold text-sm transition-all overflow-hidden flex items-center justify-center ${
          status === "success" ? "w-12 bg-emerald-500 text-black" : 
          status === "loading" ? "w-12 bg-zinc-800" : "w-32 bg-white text-black hover:bg-zinc-200"
       }`}
    >
       <AnimatePresence mode="wait">
          {status === "idle" && (
             <motion.span key="idle" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }}>
                Save
             </motion.span>
          )}
          {status === "loading" && (
             <motion.div key="loading" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <Loader2 className="animate-spin text-zinc-400" size={20} />
             </motion.div>
          )}
          {status === "success" && (
             <motion.div key="success" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                <CheckCircle2 size={20} />
             </motion.div>
          )}
       </AnimatePresence>
    </button>
  );
};

// --- 8. TERMINAL INSTALLER ---
const TerminalLoader = () => {
  const [lines, setLines] = useState(["> npm install vault-ui"]);
  
  useEffect(() => {
     const msgs = ["> fetching packages...", "> linking dependencies...", "> optimizing build...", "> Done in 1.4s"];
     let i = 0;
     const interval = setInterval(() => {
        if(i < msgs.length) {
           setLines(prev => [...prev.slice(-3), msgs[i]]); // Keep last 4
           i++;
        } else {
           setLines(["> npm install vault-ui"]);
           i = 0;
        }
     }, 1500);
     return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-64 h-32 bg-black border border-white/10 rounded-lg p-3 font-mono text-xs text-zinc-400 flex flex-col justify-end">
       {lines.map((l, idx) => (
          <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
             <span className="text-emerald-500 mr-2">$</span>
             {l}
          </motion.div>
       ))}
       <motion.div 
          animate={{ opacity: [0, 1, 0] }} 
          transition={{ duration: 0.8, repeat: Infinity }}
          className="w-2 h-4 bg-zinc-500 mt-1"
       />
    </div>
  );
};

// --- 9. AUDIO WAVEFORM ---
const AudioWave = () => {
  return (
    <div className="flex items-center gap-1 h-8">
       {[...Array(5)].map((_, i) => (
          <motion.div 
             key={i}
             className="w-1 bg-emerald-500 rounded-full"
             animate={{ height: [10, 32, 10] }}
             transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
          />
       ))}
    </div>
  );
};

// --- 10. LIQUID LOADER (Gooey) ---
const LiquidLoader = () => {
  return (
    <div className="relative w-20 h-20 filter bg-black">
       {/* Using SVG Filter for Gooey Effect */}
       <svg className="absolute w-0 h-0">
          <filter id="goo">
             <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
             <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
             <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
          </filter>
       </svg>
       
       <div className="w-full h-full relative" style={{ filter: "url(#goo)" }}>
          <motion.div 
             animate={{ rotate: 360 }} 
             transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
             className="w-full h-full"
          >
             <div className="absolute top-0 left-1/2 w-6 h-6 bg-pink-500 rounded-full -translate-x-1/2"></div>
             <div className="absolute bottom-0 left-1/2 w-6 h-6 bg-purple-500 rounded-full -translate-x-1/2"></div>
          </motion.div>
          <div className="absolute top-1/2 left-1/2 w-8 h-8 bg-white rounded-full -translate-x-1/2 -translate-y-1/2 z-10"></div>
       </div>
    </div>
  );
};

// --- 11. DNA HELIX ---
const DnaLoader = () => {
   return (
      <div className="flex gap-2">
         {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col gap-2">
               <motion.div 
                  className="w-2 h-2 bg-blue-500 rounded-full"
                  animate={{ y: [0, 20, 0], opacity: [1, 0.5, 1], scale: [1, 0.8, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
               />
               <motion.div 
                  className="w-2 h-2 bg-red-500 rounded-full"
                  animate={{ y: [0, -20, 0], opacity: [1, 0.5, 1], scale: [1, 0.8, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
               />
            </div>
         ))}
      </div>
   );
};

// --- 12. GLITCH TEXT LOADER ---
const GlitchLoader = () => {
   return (
      <div className="relative group">
         <h1 className="text-4xl font-black text-white tracking-tighter">LOADING</h1>
         <motion.div 
            className="absolute inset-0 text-red-500 opacity-50 mix-blend-screen"
            animate={{ x: [-2, 2, -2], y: [1, -1, 0] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatType: "mirror" }}
         >
            LOADING
         </motion.div>
         <motion.div 
            className="absolute inset-0 text-blue-500 opacity-50 mix-blend-screen"
            animate={{ x: [2, -2, 2], y: [-1, 1, 0] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatType: "mirror" }}
         >
            LOADING
         </motion.div>
      </div>
   );
};

// --- MAIN PAGE ---
const LoadersDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-yellow-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Loaders <span className="text-zinc-600">& Progress.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Feedback for waiting states. From shimmering skeletons to complex physics simulations.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Skeleton Shimmer">
             <SkeletonCard />
          </Section>

          <Section title="02 — Classic Spinners">
             <Spinners />
          </Section>

          <Section title="03 — Upload Progress">
             <FileUploadLoader />
          </Section>

          <Section title="04 — Button State">
             <ButtonLoader />
          </Section>

          <Section title="05 — Terminal Output">
             <TerminalLoader />
          </Section>

          <Section title="06 — Wifi Pulse">
             <WifiPulse />
          </Section>

          <Section title="07 — Orbital Physics">
             <OrbitalLoader />
          </Section>

          <Section title="08 — Typing Indicators">
             <TypingDots />
          </Section>

          <Section title="09 — Audio Waveform">
             <AudioWave />
          </Section>

          <Section title="10 — Gooey Liquid">
             <LiquidLoader />
          </Section>

          <Section title="11 — DNA Helix">
             <DnaLoader />
          </Section>

          <Section title="12 — Glitch Text">
             <GlitchLoader />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default LoadersDemo;