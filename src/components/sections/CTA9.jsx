import React from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const CTA9 = () => {
  return (
    <section className="relative bg-[#FF5757] border-b-4 border-black overflow-hidden py-32">
      
      {/* Background Marquee Text */}
      <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 opacity-10 pointer-events-none">
         <motion.div 
            animate={{ x: "-50%" }}
            transition={{ duration: 10, ease: "linear", repeat: Infinity }}
            className="whitespace-nowrap font-black text-[20vw] leading-none text-black"
         >
            JUST DO IT • START NOW • JUST DO IT • START NOW •
         </motion.div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
         <div className="inline-block bg-black text-white px-6 py-2 font-mono font-bold uppercase tracking-widest mb-8 rotate-[-3deg]">
            Limited Time Offer
         </div>
         
         <h2 className="text-6xl md:text-8xl font-black uppercase leading-none mb-10 text-white text-stroke-black drop-shadow-[8px_8px_0px_#000]">
            Stop Waiting. <br/> Start Building.
         </h2>
         
         <button className="bg-[#FFDE59] text-black border-4 border-black px-12 py-6 text-2xl font-black uppercase tracking-wider shadow-[12px_12px_0px_0px_#000] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[16px_16px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all flex items-center gap-4 mx-auto animate-bounce-slow">
            <Zap size={32} fill="black" /> Get Unlimited Access
         </button>
         
         <p className="mt-8 font-bold text-black uppercase tracking-widest">
            Join 10,000+ Creators Today
         </p>
      </div>

      <style jsx>{`
         .text-stroke-black {
            -webkit-text-stroke: 4px black;
         }
         @keyframes bounce-slow {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-10px); }
         }
         .animate-bounce-slow {
            animation: bounce-slow 2s infinite;
         }
      `}</style>
    </section>
  );
};

export default CTA9;