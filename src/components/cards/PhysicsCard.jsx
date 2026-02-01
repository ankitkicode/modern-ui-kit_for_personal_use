import React, { useRef } from "react";
import { motion, useTransform, useMotionValue, useMotionTemplate } from "framer-motion";
import { Zap } from "lucide-react";

const PhysicsCard = () => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-100, 100], [30, -30]);
  const rotateY = useTransform(x, [-100, 100], [-30, 30]);

  function handleMouseMove(event) {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 200);
    y.set(yPct * 200);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-[380px] h-[240px] rounded-[2rem] bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] cursor-pointer"
    >
      {/* Dynamic Glare */}
      <motion.div 
        style={{ 
          background: useMotionTemplate`radial-gradient(400px circle at ${x}px ${y}px, rgba(255,255,255,0.15), transparent 80%)`,
        }}
        className="absolute inset-0 rounded-[2rem] z-20 pointer-events-none"
      />

      <div style={{ transform: "translateZ(50px)" }} className="absolute inset-0 p-8 flex flex-col justify-between z-10">
         <div className="flex justify-between items-start">
            <Zap className="text-emerald-400 fill-emerald-400" size={32} />
            <span className="text-white/30 font-mono text-xs tracking-[0.2em]">WORLD_ELITE</span>
         </div>
         
         <div>
            <div className="flex gap-4 mb-6">
                <div className="w-12 h-8 bg-gradient-to-r from-yellow-200/20 to-yellow-500/20 rounded border border-yellow-500/30"></div>
            </div>
            <div className="font-mono text-2xl text-white tracking-widest shadow-black drop-shadow-md">
               4920  ••••  ••••  1829
            </div>
         </div>

         <div className="flex justify-between text-xs text-white/50 font-mono uppercase">
            <span>Ankit Jatav</span>
            <span>EXP 09/29</span>
         </div>
      </div>

      {/* Card Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 rounded-[2rem] z-0 mix-blend-overlay"></div>
    </motion.div>
  );
};

export default PhysicsCard;