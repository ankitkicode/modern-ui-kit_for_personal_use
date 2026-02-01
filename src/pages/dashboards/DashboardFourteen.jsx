import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Copy, Check, Terminal, Sparkles, Activity, Heart, 
  Play, Zap, Moon, Search, ArrowUpRight, Shield, 
  Cpu, Music2, Share2, Layers, Palette, CreditCard,
  Wifi, BarChart3, Cloud, FileText, Bell, CheckCircle2,
  Fingerprint, Mic, Sliders
} from "lucide-react";

// --- GLOBAL ASSETS ---
const BackgroundGrid = () => (
  <div className="absolute inset-0 pointer-events-none z-0">
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
    <div className="absolute top-0 left-0 right-0 h-[500px] bg-gradient-to-b from-indigo-500/10 via-purple-500/5 to-transparent blur-[120px]"></div>
  </div>
);

// --- HELPER: WRAPPER COMPONENT ---
const ComponentCard = ({ children, title, className = "", colSpan = "col-span-1" }) => {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      className={`relative group rounded-3xl border border-white/5 bg-[#0a0a0a] overflow-hidden ${className} ${colSpan}`}
    >
      <div className="absolute top-3 right-3 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={handleCopy} className="p-2 bg-black/50 backdrop-blur-md border border-white/10 rounded-lg text-white hover:bg-white/20 transition-all shadow-lg">
          {copied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
        </button>
      </div>
      {title && (
        <div className="absolute top-4 left-4 z-30 pointer-events-none">
           <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 bg-black/80 backdrop-blur px-2 py-1 rounded border border-white/5">{title}</span>
        </div>
      )}
      {children}
    </motion.div>
  );
};

// ==========================================
// 1. FINTECH & CRYPTO SERIES
// ==========================================

const GlassCreditCard = () => (
  <div className="h-full p-6 flex flex-col justify-between bg-gradient-to-br from-white/10 to-white/0 relative overflow-hidden backdrop-blur-xl">
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 opacity-50"></div>
    <div className="relative z-10 flex justify-between items-start">
      <div className="w-12 h-8 rounded bg-gradient-to-r from-yellow-200 to-yellow-500 opacity-80 shadow-sm"></div>
      <Wifi size={20} className="text-white/50 rotate-90" />
    </div>
    <div className="relative z-10 mt-8">
      <p className="font-mono text-white/90 text-lg tracking-widest">4920 •••• •••• 9928</p>
    </div>
    <div className="relative z-10 flex justify-between items-end mt-4">
      <div>
        <p className="text-[10px] text-white/50 uppercase tracking-wider">Card Holder</p>
        <p className="text-sm font-bold text-white">ALEX MORGAN</p>
      </div>
      <div className="text-right">
        <p className="text-[10px] text-white/50 uppercase tracking-wider">Expires</p>
        <p className="text-sm font-bold text-white">12/28</p>
      </div>
    </div>
  </div>
);

const CryptoRow = () => (
  <div className="p-6 flex flex-col justify-center h-full relative">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
          <span className="font-bold">₿</span>
        </div>
        <div>
          <h4 className="text-white font-bold text-sm">Bitcoin</h4>
          <p className="text-zinc-500 text-xs">BTC/USD</p>
        </div>
      </div>
      <div className="text-right">
        <h4 className="text-white font-mono font-bold">$43,210</h4>
        <p className="text-emerald-400 text-xs font-bold">+2.4%</p>
      </div>
    </div>
    {/* Mini Chart */}
    <div className="h-8 w-full flex items-end gap-1 opacity-50 mt-2">
       {[30, 50, 40, 70, 50, 80, 90, 60, 85].map((h, i) => (
          <div key={i} className="flex-1 bg-emerald-500 rounded-t-sm" style={{ height: `${h}%` }}></div>
       ))}
    </div>
  </div>
);

const BalanceCard = () => (
  <div className="p-6 h-full flex flex-col justify-between bg-zinc-900/50">
    <div>
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-1">Total Balance</p>
      <h3 className="text-3xl font-bold text-white tracking-tight">$124,500.00</h3>
    </div>
    <div className="flex gap-2 mt-4">
      <button className="flex-1 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200 transition-colors">Deposit</button>
      <button className="flex-1 py-2 bg-zinc-800 text-white text-xs font-bold rounded-lg hover:bg-zinc-700 transition-colors">Send</button>
    </div>
  </div>
);

// ==========================================
// 2. MEDIA & CREATIVE SERIES
// ==========================================

const MusicPlayer = () => (
  <div className="p-4 flex items-center gap-4 h-full hover:bg-white/5 transition-colors cursor-pointer">
    <div className="w-16 h-16 rounded-xl relative overflow-hidden shadow-lg group/img">
       <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=200&q=80" className="w-full h-full object-cover" />
       <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
          <Play size={20} fill="white" className="text-white" />
       </div>
    </div>
    <div className="flex-1 min-w-0">
       <h4 className="text-white font-bold text-sm truncate">Blinding Lights</h4>
       <p className="text-zinc-500 text-xs truncate">The Weeknd</p>
       <div className="w-full bg-zinc-800 h-1 rounded-full mt-2 overflow-hidden">
          <div className="bg-white h-full w-2/3"></div>
       </div>
    </div>
  </div>
);

const GlassVisualizer = () => (
  <div className="relative h-48 w-full overflow-hidden">
    <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=600&q=80" className="absolute inset-0 w-full h-full object-cover" />
    <div className="absolute inset-0 bg-black/20 backdrop-blur-md p-6 flex flex-col justify-end">
       <div className="flex justify-between items-end">
          <div>
             <h4 className="text-white font-bold text-lg">Midnight City</h4>
             <p className="text-white/70 text-xs">M83</p>
          </div>
          <div className="flex gap-1 h-8 items-end">
             {[...Array(8)].map((_, i) => (
                <motion.div 
                   key={i}
                   animate={{ height: ["20%", "100%", "40%"] }}
                   transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                   className="w-1.5 bg-white/80 rounded-full"
                />
             ))}
          </div>
       </div>
    </div>
  </div>
);

const ImageCard = () => (
  <div className="relative group h-64">
     <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity transition-transform duration-500 group-hover:scale-105" />
     <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-100 p-4 flex flex-col justify-end">
        <div className="flex items-center gap-2">
           <div className="w-8 h-8 rounded-full border-2 border-white overflow-hidden">
              <img src="https://i.pravatar.cc/100?img=32" />
           </div>
           <span className="text-white font-bold text-sm">@alex_creator</span>
        </div>
        <div className="flex gap-4 mt-2 text-white/80 text-xs font-medium pl-10">
           <span className="flex items-center gap-1"><Heart size={12} fill="white" /> 12k</span>
           <span className="flex items-center gap-1"><Share2 size={12} /> 450</span>
        </div>
     </div>
  </div>
);

// ==========================================
// 3. CYBERPUNK & GAMING SERIES
// ==========================================

const CyberStat = () => (
  <div className="p-6 bg-[#050505] relative overflow-hidden font-mono h-full flex flex-col justify-center">
     <div className="absolute right-0 top-0 p-3 opacity-20">
        <Cpu size={48} className="text-emerald-500" />
     </div>
     <p className="text-emerald-600 text-xs font-bold mb-1">SYSTEM_LOAD</p>
     <div className="flex items-end gap-2">
        <span className="text-4xl text-white font-bold tracking-tighter">98<span className="text-emerald-500">%</span></span>
        <span className="text-xs text-zinc-500 mb-2">/ CORE_04</span>
     </div>
     <div className="w-full bg-zinc-900 h-1 mt-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-emerald-500 w-[98%] shadow-[0_0_10px_#10b981]"></div>
     </div>
  </div>
);

const GlitchButton = () => (
  <div className="p-6 flex items-center justify-center h-full bg-zinc-900/30">
     <button className="relative group px-8 py-3 bg-transparent border border-pink-500 text-pink-500 font-mono font-bold uppercase tracking-wider overflow-hidden hover:bg-pink-500 hover:text-black transition-all shadow-[0_0_20px_rgba(236,72,153,0.2)]">
        <span className="relative z-10 group-hover:hidden">Initialize</span>
        <span className="relative z-10 hidden group-hover:block">Launch_Protocol</span>
        <div className="absolute inset-0 bg-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></div>
     </button>
  </div>
);

// ==========================================
// 4. HEALTH & DATA SERIES
// ==========================================

const ActivityRingCard = () => (
  <div className="p-6 flex items-center justify-between h-full bg-[#0f0f0f]">
     <div>
        <p className="text-xs font-bold text-rose-500 uppercase tracking-widest mb-1">Move</p>
        <h3 className="text-3xl font-mono font-bold text-white">450</h3>
        <p className="text-xs text-zinc-500 mt-1">/ 600 KCAL</p>
     </div>
     <div className="relative w-20 h-20">
        <svg className="w-full h-full -rotate-90">
           <circle cx="40" cy="40" r="36" stroke="#331015" strokeWidth="8" fill="none" />
           <circle cx="40" cy="40" r="36" stroke="#f43f5e" strokeWidth="8" fill="none" strokeDasharray="226" strokeDashoffset="50" strokeLinecap="round" className="drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]" />
        </svg>
        <Activity size={20} className="absolute inset-0 m-auto text-rose-500" />
     </div>
  </div>
);

const HeartRateGraph = () => (
  <div className="p-6 relative h-48 flex flex-col justify-between">
     <div className="flex justify-between items-center">
        <div className="flex items-center gap-2 text-rose-500">
           <Heart size={16} fill="currentColor" />
           <span className="text-xs font-bold uppercase">Heart Rate</span>
        </div>
        <span className="text-white font-mono font-bold">82 BPM</span>
     </div>
     <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-rose-500/10 to-transparent"></div>
     <svg className="absolute bottom-0 left-0 right-0 w-full h-24" preserveAspectRatio="none">
        <path d="M0,50 L20,50 L30,20 L40,80 L50,50 L80,50 L90,10 L100,90 L110,50 L150,50 L160,30 L170,70 L180,50 L300,50" fill="none" stroke="#f43f5e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
     </svg>
  </div>
);

// ==========================================
// 5. PRODUCTIVITY & SAAS SERIES
// ==========================================

const FileUpload = () => (
  <div className="p-6 h-full flex flex-col justify-center items-center text-center border-2 border-dashed border-zinc-800 rounded-2xl hover:border-indigo-500/50 hover:bg-indigo-500/5 transition-all group cursor-pointer">
     <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
        <Cloud size={20} className="text-zinc-400 group-hover:text-indigo-400" />
     </div>
     <p className="text-sm font-bold text-white">Click to upload</p>
     <p className="text-xs text-zinc-500 mt-1">SVG, PNG, JPG (max 2MB)</p>
  </div>
);

const ToggleSwitch = () => {
   const [isOn, setIsOn] = useState(true);
   return (
      <div 
         onClick={() => setIsOn(!isOn)}
         className={`p-5 cursor-pointer transition-all duration-300 h-full flex flex-col justify-between ${isOn ? "bg-white text-black" : "bg-zinc-900 text-white"}`}
      >
         <div className="flex justify-between items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isOn ? "bg-orange-500 text-white" : "bg-zinc-800 text-zinc-400"}`}>
               <Zap size={16} fill="currentColor" />
            </div>
            <div className={`w-8 h-5 rounded-full p-0.5 ${isOn ? "bg-black/10" : "bg-zinc-700"}`}>
               <motion.div animate={{ x: isOn ? 12 : 0 }} className={`w-4 h-4 rounded-full shadow-sm ${isOn ? "bg-white" : "bg-zinc-500"}`} />
            </div>
         </div>
         <div>
            <h4 className="font-bold text-sm">Smart Light</h4>
            <p className={`text-[10px] font-medium ${isOn ? "text-black/60" : "text-zinc-500"}`}>{isOn ? "On • 80%" : "Off"}</p>
         </div>
      </div>
   );
};

const UserPill = () => (
   <div className="p-4 flex items-center justify-between hover:bg-white/5 cursor-pointer transition-colors">
      <div className="flex items-center gap-3">
         <div className="relative">
            <img src="https://i.pravatar.cc/100?img=12" className="w-10 h-10 rounded-full border border-white/10" />
            <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-black rounded-full"></div>
         </div>
         <div>
            <h4 className="text-sm font-bold text-white">Sarah Smith</h4>
            <p className="text-xs text-zinc-500">Product Designer</p>
         </div>
      </div>
      <button className="p-2 text-zinc-400 hover:text-white"><Mic size={16} /></button>
   </div>
);

const NotificationToast = () => (
   <div className="p-4 flex items-start gap-3 bg-zinc-900/80 backdrop-blur border-l-2 border-blue-500">
      <div className="mt-0.5 text-blue-500"><Bell size={16} /></div>
      <div>
         <h4 className="text-sm font-bold text-white">New Message</h4>
         <p className="text-xs text-zinc-400 mt-1 leading-relaxed">Alex commented on your post: "This design is fire! 🔥"</p>
      </div>
      <button className="text-zinc-500 hover:text-white ml-auto"><Share2 size={14} /></button>
   </div>
);

const AiPromptInput = () => (
   <div className="p-6 flex flex-col justify-center h-full bg-gradient-to-br from-purple-900/20 to-indigo-900/20">
      <div className="flex items-center gap-2 mb-3 text-indigo-300">
         <Sparkles size={14} />
         <span className="text-[10px] font-bold uppercase tracking-wider">AI Assistant</span>
      </div>
      <div className="relative group/input">
         <input 
            type="text" 
            placeholder="Ask anything..." 
            className="w-full bg-black/40 border border-white/10 rounded-xl pl-4 pr-10 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none transition-all" 
         />
         <button className="absolute right-2 top-2 p-1.5 bg-indigo-600 rounded-lg text-white hover:bg-indigo-500 transition-colors">
            <ArrowUpRight size={14} />
         </button>
      </div>
   </div>
);

const StatMini = () => (
   <div className="p-5 flex items-center justify-between hover:bg-zinc-900 transition-colors">
      <div className="flex items-center gap-3">
         <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <BarChart3 size={20} />
         </div>
         <div>
            <p className="text-xs text-zinc-500 uppercase font-bold">Revenue</p>
            <h4 className="text-lg font-bold text-white">$24,500</h4>
         </div>
      </div>
      <span className="text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded">+12%</span>
   </div>
);

const SecurityShield = () => (
   <div className="p-6 flex flex-col items-center justify-center text-center h-full bg-emerald-900/10 border-emerald-500/20">
      <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-500 mb-3 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
         <Shield size={24} />
      </div>
      <h4 className="text-emerald-400 font-bold text-sm">System Secure</h4>
      <p className="text-emerald-500/60 text-xs mt-1">No threats detected</p>
   </div>
);

// ==========================================
// MAIN PAGE LAYOUT
// ==========================================

const DashboardFourteen = () => {
  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans selection:bg-indigo-500/30 pb-20">
      <BackgroundGrid />
      
      <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">
         {/* Hero Header */}
         <div className="text-center mb-20">
            <div className="inline-flex items-center justify-center p-1 rounded-full bg-white/5 border border-white/10 mb-6">
               <div className="px-4 py-1 bg-white text-black rounded-full text-xs font-bold">New</div>
               <span className="px-4 text-xs text-zinc-400">Design System v2.0</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
               UI Component <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Library</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
               A curated collection of 20+ award-winning styled components. 
               Ready to copy-paste into your React projects.
            </p>
         </div>

         {/* GRID SYSTEM */}
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[minmax(180px,auto)]">
            
            {/* Row 1 */}
            <ComponentCard title="Glass Card" colSpan="lg:col-span-1 row-span-1">
               <GlassCreditCard />
            </ComponentCard>
            
            <ComponentCard title="Activity" colSpan="lg:col-span-1 row-span-1">
               <ActivityRingCard />
            </ComponentCard>

            <ComponentCard title="Visualizer" colSpan="lg:col-span-2 row-span-1">
               <GlassVisualizer />
            </ComponentCard>

            {/* Row 2 */}
            <ComponentCard title="Crypto" colSpan="lg:col-span-1 row-span-1">
               <CryptoRow />
            </ComponentCard>

            <ComponentCard title="Cyberpunk" colSpan="lg:col-span-1 row-span-1">
               <CyberStat />
            </ComponentCard>

            <ComponentCard title="Player" colSpan="lg:col-span-1 row-span-1">
               <MusicPlayer />
            </ComponentCard>

            <ComponentCard title="Toggle" colSpan="lg:col-span-1 row-span-1">
               <ToggleSwitch />
            </ComponentCard>

            {/* Row 3 */}
            <ComponentCard title="Post" colSpan="lg:col-span-1 row-span-2">
               <ImageCard />
            </ComponentCard>

            <ComponentCard title="AI Input" colSpan="lg:col-span-2 row-span-1">
               <AiPromptInput />
            </ComponentCard>

            <ComponentCard title="Upload" colSpan="lg:col-span-1 row-span-1">
               <FileUpload />
            </ComponentCard>

            {/* Row 4 */}
            <ComponentCard title="ECG" colSpan="lg:col-span-2 row-span-1">
               <HeartRateGraph />
            </ComponentCard>

            <ComponentCard title="Button" colSpan="lg:col-span-1 row-span-1">
               <GlitchButton />
            </ComponentCard>

            {/* Row 5 */}
            <ComponentCard title="User" colSpan="lg:col-span-1 row-span-1">
               <UserPill />
            </ComponentCard>

            <ComponentCard title="Notification" colSpan="lg:col-span-2 row-span-1">
               <div className="flex flex-col justify-center h-full px-6 space-y-2">
                  <NotificationToast />
               </div>
            </ComponentCard>

            <ComponentCard title="Security" colSpan="lg:col-span-1 row-span-1">
               <SecurityShield />
            </ComponentCard>

            {/* Row 6 */}
            <ComponentCard title="Wallet" colSpan="lg:col-span-1 row-span-1">
               <BalanceCard />
            </ComponentCard>

            <ComponentCard title="Stat" colSpan="lg:col-span-1 row-span-1">
               <StatMini />
            </ComponentCard>

         </div>
         
         <footer className="mt-20 text-center text-zinc-600 text-sm">
            <p>Built with React, Tailwind CSS, Lucide & Framer Motion.</p>
         </footer>
      </div>
      
      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(500%); }
        }
        .animate-scan { animation: scan 3s linear infinite; }
      `}</style>
    </div>
  );
};

export default DashboardFourteen;