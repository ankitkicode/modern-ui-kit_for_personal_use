import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, MapPin, Maximize2 } from "lucide-react";

const Hero10 = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Parallax Effects
  const yText = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1.1, 1.2]);

  return (
    <section ref={containerRef} className="relative h-screen overflow-hidden bg-[#1a1a1a]">
      
      {/* 1. ARCHITECTURAL SHUTTER REVEAL (Intro) */}
      <div className="absolute inset-0 z-40 grid grid-cols-4 pointer-events-none">
         {[0, 1, 2, 3].map((i) => (
            <motion.div
               key={i}
               initial={{ height: "100%" }}
               animate={{ height: "0%" }}
               transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1], delay: i * 0.1 }}
               className="bg-[#1a1a1a] w-full border-r border-white/5 relative"
            >
               {/* Decorative Line on shutter */}
               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-white/20"></div>
            </motion.div>
         ))}
      </div>

      {/* 2. BACKGROUND IMAGE (Parallax + Zoom) */}
      <motion.div 
         style={{ y: yImage, scale: scaleImage }}
         className="absolute inset-0 z-0"
      >
         <img 
            src="https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2574&auto=format&fit=crop" 
            alt="Brutalist Architecture" 
            className="w-full h-full object-cover brightness-[0.7]"
         />
         {/* Grain Overlay */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
      </motion.div>

      {/* 3. CONTENT UI */}
      <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12 text-[#F5F5F0]">
         
         {/* Top Data Bar */}
         <div className="flex justify-between items-start pt-20 mix-blend-difference">
            <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2 }}
               className="flex flex-col gap-1 text-xs font-mono uppercase tracking-widest"
            >
               <span className="flex items-center gap-2"><MapPin size={12}/> 35.0116° N, 135.7681° E</span>
               <span className="opacity-50">Kyoto Prefecture</span>
            </motion.div>

            <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.4 }}
               className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest"
            >
               <div className="text-right">
                  <span className="block opacity-50">Project ID</span>
                  <span>#KY-2025-04</span>
               </div>
               <div className="text-right">
                  <span className="block opacity-50">Status</span>
                  <span>Completed</span>
               </div>
            </motion.div>
         </div>

         {/* Center Typography */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full px-6">
            <h1 className="flex flex-col items-center justify-center font-serif text-[12vw] leading-[0.85] tracking-tighter uppercase text-white mix-blend-difference">
               {/* Static Top Line */}
               <motion.span 
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 0.8 }}
                  className="block relative z-10"
               >
                  Structural
               </motion.span>
               
               {/* Parallax Bottom Line (Italic) */}
               <motion.span 
                  style={{ y: yText }}
                  initial={{ y: 100, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 1, delay: 1 }}
                  className="block italic font-light text-white/80"
               >
                  Silence
               </motion.span>
            </h1>
         </div>

         {/* Bottom Controls */}
         <div className="flex justify-between items-end mix-blend-difference">
            <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}
               className="hidden md:block max-w-xs"
            >
               <div className="h-[1px] w-12 bg-white mb-4"></div>
               <p className="text-sm leading-relaxed font-light opacity-90">
                  Exploring the void between spaces. A study in light, shadow, and concrete geometry.
               </p>
            </motion.div>

            <div className="flex items-center gap-6">
               <button className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-black transition-all duration-300 group">
                  <Maximize2 size={18} />
               </button>
               <div className="flex items-center gap-4 animate-bounce-slow">
                  <span className="text-[10px] uppercase tracking-widest hidden md:block">Scroll to Explore</span>
                  <ArrowDown size={16} />
               </div>
            </div>
         </div>

      </div>

      <style jsx>{`
         @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(10px); }
         }
         .animate-bounce-slow {
            animation: bounce-slow 2s infinite;
         }
      `}</style>
    </section>
  );
};

export default Hero10;