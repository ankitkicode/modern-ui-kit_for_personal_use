import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  CreditCard, TrendingUp, Lock, ArrowUpRight, 
  Wallet, PieChart, ShieldCheck, Zap 
} from "lucide-react";

// --- TAB 1: SPEND (Metal Card Visual) ---
const SpendVisual = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.9 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ duration: 0.4 }}
    className="relative w-full h-full flex items-center justify-center"
  >
    {/* Background Glow */}
    <div className="absolute inset-0 bg-emerald-500/20 blur-[80px] rounded-full"></div>
    
    {/* The Card */}
    <div className="relative w-[380px] h-[240px] rounded-[2rem] bg-[#111] border border-white/10 shadow-2xl overflow-hidden group perspective-1000">
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
       
       {/* Shine Effect */}
       <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
       
       <div className="relative z-10 p-8 flex flex-col justify-between h-full">
          <div className="flex justify-between items-start">
             <div className="text-zinc-500 text-xs font-mono tracking-[0.2em] uppercase">Titanium / Black</div>
             <Zap className="text-emerald-500 fill-emerald-500" size={24} />
          </div>
          <div className="text-2xl font-mono text-white tracking-widest flex gap-4">
             <span>••••</span><span>••••</span><span>••••</span><span>8842</span>
          </div>
       </div>
    </div>

    {/* Floating Tag */}
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="absolute bottom-10 -right-4 bg-zinc-900/90 backdrop-blur border border-white/10 p-3 rounded-xl flex items-center gap-3 shadow-xl"
    >
       <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
          <Zap size={14} />
       </div>
       <div>
          <p className="text-xs text-zinc-400">Cashback Earned</p>
          <p className="text-white font-bold font-mono">$1,240.50</p>
       </div>
    </motion.div>
  </motion.div>
);

// --- TAB 2: INVEST (Live Graph Visual) ---
const InvestVisual = () => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.4 }}
    className="relative w-full h-full flex items-center justify-center"
  >
    <div className="w-[450px] bg-[#0a0a0a] border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
       {/* Header */}
       <div className="flex justify-between items-center mb-8">
          <div>
             <p className="text-zinc-500 text-xs uppercase tracking-wider">Portfolio Value</p>
             <h3 className="text-3xl font-bold text-white">$142,894.00</h3>
          </div>
          <div className="bg-emerald-500/10 text-emerald-500 px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
             <TrendingUp size={14} /> +12.4%
          </div>
       </div>

       {/* Animated Bars */}
       <div className="flex items-end gap-2 h-40">
          {[40, 60, 45, 70, 55, 85, 65, 95, 75, 100].map((h, i) => (
             <motion.div
                key={i}
                initial={{ height: "10%" }}
                animate={{ height: `${h}%` }}
                transition={{ duration: 0.6, delay: i * 0.05, ease: "backOut" }}
                className="flex-1 bg-zinc-800 rounded-t-sm hover:bg-emerald-500 transition-colors"
             />
          ))}
       </div>

       {/* Floating Stock Chips */}
       <div className="flex gap-3 mt-6 overflow-hidden">
          {["AAPL +2.1%", "TSLA +4.5%", "BTC +1.2%", "ETH +3.4%"].map((stock, i) => (
             <span key={i} className="text-[10px] font-mono bg-zinc-900 border border-white/5 px-2 py-1 rounded text-zinc-400 whitespace-nowrap">
                {stock}
             </span>
          ))}
       </div>
    </div>
  </motion.div>
);

// --- TAB 3: SAVE (Vault Visual) ---
const SaveVisual = () => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.95 }}
    transition={{ duration: 0.4 }}
    className="relative w-full h-full flex items-center justify-center"
  >
    <div className="w-[400px] h-[300px] bg-gradient-to-b from-zinc-800 to-black rounded-[2rem] p-1 border border-white/10 shadow-2xl relative">
       <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 rounded-[2rem]"></div>
       
       <div className="h-full w-full bg-[#050505] rounded-[1.8rem] flex flex-col items-center justify-center relative overflow-hidden">
          {/* Lock Animation */}
          <motion.div 
             initial={{ scale: 0.8, opacity: 0.5 }}
             animate={{ scale: 1, opacity: 1 }}
             transition={{ duration: 2, repeat: Infinity, repeatType: "reverse" }}
             className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mb-6"
          >
             <Lock size={40} className="text-emerald-500" />
          </motion.div>
          
          <h3 className="text-white font-bold text-xl mb-1">High Yield Vault</h3>
          <p className="text-emerald-400 font-mono text-sm">4.50% APY Active</p>

          {/* Particles */}
          <div className="absolute inset-0 pointer-events-none">
             {[...Array(6)].map((_, i) => (
                <motion.div
                   key={i}
                   className="absolute w-1 h-1 bg-emerald-500 rounded-full"
                   initial={{ opacity: 0, y: 50, x: Math.random() * 100 - 50 }}
                   animate={{ opacity: [0, 1, 0], y: -50 }}
                   transition={{ duration: 2, delay: i * 0.3, repeat: Infinity }}
                   style={{ left: "50%", top: "60%" }}
                />
             ))}
          </div>
       </div>
    </div>
  </motion.div>
);

// --- MAIN COMPONENT ---
const WealthEcosystem = () => {
  const [activeTab, setActiveTab] = useState("spend");

  const tabs = [
    { id: "spend", label: "Spend", icon: CreditCard, desc: "Metal cards with 1% cashback on everything." },
    { id: "invest", label: "Invest", icon: TrendingUp, desc: "Automated portfolios and fractional shares." },
    { id: "save", label: "Save", icon: Lock, desc: "Industry-leading 4.5% APY on savings." },
  ];

  return (
    <section className="py-32 px-6 bg-[#02040a] relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* LEFT: CONTROLS */}
        <div>
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-zinc-400 mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              The Ecosystem
           </div>
           
           <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
              One account. <br/>
              <span className="text-zinc-600">Limitless possibilities.</span>
           </h2>
           <p className="text-zinc-400 text-lg mb-12 max-w-md">
              Stop switching between 5 different apps. VaultX unifies your financial life into one powerful operating system.
           </p>

           <div className="space-y-4">
              {tabs.map((tab) => (
                 <div 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`p-6 rounded-2xl cursor-pointer border transition-all duration-300 flex items-center gap-6 group ${
                       activeTab === tab.id 
                       ? "bg-zinc-900 border-emerald-500/50 shadow-[0_0_30px_-10px_rgba(16,185,129,0.2)]" 
                       : "bg-transparent border-transparent hover:bg-white/5"
                    }`}
                 >
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                       activeTab === tab.id ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-400 group-hover:text-white"
                    }`}>
                       <tab.icon size={20} />
                    </div>
                    <div>
                       <h4 className={`text-lg font-bold mb-1 ${activeTab === tab.id ? "text-white" : "text-zinc-400 group-hover:text-white"}`}>
                          {tab.label}
                       </h4>
                       <p className="text-sm text-zinc-500">{tab.desc}</p>
                    </div>
                    
                    {/* Arrow Indicator */}
                    <div className={`ml-auto transition-opacity ${activeTab === tab.id ? "opacity-100" : "opacity-0"}`}>
                       <ArrowUpRight className="text-emerald-500" />
                    </div>
                 </div>
              ))}
           </div>
        </div>

        {/* RIGHT: DYNAMIC VISUALS */}
        <div className="h-[500px] w-full bg-[#050505] rounded-[3rem] border border-white/10 relative overflow-hidden flex items-center justify-center">
           {/* Grid Background */}
           <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
           
           <AnimatePresence mode="wait">
              {activeTab === "spend" && <SpendVisual key="spend" />}
              {activeTab === "invest" && <InvestVisual key="invest" />}
              {activeTab === "save" && <SaveVisual key="save" />}
           </AnimatePresence>
        </div>

      </div>
    </section>
  );
};

export default WealthEcosystem;