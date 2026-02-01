import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

const Hero4 = () => {
  const containerRef = useRef(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[120vh] bg-white overflow-hidden">
      
      {/* --- PARALLAX IMAGE --- */}
      <div className="absolute inset-0 z-0 h-full w-full overflow-hidden">
        <motion.div 
            style={{ scale, opacity }}
            className="w-full h-full"
        >
            <img 
                src="https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2574&auto=format&fit=crop" 
                alt="Architecture" 
                className="w-full h-full object-cover brightness-[0.85] grayscale-[0.2]"
            />
        </motion.div>
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none"></div>
      </div>

      {/* --- FOREGROUND CONTENT --- */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-16 text-white ">
         
         {/* Top Info */}
         <div className="flex justify-between items-start pt-20">
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1, duration: 1 }}
               className="max-w-xs text-sm md:text-base font-light leading-relaxed"
            >
               We are a multidisciplinary design studio focused on the intersection of art, architecture, and technology.
            </motion.div>
            <motion.div
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 1.2, duration: 1 }}
               className="hidden md:block text-right"
            >
               <div className="text-6xl font-thin">2025</div>
               <div className="text-xs uppercase tracking-[0.2em] mt-1">Collection Vol. 4</div>
            </motion.div>
         </div>

         {/* CENTER TITLE (The "Magazine" Look) */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none">
            <motion.h1 
               style={{ y }}
               initial={{ y: 100, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
               className="text-[15vw] leading-[0.8] font-bold tracking-tighter"
            >
               ATELIER
            </motion.h1>
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: "200px" }}
                transition={{ delay: 0.5, duration: 1.5, ease: "easeInOut" }}
                className="h-[1px] bg-white mx-auto mt-8"
            />
            <motion.p
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 1.5 }}
               className="text-xs md:text-sm uppercase tracking-[0.5em] mt-4 font-light"
            >
               Defining Space & Time
            </motion.p>
         </div>

         {/* Bottom Controls */}
         <div className="flex justify-between items-end">
            <div className="hidden md:flex gap-8 text-xs uppercase tracking-widest">
               <span>(01) Architecture</span>
               <span>(02) Interiors</span>
               <span>(03) Objects</span>
            </div>
            
            <motion.div 
               animate={{ y: [0, 10, 0] }}
               transition={{ repeat: Infinity, duration: 2 }}
               className="flex flex-col items-center gap-2"
            >
               <span className="text-[10px] uppercase tracking-widest">Scroll</span>
               <ArrowDown size={16} />
            </motion.div>
         </div>

      </div>
    </section>
  );
};

export default Hero4;