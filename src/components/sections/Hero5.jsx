import React from "react";
import { motion } from "framer-motion";
import { Play, ChevronDown } from "lucide-react";

// Using a placeholder image for the character, ideally a transparent PNG of a gamer/character
const CHARACTER_IMG = "/man.png"; 
const BG_VIDEO_PLACEHOLDER = "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop";

const Hero5 = () => {
  return (
    <section className="relative min-h-screen bg-[#050505] text-white overflow-hidden">
      
      {/* --- BACKGROUND --- */}
      <div className="absolute inset-0 z-0">
         {/* Image Placeholder for Video Background */}
         <img src={BG_VIDEO_PLACEHOLDER} alt="Arena" className="w-full h-full object-cover opacity-40 scale-110" />
         {/* Scanline Overlay */}
         <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_50%,rgba(0,0,0,0.8)_50%)] bg-[length:100%_4px] pointer-events-none opacity-50"></div>
         {/* Vignette */}
         <div className="absolute inset-0 bg-radial-gradient-to-t from-[#050505] via-transparent to-[#050505]/50"></div>
      </div>

      {/* --- CONTENT --- */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 h-screen flex flex-col-reverse lg:flex-row items-center justify-center lg:justify-between pt-20">
         
         {/* Left: Typography */}
         <div className="flex-1 text-center lg:text-left z-20 mt-10 lg:mt-0">
            {/* Animated Status */}
            <motion.div 
               initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.5 }}
               className="inline-flex items-center gap-2 bg-[#ff003c] px-4 py-1 transform -skew-x-12 mb-6"
            >
               <span className="w-2 h-2 bg-white rounded-full animate-ping"></span>
               <span className="font-bold uppercase text-sm transform skew-x-12 tracking-wider">Season 5: Live Now</span>
            </motion.div>
            
            {/* FRACTURED HEADLINE */}
            <h1 className="text-6xl md:text-9xl font-black uppercase italic tracking-tighter leading-[0.85] mb-8 relative">
               <motion.span 
                  initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400"
               >
                  Dominate
               </motion.span>
               <motion.span 
                  initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                  className="block text-[#ff003c] relative"
               >
                  The Arena.
                  {/* Glitch underline effect */}
                  <div className="absolute bottom-2 left-0 w-full h-2 bg-[#ff003c]/50 -skew-x-12 blur-sm animate-pulse"></div>
               </motion.span>
            </h1>

            <motion.p 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
               className="text-lg md:text-xl text-slate-300 max-w-lg font-medium italic mb-10 mx-auto lg:mx-0"
            >
               The world's premier esports organization. Rise through the ranks and become a legend.
            </motion.p>

            {/* Aggressive Buttons */}
            <motion.div 
               initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 1 }}
               className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start"
            >
               <button className="group relative px-10 py-4 bg-white text-[#0a0a0a] font-black uppercase tracking-wider transform -skew-x-12 hover:bg-[#ff003c] hover:text-white transition-all duration-300">
                  <span className="flex items-center gap-2 transform skew-x-12 relative z-10">
                     Start Playing <Play size={20} fill="currentColor" />
                  </span>
                  {/* Button Border Flash */}
                  <div className="absolute inset-0 border-2 border-white opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 z-0"></div>
               </button>
               
               <button className="group px-10 py-4 bg-transparent border-2 border-white/20 text-white font-black uppercase tracking-wider transform -skew-x-12 hover:border-[#ff003c] transition-colors">
                  <span className="block transform skew-x-12">
                     Watch Trailer
                  </span>
               </button>
            </motion.div>
         </div>

         {/* Right: Character Overlay (Placeholder) */}
         <div className="flex-1 h-[50vh] lg:h-full w-full relative z-10 pointer-events-none">
            {/* Replace this image tag with a transparent PNG of a character for best effect */}
            <motion.img 
               initial={{ scale: 0.9, opacity: 0, y: 50 }}
               animate={{ scale: 1, opacity: 1, y: 0 }}
               transition={{ duration: 1, ease: "easeOut" }}
               src={CHARACTER_IMG} 
               alt="Character" 
               className="w-full h-full object-cover lg:object-contain object-bottom mix-blend-overlay lg:mix-blend-normal opacity-80 lg:opacity-100 grayscale lg:grayscale-0"
               style={{ maskImage: 'linear-gradient(to bottom, black 60%, transparent 100%)' }}
            />
            {/* Energy Glow behind character */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#ff003c]/30 blur-[150px] rounded-full -z-10 animate-pulse-slow"></div>
         </div>

      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 animate-bounce">
         <span className="text-xs font-bold uppercase tracking-widest text-[#ff003c]">Scroll to Start</span>
         <ChevronDown size={24} className="text-[#ff003c]" />
      </div>

      <style jsx>{`
         @keyframes pulse-slow {
             0%, 100% { opacity: 0.3; scale: 1; }
             50% { opacity: 0.6; scale: 1.1; }
         }
         .animate-pulse-slow {
             animation: pulse-slow 4s ease-in-out infinite;
         }
      `}</style>
    </section>
  );
};

export default Hero5;