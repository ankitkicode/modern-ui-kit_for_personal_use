import React from "react";
import { motion } from "framer-motion";

const Hero7 = () => {
  return (
    <section className="relative h-screen w-full bg-black overflow-hidden">
      
      {/* Background Video (Placeholder) */}
      <div className="absolute inset-0 opacity-70">
         <img 
            src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop" 
            alt="Fashion Background" 
            className="w-full h-full object-cover"
         />
         {/* In a real project, use <video> tag here */}
      </div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-white text-center px-4">
         
         <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mb-6"
         >
            <span className="text-xs md:text-sm font-mono uppercase tracking-[0.3em]">Spring / Summer 2025</span>
         </motion.div>

         <div className="overflow-hidden">
            <motion.h1 
               initial={{ y: "100%" }}
               animate={{ y: "0%" }}
               transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
               className="font-serif text-6xl md:text-9xl italic tracking-tight"
            >
               Elegance
            </motion.h1>
         </div>
         
         <div className="overflow-hidden">
            <motion.h1 
               initial={{ y: "100%" }}
               animate={{ y: "0%" }}
               transition={{ duration: 1.2, delay: 0.1, ease: [0.76, 0, 0.24, 1] }}
               className="font-serif text-6xl md:text-9xl tracking-tight"
            >
               Redefined
            </motion.h1>
         </div>

         <motion.button 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 1 }}
            className="mt-12 px-8 py-3 border border-white/30 hover:bg-white hover:text-black transition-all duration-300 uppercase text-xs tracking-widest"
         >
            Explore Collection
         </motion.button>

      </div>

      {/* Bottom Ticker */}
      <div className="absolute bottom-0 w-full border-t border-white/10 py-4 hidden md:block">
         <div className="max-w-[1800px] mx-auto px-12 flex justify-between text-[10px] uppercase tracking-widest text-white/60">
            <span>Worldwide Shipping</span>
            <span>Sustainable Materials</span>
            <span>Designed in Paris</span>
         </div>
      </div>

    </section>
  );
};

export default Hero7;