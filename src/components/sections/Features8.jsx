import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from "framer-motion";
import { BarChart3, Users, Globe, ShieldCheck, Zap, Activity } from "lucide-react";

// --- HOOK: 3D CARD TILT & SPOTLIGHT ---
function useCardEffect() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    // Spotlight position
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return { mouseX, mouseY, handleMouseMove };
}

// --- VISUALS: High-Fidelity Animated Graphics ---

const VisualAnalytics = () => (
  <div className="absolute inset-0 flex items-center justify-center">
    <div className="relative w-full h-32 px-8 flex items-end gap-2 overflow-hidden opacity-60">
       {[40, 70, 30, 80, 50, 90, 60, 100].map((h, i) => (
          <motion.div 
             key={i}
             initial={{ height: 0 }}
             whileInView={{ height: `${h}%` }}
             transition={{ duration: 1, delay: i * 0.1, ease: "backOut" }}
             className="flex-1 bg-gradient-to-t from-pink-500/20 to-pink-500 rounded-t-sm"
          />
       ))}
       {/* Overlay Line */}
       <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
          <motion.path 
             d="M 32 128 L 32 80 L 70 50 L 110 90 L 150 40 L 190 70 L 230 30 L 270 60 L 310 20"
             fill="none" 
             stroke="#ec4899" 
             strokeWidth="2"
             initial={{ pathLength: 0 }}
             whileInView={{ pathLength: 1 }}
             transition={{ duration: 1.5, ease: "easeInOut" }}
          />
       </svg>
    </div>
  </div>
);

const VisualCollaboration = () => (
   <div className="absolute inset-0">
      {/* Floating Cursors */}
      <motion.div 
         animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
         className="absolute top-1/4 left-1/4"
      >
         <div className="relative">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z" fill="#ec4899" stroke="white"/>
            </svg>
            <div className="absolute left-4 top-4 bg-pink-500 px-2 py-0.5 rounded text-[10px] font-bold text-white whitespace-nowrap">
               Sarah is typing...
            </div>
         </div>
      </motion.div>

      <motion.div 
         animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
         transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
         className="absolute bottom-1/3 right-1/4"
      >
         <div className="relative">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
               <path d="M5.65376 12.3673H5.46026L5.31717 12.4976L0.500002 16.8829L0.500002 1.19841L11.7841 12.3673H5.65376Z" fill="#3b82f6" stroke="white"/>
            </svg>
            <div className="absolute left-4 top-4 bg-blue-500 px-2 py-0.5 rounded text-[10px] font-bold text-white whitespace-nowrap">
               Mike selected
            </div>
         </div>
      </motion.div>
   </div>
);

const VisualGlobe = () => (
   <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-40 h-40 border border-white/10 rounded-full flex items-center justify-center relative">
         <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-full border-t border-r border-pink-500 opacity-50 blur-sm"
         />
         <div className="relative grid grid-cols-4 gap-1 opacity-20">
            {[...Array(16)].map((_, i) => <div key={i} className="w-1 h-1 bg-white rounded-full" />)}
         </div>
         <Activity size={32} className="text-white absolute z-10" />
         <motion.div 
            className="absolute w-full h-1 bg-pink-500/20 top-1/2 left-0"
            animate={{ rotate: [0, 180] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
         />
      </div>
   </div>
);

const VisualSecurity = () => (
  <div className="absolute inset-0 flex items-center justify-center">
     <div className="relative w-32 h-40 border border-zinc-800 bg-zinc-900/50 rounded-xl flex items-center justify-center overflow-hidden">
        <ShieldCheck size={48} className="text-zinc-600 relative z-10" />
        
        {/* Scanning Laser */}
        <motion.div 
           animate={{ top: ["-10%", "110%"] }}
           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
           className="absolute left-0 right-0 h-1 bg-pink-500 shadow-[0_0_20px_#ec4899] z-20"
        />
        
        {/* Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(transparent_2px,#000_2px),linear-gradient(90deg,transparent_2px,#000_2px)] bg-[size:10px_10px] opacity-20"></div>
     </div>
  </div>
);


// --- MAIN CARD COMPONENT ---
const FeatureCard = ({ title, desc, col, children }) => {
  const { mouseX, mouseY, handleMouseMove } = useCardEffect();

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative ${col} bg-black border border-white/10 rounded-[32px] overflow-hidden`}
    >
      {/* 1. HOVER GRID REVEAL */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(255, 255, 255, 0.06),
              transparent 80%
            )
          `,
        }}
      />

      {/* 2. INNER GLOW BORDER */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-[32px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 border border-pink-500/30"
        style={{
          maskImage: useMotionTemplate`
            radial-gradient(
              300px circle at ${mouseX}px ${mouseY}px,
              black,
              transparent
            )
          `,
        }}
      />
      
      {/* Content Layout */}
      <div className="relative h-full flex flex-col min-h-[360px]">
         
         {/* Visual Area */}
         <div className="flex-1 relative overflow-hidden">
            {children}
            {/* Fade to bottom */}
            <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
         </div>

         {/* Text Area */}
         <div className="p-10 relative z-10">
            <h3 className="text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-pink-400 transition-colors">
               {title}
            </h3>
            <p className="text-zinc-400 leading-relaxed text-base font-light">
               {desc}
            </p>
         </div>

      </div>
    </div>
  );
};

const Features8 = () => {
  return (
    <section className="bg-black py-40 px-6 relative overflow-hidden">
      
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-pink-900/20 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1200px] mx-auto relative z-10">
         
         {/* Header */}
         <div className="mb-24 md:text-center max-w-3xl mx-auto">
          
            <motion.h2 
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.1 }}
               className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-[0.9]"
            >
               Intelligence <br/> <span className="text-zinc-600">at the edge.</span>
            </motion.h2>
            <motion.p 
               initial={{ opacity: 0 }}
               whileInView={{ opacity: 1 }}
               transition={{ delay: 0.2 }}
               className="text-xl text-zinc-400 font-light"
            >
               Advanced telemetry and control infrastructure designed for the next generation of hyperscale applications.
            </motion.p>
         </div>

         {/* The Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* 1. Analytics (Wide) */}
            <FeatureCard 
               col="md:col-span-2"
               title="Predictive Analytics" 
               desc="Our neural engine processes millions of data points to forecast traffic spikes before they happen."
            >
               <VisualAnalytics />
            </FeatureCard>

            {/* 2. Collaboration (Tall) */}
            <FeatureCard 
               col="md:col-span-1"
               title="Hive Mind" 
               desc="Real-time state synchronization across all connected clients with zero latency."
            >
               <VisualCollaboration />
            </FeatureCard>

            {/* 3. Global Edge (Square) */}
            <FeatureCard 
               col="md:col-span-1"
               title="Global Mesh" 
               desc="Intelligent routing through our private fiber backbone spanning 35 regions."
            >
               <VisualGlobe />
            </FeatureCard>

            {/* 4. Security (Wide) */}
            <FeatureCard 
               col="md:col-span-2"
               title="Sentinel Security" 
               desc="Automated threat detection and mitigation. We block attacks at the edge before they reach your origin."
            >
               <VisualSecurity />
            </FeatureCard>

         </div>

      </div>
    </section>
  );
};

export default Features8;