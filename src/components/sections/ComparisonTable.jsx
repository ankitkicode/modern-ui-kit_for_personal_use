import React from "react";
import { motion } from "framer-motion";
import { Check, X, Landmark, Building2, HelpCircle } from "lucide-react";

const ComparisonTable = () => {
  const features = [
    { name: "Monthly Maintenance", us: "$0.00", them: "$12 - $25", highlight: true },
    { name: "International Transfers", us: "Real Exchange Rate", them: "Markup + Fees ($30+)" },
    { name: "Annual Yield (APY)", us: "4.50%", them: "0.01%", highlight: true },
    { name: "Overdraft Fees", us: "None", them: "$35 per item" },
    { name: "Card Material", us: "Aerospace Titanium", them: "Plastic" },
    { name: "Settlement Speed", us: "Instant", them: "2-3 Business Days" },
  ];

  return (
    <section className="py-24 px-6 relative">
       {/* Background Ambience */}
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-emerald-900/10 rounded-full blur-[120px] pointer-events-none"></div>

       <div className="max-w-6xl mx-auto">
          
          {/* Section Header */}
          <div className="text-center mb-20">
             <motion.div 
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-zinc-400 mb-6"
             >
                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                vs
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Comparison
             </motion.div>
             <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
                Stop paying for <br/>
                <span className="text-zinc-600">your own money.</span>
             </h2>
          </div>

          {/* The Table Container */}
          <div className="relative bg-[#0a0a0a] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl">
             
             {/* Header Row */}
             <div className="grid grid-cols-12 border-b border-white/10 bg-white/[0.02]">
                <div className="col-span-4 p-8 flex items-end pb-6">
                   <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">Feature</span>
                </div>
                
                {/* Competitor Header */}
                <div className="col-span-4 p-8 border-l border-white/5 flex flex-col items-center justify-center gap-3 opacity-50 grayscale transition-all duration-500 hover:grayscale-0 hover:opacity-100">
                   <div className="w-12 h-12 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400">
                      <Building2 size={24} />
                   </div>
                   <span className="font-bold text-zinc-300 text-sm">Traditional Banks</span>
                </div>

                {/* VaultX Header */}
                <div className="col-span-4 p-8 border-l border-white/5 flex flex-col items-center justify-center gap-3 relative overflow-hidden bg-emerald-900/10">
                   <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
                   <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-black shadow-[0_0_20px_rgba(16,185,129,0.4)]">
                      <Landmark size={24} />
                   </div>
                   <span className="font-bold text-white text-sm">Vault X</span>
                </div>
             </div>

             {/* Rows */}
             <div className="divide-y divide-white/5">
                {features.map((item, i) => (
                   <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="grid grid-cols-12 group hover:bg-white/[0.02] transition-colors relative"
                   >
                      {/* Feature Name */}
                      <div className="col-span-4 p-6 md:p-8 flex items-center">
                         <div className="flex items-center gap-2">
                            <span className="text-zinc-300 font-medium text-sm md:text-base">{item.name}</span>
                            <HelpCircle size={14} className="text-zinc-700 cursor-help" />
                         </div>
                      </div>

                      {/* Them (Bad) */}
                      <div className="col-span-4 p-6 md:p-8 border-l border-white/5 flex items-center justify-center text-center">
                         <span className="text-zinc-500 font-mono text-sm line-through decoration-red-500/50 decoration-2">
                            {item.them}
                         </span>
                      </div>

                      {/* Us (Good) */}
                      <div className="col-span-4 p-6 md:p-8 border-l border-white/5 flex items-center justify-center bg-emerald-500/[0.02] group-hover:bg-emerald-500/[0.05] transition-colors relative">
                         {item.highlight && (
                            <div className="absolute left-0 w-1 h-full bg-emerald-500/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                         )}
                         <span className={`font-bold font-mono text-sm md:text-base flex items-center gap-2 ${item.highlight ? "text-emerald-400" : "text-white"}`}>
                            {item.us === "Instant" || item.us === "None" || item.us === "$0.00" ? (
                               <Check size={16} className="text-emerald-500" /> 
                            ) : null}
                            {item.us}
                         </span>
                      </div>
                   </motion.div>
                ))}
             </div>

             {/* Bottom Summary */}
             <div className="p-8 bg-zinc-900/50 border-t border-white/10 text-center">
                <p className="text-zinc-400 text-sm">
                   Average savings per user: <span className="text-white font-bold">$480 / year</span>
                </p>
             </div>

          </div>
       </div>
    </section>
  );
};

export default ComparisonTable;