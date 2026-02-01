import React from "react";
import { Globe, ArrowRight, ShieldCheck, Activity } from "lucide-react";
import NeonCalculator from "./NeonCalculator"; // Import Calculator

const FeaturesGrid = () => {
  return (
    <section className="py-32 px-6 relative">
         <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
               
               {/* 1. Calculator Block */}
               <div className="md:col-span-4 bg-[#0a0a0a] rounded-[2rem] border border-white/10 p-2 flex items-center justify-center min-h-[400px]">
                  <NeonCalculator />
               </div>

               {/* 2. Global Map Block */}
               <div className="md:col-span-8 bg-[#0a0a0a] rounded-[2rem] border border-white/10 p-10 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:20px_20px] opacity-20"></div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                     <div className="flex justify-between items-start">
                        <div>
                           <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center mb-4 text-white">
                              <Globe size={24} />
                           </div>
                           <h3 className="text-3xl font-bold text-white">Borderless</h3>
                           <p className="text-zinc-400 mt-2">Send money to 160+ countries.</p>
                        </div>
                        <button className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors">
                           <ArrowRight />
                        </button>
                     </div>
                     {/* Map Decoration */}
                     <div className="mt-8 w-full h-32 border-t border-white/10 relative">
                        <div className="absolute top-0 left-1/4 h-full w-[1px] bg-gradient-to-b from-emerald-500 to-transparent"></div>
                        <div className="absolute top-0 left-2/4 h-full w-[1px] bg-gradient-to-b from-cyan-500 to-transparent delay-75"></div>
                        <div className="absolute top-0 left-3/4 h-full w-[1px] bg-gradient-to-b from-purple-500 to-transparent delay-150"></div>
                        <div className="absolute -top-1.5 left-1/4 w-3 h-3 bg-emerald-500 rounded-full shadow-[0_0_10px_#10b981]"></div>
                     </div>
                  </div>
               </div>

               {/* 3. Security Block */}
               <div className="md:col-span-6 bg-gradient-to-br from-emerald-900/20 to-black rounded-[2rem] border border-emerald-500/20 p-8 flex items-center gap-6 group cursor-pointer hover:border-emerald-500/50 transition-colors">
                  <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                     <ShieldCheck size={32} />
                  </div>
                  <div>
                     <h4 className="text-xl font-bold text-white">Vault Security</h4>
                     <p className="text-zinc-400 text-sm">256-bit encryption & Biometric Auth.</p>
                  </div>
               </div>

               {/* 4. Analytics Block */}
               <div className="md:col-span-6 bg-[#0a0a0a] rounded-[2rem] border border-white/10 p-8 flex items-center gap-6 group cursor-pointer hover:border-white/30 transition-colors">
                  <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                     <Activity size={32} />
                  </div>
                  <div>
                     <h4 className="text-xl font-bold text-white">Real-time Insights</h4>
                     <p className="text-zinc-400 text-sm">Track wealth flow instantly.</p>
                  </div>
               </div>

            </div>
         </div>
      </section>
  );
};

export default FeaturesGrid;