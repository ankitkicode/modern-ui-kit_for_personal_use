import React, { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Activity } from "lucide-react";

// --- HELPER: Animated Counter ---
const Counter = ({ value, suffix = "" }) => {
  const ref = useRef(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 30, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  // Format number to remove decimals during animation if needed
  const displayValue = React.useSyncExternalStore(
      (notify) => springValue.on("change", notify), 
      () => Math.round(springValue.get()).toLocaleString()
  );

  return (
    <span ref={ref} className="tabular-nums tracking-tighter">
      {displayValue}{suffix}
    </span>
  );
};

// --- MAIN COMPONENT ---
const StatsTicker = () => {
  const stats = [
    { label: "Total Volume", val: 50, suffix: "B+", delay: 0 },
    { label: "Active Investors", val: 2, suffix: "M+", delay: 0.1 },
    { label: "Global Reach", val: 140, suffix: "", delay: 0.2 },
    { label: "System Uptime", val: 99, suffix: ".9%", delay: 0.3 },
  ];

  return (
    <div className="relative border-y border-white/5 bg-[#050505] overflow-hidden">
       
       {/* Background Glow */}
       <div className="absolute top-0 left-1/4 w-1/2 h-full bg-emerald-500/5 blur-[60px] pointer-events-none"></div>

       <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-0">
             
             {stats.map((stat, i) => (
                <div key={i} className="relative flex flex-col items-center justify-center group">
                   
                   {/* Divider Line (Desktop only) */}
                   {i !== 0 && (
                      <div className="hidden lg:block absolute left-0 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-white/10 to-transparent"></div>
                   )}

                   <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ delay: stat.delay, duration: 0.5 }}
                      className="text-center relative z-10"
                   >
                      <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 mb-3 drop-shadow-sm">
                         <Counter value={stat.val} suffix={stat.suffix} />
                      </div>
                      
                      <div className="flex items-center gap-2 justify-center">
                         <span className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-500 font-bold">
                            {stat.label}
                         </span>
                      </div>
                   </motion.div>
                </div>
             ))}

          </div>

          {/* Bottom "Live" Status */}
          <motion.div 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             transition={{ delay: 0.5 }}
             className="mt-12 flex justify-center"
          >
             <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-900 border border-white/5">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span className="text-[10px] text-zinc-500 font-mono uppercase">
                   Live System Metrics
                </span>
                <Activity size={10} className="text-zinc-600" />
             </div>
          </motion.div>

       </div>
    </div>
  );
};

export default StatsTicker;