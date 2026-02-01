import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Zap, Sparkles } from "lucide-react";

// --- DATA ---
const plans = [
  {
    id: "starter",
    name: "Starter",
    desc: "Perfect for side projects.",
    price: { monthly: 0, yearly: 0 },
    features: ["3 Projects", "Community Support", "1GB Storage", "Basic Analytics"],
    popular: false
  },
  {
    id: "pro",
    name: "Pro",
    desc: "For serious developers.",
    price: { monthly: 29, yearly: 24 }, // Yearly price per month
    features: ["Unlimited Projects", "Priority Support", "100GB Storage", "Advanced Analytics", "Custom Domains"],
    popular: true // Highlighted
  },
  {
    id: "enterprise",
    name: "Scale",
    desc: "For large teams.",
    price: { monthly: 99, yearly: 89 },
    features: ["Unlimited Everything", "24/7 Phone Support", "SSO & Audit Logs", "Custom SLA", "Dedicated Manager"],
    popular: false
  }
];

const Pricing8 = () => {
  const [billing, setBilling] = useState("monthly"); // 'monthly' | 'yearly'

  return (
    <section className="bg-[#050505] py-32 px-6 relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-pink-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
         
         {/* Header & Toggle */}
         <div className="flex flex-col items-center text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tight">
               Simple, transparent <br />
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">pricing.</span>
            </h2>

            {/* Toggle Switch */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-white/5 border border-white/10">
               {["monthly", "yearly"].map((cycle) => (
                  <button
                     key={cycle}
                     onClick={() => setBilling(cycle)}
                     className="relative px-6 py-2 rounded-full text-sm font-medium transition-all z-10"
                  >
                     {billing === cycle && (
                        <motion.div 
                           layoutId="billing-pill"
                           className="absolute inset-0 bg-zinc-800 rounded-full"
                           transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                        />
                     )}
                     <span className={`relative z-10 capitalize ${billing === cycle ? "text-white" : "text-zinc-400"}`}>
                        {cycle}
                        {cycle === "yearly" && <span className="ml-2 text-[10px] text-pink-400 font-bold">-20%</span>}
                     </span>
                  </button>
               ))}
            </div>
         </div>

         {/* Cards Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {plans.map((plan, i) => (
               <div 
                  key={plan.id}
                  className={`relative p-8 rounded-3xl transition-all duration-300 ${
                     plan.popular 
                     ? "bg-[#0f0f0f] border border-pink-500/30 shadow-[0_0_40px_-10px_rgba(236,72,153,0.3)] scale-105 z-10" 
                     : "bg-black/40 border border-white/5 hover:bg-white/5"
                  }`}
               >
                  {/* Popular Badge */}
                  {plan.popular && (
                     <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-pink-500 to-purple-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg flex items-center gap-1">
                        <Sparkles size={10} fill="currentColor" /> Most Popular
                     </div>
                  )}

                  <div className="mb-8">
                     <h3 className="text-lg font-bold text-white mb-2">{plan.name}</h3>
                     <p className="text-zinc-500 text-sm h-10">{plan.desc}</p>
                  </div>

                  <div className="flex items-end gap-1 mb-8">
                     <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                        ${billing === "monthly" ? plan.price.monthly : plan.price.yearly}
                     </span>
                     <span className="text-zinc-500 text-sm mb-1">/mo</span>
                  </div>

                  <button className={`w-full py-3 rounded-xl font-bold text-sm uppercase tracking-wider transition-all mb-8 ${
                     plan.popular 
                     ? "bg-white text-black hover:bg-zinc-200 shadow-lg" 
                     : "bg-white/5 text-white hover:bg-white/10 border border-white/5"
                  }`}>
                     Get Started
                  </button>

                  <div className="space-y-4">
                     {plan.features.map((feature, j) => (
                        <div key={j} className="flex items-start gap-3 text-sm text-zinc-400">
                           <div className={`mt-0.5 p-0.5 rounded-full ${plan.popular ? "bg-pink-500/20 text-pink-500" : "bg-zinc-800 text-zinc-500"}`}>
                              <Check size={10} strokeWidth={3} />
                           </div>
                           {feature}
                        </div>
                     ))}
                  </div>

               </div>
            ))}
         </div>

    

      </div>
    </section>
  );
};

export default Pricing8;