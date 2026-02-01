import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

// --- ANIMATION VARIANTS ---
// This handles the "Text Slide Up" effect
const maskAnimation = {
  initial: { y: "100%" },
  animate: { 
    y: "0%", 
    transition: { 
        duration: 1.2, 
        ease: [0.76, 0, 0.24, 1], // Custom Bezier for "Luxury" feel
        staggerChildren: 0.1
    } 
  }
};

const fadeUp = {
  initial: { opacity: 0, y: 20 },
  animate: { 
    opacity: 1, 
    y: 0, 
    transition: { delay: 1.2, duration: 0.8 } 
  }
};

const Hero6 = () => {
  return (
    <section className="relative h-screen bg-[#0A0A0A] text-[#E0E0E0] flex flex-col justify-center px-6 md:px-20 overflow-hidden">
      
      {/* 1. CINEMATIC GRAIN OVERLAY */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-[0.07]">
        <svg className='w-full h-full'>
            <filter id='noiseFilter'>
                <feTurbulence type='fractalNoise' baseFrequency='0.6' stitchTiles='stitch'/>
            </filter>
            <rect width='100%' height='100%' filter='url(#noiseFilter)'/>
        </svg>
      </div>

      {/* 2. STATUS BADGE (Top Right) */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute top-24 right-6 md:right-20 flex items-center gap-3 px-4 py-2 bg-white/5 rounded-full border border-white/10 z-20 backdrop-blur-sm"
      >
         <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
         </span>
         <span className="text-xs font-mono uppercase tracking-widest text-neutral-300">Open for Work</span>
      </motion.div>

      {/* 3. MAIN CONTENT */}
      <div className="max-w-[1600px] w-full mx-auto relative z-10">
         
         {/* INTRO MINI TEXT */}
         <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.5, duration: 1 }}
            className="flex items-center gap-4 mb-8"
         >
            <div className="w-12 h-[1px] bg-white/30"></div>
            <span className="text-sm font-mono uppercase tracking-widest text-neutral-400">
               Based in India, working globally
            </span>
         </motion.div>

         {/* MASSIVE MASKED TYPOGRAPHY */}
         <div className="flex flex-col font-bold text-5xl md:text-8xl lg:text-9xl leading-[0.95] tracking-tighter mix-blend-difference text-white mb-12">
            <div className="overflow-hidden">
               <motion.span variants={maskAnimation} initial="initial" animate="animate" className="block">
                  Building
               </motion.span>
            </div>
            <div className="overflow-hidden">
               <motion.span 
                  variants={maskAnimation} 
                  initial="initial" 
                  animate="animate" 
                  transition={{ delay: 0.1 }}
                  className="block text-neutral-500"
               >
                  Scalable Web &
               </motion.span>
            </div>
            <div className="overflow-hidden">
               <motion.span 
                  variants={maskAnimation} 
                  initial="initial" 
                  animate="animate" 
                  transition={{ delay: 0.2 }}
                  className="block"
               >
                  AI Experiences.
               </motion.span>
            </div>
         </div>

         {/* SUBTEXT & CTA */}
         <motion.div 
            variants={fadeUp}
            initial="initial"
            animate="animate"
            className="flex flex-col md:flex-row justify-between items-end gap-10 border-t border-white/10 pt-10"
         >
            <p className="max-w-md text-lg text-neutral-400 leading-relaxed">
               I help brands stand out in the digital era. With a focus on <span className="text-white">performance</span>, <span className="text-white">clean code</span>, and <span className="text-white">micro-interactions</span>.
            </p>

            <div className="flex gap-6">
               <button className="group flex items-center gap-2 text-white border-b border-white pb-1 hover:text-neutral-300 hover:border-neutral-300 transition-all">
                  See my work <ArrowDown size={18} className="group-hover:translate-y-1 transition-transform" />
               </button>
               <button className="group flex items-center gap-2 text-white border-b border-white pb-1 hover:text-neutral-300 hover:border-neutral-300 transition-all">
                  Contact Me <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
               </button>
            </div>
         </motion.div>

      </div>

      {/* BACKGROUND GRADIENT BLOB */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[150px] pointer-events-none"></div>

    </section>
  );
};

export default Hero6;