import React, { useState } from "react";
import { Percent, MoveUpRight } from "lucide-react";

const NeonCalculator = () => {
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(24);
  const monthly = (amount + (amount * 0.05)) / months;

  return (
    <div className="relative group w-full max-w-md">
       {/* Glow Behind */}
       <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
       
       <div className="relative bg-[#09090b] border border-white/10 rounded-2xl p-8 w-full">
          <div className="flex justify-between items-center mb-8">
             <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Percent size={16} className="text-emerald-500" /> Smart Estimator
             </h3>
             <span className="text-xs font-mono text-zinc-500 bg-zinc-900 px-2 py-1 rounded">5% APR</span>
          </div>

          <div className="space-y-8">
             <div>
                <div className="flex justify-between text-sm mb-4">
                   <span className="text-zinc-400">Loan Amount</span>
                   <span className="text-white font-mono">${amount.toLocaleString()}</span>
                </div>
                <input 
                  type="range" min="10000" max="100000" step="5000"
                  value={amount} onChange={(e) => setAmount(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400"
                />
             </div>
             <div>
                <div className="flex justify-between text-sm mb-4">
                   <span className="text-zinc-400">Repayment</span>
                   <span className="text-white font-mono">{months} Months</span>
                </div>
                <input 
                  type="range" min="6" max="60" step="6"
                  value={months} onChange={(e) => setMonths(Number(e.target.value))}
                  className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400"
                />
             </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/5 flex items-center justify-between">
             <div>
                <span className="text-xs text-zinc-500 uppercase tracking-widest block mb-1">Monthly</span>
                <span className="text-3xl font-bold text-white font-mono">
                   ${Math.floor(monthly).toLocaleString()}
                </span>
             </div>
             <button className="h-12 w-12 bg-white rounded-full flex items-center justify-center hover:bg-emerald-400 hover:scale-110 transition-all text-black">
                <MoveUpRight size={20} />
             </button>
          </div>
       </div>
    </div>
  );
};

export default NeonCalculator;