import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.5,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 100, opacity: 0, rotate: 5 },
    visible: {
      y: 0,
      opacity: 1,
      rotate: 0,
      transition: { type: "spring", stiffness: 50 },
    },
  };

  return (
    // Independent Background Color: #0a0a0a (Deep Black/Zinc)
    <section className="relative w-full h-screen flex flex-col items-center justify-center bg-[#0a0a0a] overflow-hidden text-white px-4">
      
      {/* Background Gradients (Independent Colors) */}
      <div className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-purple-900/30 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[40vw] h-[40vw] bg-[#d946ef]/20 rounded-full blur-[100px] pointer-events-none" />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center"
      >
        <motion.div className="overflow-hidden">
          {/* Default Font used. Add 'font-serif' or import a font if needed */}
          <motion.h1 
            variants={itemVariants} 
            className="text-[12vw] md:text-[11vw] font-bold leading-[0.85] tracking-tighter text-white"
          >
            DIGITAL
          </motion.h1>
        </motion.div>

        <motion.div className="overflow-hidden">
          {/* Stroke Text handled via style tag below */}
          <motion.h1 
            variants={itemVariants} 
            className="stroke-text text-[12vw] md:text-[11vw] font-bold leading-[0.85] tracking-tighter text-transparent"
          >
            EXPERIENCE
          </motion.h1>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="mt-8 max-w-lg mx-auto text-neutral-400 text-lg font-light tracking-wide"
        >
          We build immersive web interfaces that redefine the standard. 
          Fast, responsive, and animated to perfection.
        </motion.p>

        <motion.div variants={itemVariants} className="mt-10 flex flex-col md:flex-row gap-6 justify-center items-center">
          {/* CTA Button with Independent Pink Color */}
          <button className="px-8 py-4 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
            Start Project <span className="w-2 h-2 bg-[#d946ef] rounded-full animate-pulse"></span>
          </button>
          
          <button className="px-8 py-4 border border-white/20 rounded-full hover:bg-white/10 transition-colors text-white">
            View Showreel
          </button>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2, duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-sm tracking-[0.3em] uppercase"
      >
        Scroll Down
      </motion.div>

      {/* Independent CSS for this component only */}
      <style>{`
        .stroke-text {
          -webkit-text-stroke: 1px rgba(255, 255, 255, 0.8);
        }
        @media (min-width: 768px) {
           .stroke-text {
              -webkit-text-stroke: 2px rgba(255, 255, 255, 0.8);
           }
        }
      `}</style>
    </section>
  );
};

export default Hero;