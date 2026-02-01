import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { Check, Sparkles, Zap, Building2, ChevronRight } from "lucide-react";

// --- COMPONENT: Animated Number Ticker (Slot Machine Style) ---
// Prices scroll smoothly when updated
const NumberTicker = ({ value }) => {
  return (
    <div className="flex overflow-hidden h-8 md:h-10 text-4xl md:text-5xl font-bold tracking-tighter text-white">
      <AnimatePresence mode="popLayout">
        <motion.span
          key={value}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

// --- COMPONENT: Spotlight Wrapper ---
// Mouse tracking glow effect for cards
const SpotlightCard = ({ children, className = "", spotlightColor = "rgba(168, 85, 247, 0.15)" }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative border border-white/10 bg-[#0f0728]/40 overflow-hidden rounded-3xl ${className}`}
      onMouseMove={handleMouseMove}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              ${spotlightColor},
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );
};

// --- VISUALS: Mini Abstract Art inside cards ---
const VisualHobby = () => (
    <div className="w-full h-24 mb-6 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.3),transparent)]"></div>
        <Zap className="text-slate-500 relative z-10" size={32} strokeWidth={1} />
        {/* Floating particles */}
        {[...Array(3)].map((_, i) => (
            <motion.div 
                key={i}
                animate={{ y: [-10, 10, -10], opacity: [0.2, 0.5, 0.2] }}
                transition={{ duration: 3, delay: i, repeat: Infinity }}
                className="absolute w-1 h-1 bg-white rounded-full"
                style={{ left: `${20 + i*30}%`, top: '50%' }}
            />
        ))}
    </div>
);

const VisualPro = () => (
    <div className="w-full h-24 mb-6 rounded-xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-white/10 relative overflow-hidden flex items-center justify-center group-hover:border-white/20 transition-colors">
        {/* Animated Mesh */}
        <div className="absolute inset-0 opacity-30">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <motion.path 
                    d="M0 50 Q 25 30, 50 50 T 100 50 V 100 H 0 Z" 
                    fill="url(#gradient)" 
                    animate={{ d: [
                        "M0 50 Q 25 30, 50 50 T 100 50 V 100 H 0 Z",
                        "M0 50 Q 25 70, 50 50 T 100 50 V 100 H 0 Z",
                        "M0 50 Q 25 30, 50 50 T 100 50 V 100 H 0 Z"
                    ]}}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
                <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#a855f7" />
                        <stop offset="100%" stopColor="#06b6d4" />
                    </linearGradient>
                </defs>
            </svg>
        </div>
        <Sparkles className="text-white relative z-10 drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]" size={32} strokeWidth={1} />
    </div>
);

const VisualEnterprise = () => (
    <div className="w-full h-24 mb-6 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden flex items-center justify-center">
         <div className="grid grid-cols-4 gap-1 opacity-20 rotate-12 scale-150">
            {[...Array(20)].map((_, i) => (
                <div key={i} className="w-4 h-8 border border-white/50 rounded-sm"></div>
            ))}
         </div>
         <Building2 className="text-slate-500 relative z-10" size={32} strokeWidth={1} />
    </div>
);


const Pricing2 = () => {
  const [billing, setBilling] = useState("monthly"); // 'monthly' | 'yearly'

  return (
    <section className="relative py-32 bg-[#030014] overflow-hidden">
      
      {/* Background Noise & Light */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 pointer-events-none mix-blend-overlay"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-purple-900/10 blur-[150px] rounded-full pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header & Toggle */}
        <div className="flex flex-col items-center text-center mb-24">
          <motion.h2 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="text-4xl md:text-7xl font-bold text-white mb-8 tracking-tight"
          >
            Ready to <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Scale Up?</span>
          </motion.h2>

          {/* Premium Toggle Switch */}
          <div className="flex items-center gap-4 bg-[#0f0728] p-1.5 rounded-full border border-white/10 shadow-inner relative">
             <button 
                onClick={() => setBilling("monthly")}
                className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${billing === "monthly" ? "text-white" : "text-slate-400 hover:text-white"}`}
             >
                Monthly
             </button>
             <button 
                onClick={() => setBilling("yearly")}
                className={`relative z-10 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${billing === "yearly" ? "text-white" : "text-slate-400 hover:text-white"}`}
             >
                Yearly
             </button>
             
             {/* The Sliding Pill */}
             <motion.div 
                className="absolute top-1.5 bottom-1.5 bg-white/10 border border-white/5 rounded-full shadow-[0_0_15px_rgba(255,255,255,0.1)]"
                layoutId="toggle-pill"
                initial={false}
                animate={{
                    left: billing === "monthly" ? "6px" : "106px", // Manual calc based on width
                    width: billing === "monthly" ? "98px" : "90px"
                }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
             />

             {/* Discount Badge */}
             <motion.div 
                animate={{ scale: billing === "yearly" ? 1.1 : 1 }}
                className="absolute -right-20 top-1/2 -translate-y-1/2 text-[10px] font-bold text-black bg-cyan-400 px-2 py-0.5 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"
             >
                SAVE 20%
             </motion.div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
           
           {/* 1. HOBBY */}
           <SpotlightCard className="p-8 h-fit">
              <VisualHobby />
              <h3 className="text-lg font-medium text-slate-300 mb-2">Hobby</h3>
              <div className="flex items-end gap-1 mb-6">
                 <span className="text-4xl text-slate-500">$</span>
                 <NumberTicker value={billing === "yearly" ? "0" : "0"} />
                 <span className="text-slate-500 text-sm mb-1">/mo</span>
              </div>
              <p className="text-slate-400 text-sm mb-8">Perfect for testing ideas and side projects.</p>
              <button className="w-full py-3 rounded-xl border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors mb-8">
                 Start for Free
              </button>
              <ul className="space-y-3 text-sm text-slate-400">
                 {["1 Workspace", "Community Support", "1k Executions/mo"].map((f, i) => (
                    <li key={i} className="flex gap-3 items-center"><Check size={14} className="text-slate-600" /> {f}</li>
                 ))}
              </ul>
           </SpotlightCard>

           {/* 2. PRO (Highlighted) */}
           <div className="relative group">
              {/* Animated Liquid Background Effect */}
              <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-500 via-cyan-500 to-purple-500 rounded-[26px] opacity-70 blur-sm group-hover:opacity-100 transition-opacity duration-500 animate-gradient-xy"></div>
              
              <SpotlightCard className="p-8 bg-[#0a0a0a] relative z-10 h-full" spotlightColor="rgba(6,182,212,0.15)">
                 {/* Badge */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-lg">
                    Most Popular
                 </div>

                 <VisualPro />
                 <h3 className="text-lg font-bold text-white mb-2">Pro</h3>
                 <div className="flex items-end gap-1 mb-6">
                    <span className="text-4xl text-slate-400">$</span>
                    {/* Animated Price Change */}
                    <NumberTicker value={billing === "yearly" ? "39" : "49"} />
                    <span className="text-slate-500 text-sm mb-1">/mo</span>
                 </div>
                 <p className="text-slate-300 text-sm mb-8">For developers shipping production apps.</p>
                 
                 <button className="w-full py-3 rounded-xl bg-white text-black font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-[0_0_20px_-5px_rgba(255,255,255,0.4)] mb-8 flex items-center justify-center gap-2">
                    Get Started <ChevronRight size={16} />
                 </button>

                 <ul className="space-y-3 text-sm text-slate-300">
                    {["Unlimited Executions", "Priority Support", "5 Workspaces", "Advanced Analytics"].map((f, i) => (
                        <li key={i} className="flex gap-3 items-center"><Check size={14} className="text-cyan-400" /> {f}</li>
                    ))}
                 </ul>
              </SpotlightCard>
           </div>

           {/* 3. ENTERPRISE */}
           <SpotlightCard className="p-8 h-fit">
              <VisualEnterprise />
              <h3 className="text-lg font-medium text-slate-300 mb-2">Enterprise</h3>
              <div className="flex items-end gap-1 mb-6">
                 <span className="text-2xl font-bold text-white">Custom</span>
              </div>
              <p className="text-slate-400 text-sm mb-8">For large teams with specific security needs.</p>
              <button className="w-full py-3 rounded-xl border border-white/10 bg-white/5 text-white font-medium hover:bg-white/10 transition-colors mb-8">
                 Contact Sales
              </button>
              <ul className="space-y-3 text-sm text-slate-400">
                 {["SSO & Audit Logs", "Dedicated Support", "Custom SLAs", "Unlimited Seats"].map((f, i) => (
                    <li key={i} className="flex gap-3 items-center"><Check size={14} className="text-slate-600" /> {f}</li>
                 ))}
              </ul>
           </SpotlightCard>

        </div>

      </div>

      <style jsx>{`
         @keyframes gradient-xy {
            0%, 100% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
         }
         .animate-gradient-xy {
            background-size: 200% 200%;
            animation: gradient-xy 3s ease infinite;
         }
      `}</style>
    </section>
  );
};

export default Pricing2;