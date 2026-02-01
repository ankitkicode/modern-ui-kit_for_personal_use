import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const Hero8 = () => {
  return (
    <section className="relative min-h-screen pt-32 pb-20 overflow-hidden bg-[#050505] text-white flex flex-col items-center">
      
      {/* --- BACKGROUND EFFECTS --- */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-pink-600/20 blur-[120px] rounded-full pointer-events-none mix-blend-screen animate-pulse-slow"></div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none mix-blend-screen mt-20"></div>
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)] pointer-events-none"></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
         
         {/* Badge */}
         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-pink-500/30 bg-pink-500/10 text-pink-300 text-xs font-medium mb-8"
         >
            <span className="w-1.5 h-1.5 rounded-full bg-pink-500 animate-ping"></span>
            v2.0 is now live
         </motion.div>

         {/* Headline */}
         <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-8xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60"
         >
            Automate your <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-violet-500">creative workflow.</span>
         </motion.h1>

         <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed"
         >
            Stop wasting time on manual tasks. Pulse creates a unified workspace for your team to build, ship, and scale faster than ever.
         </motion.p>

         {/* CTAs */}
         <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
         >
            <button className="px-8 py-4 bg-white text-black rounded-full font-bold hover:bg-zinc-200 transition-colors flex items-center gap-2">
               Start for free <ArrowRight size={18} />
            </button>
            <button className="px-8 py-4 bg-zinc-900 border border-zinc-800 text-white rounded-full font-bold hover:bg-zinc-800 transition-colors">
               View Documentation
            </button>
         </motion.div>

         <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-8 flex items-center justify-center gap-6 text-xs text-zinc-500"
         >
            <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-pink-500"/> No credit card required</span>
            <span className="flex items-center gap-1"><CheckCircle2 size={12} className="text-pink-500"/> 14-day free trial</span>
         </motion.div>

      </div>

      {/* Hero Dashboard Image */}
      <motion.div 
         initial={{ opacity: 0, y: 100, rotateX: 20 }}
         animate={{ opacity: 1, y: 0, rotateX: 0 }}
         transition={{ delay: 0.6, duration: 1 }}
         className="mt-20 max-w-6xl mx-auto px-4 perspective-1000"
      >
         <div className="relative rounded-xl bg-[#0a0a0a] border border-white/10 shadow-2xl overflow-hidden group">
            {/* Fake Dashboard UI */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/5">
               <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
               </div>
               <div className="mx-auto w-1/3 h-2 bg-white/10 rounded-full"></div>
            </div>
            <div className="aspect-[16/9] bg-[#0f0f0f] relative overflow-hidden">
               {/* Abstract Graph */}
               <div className="absolute bottom-0 left-0 right-0 h-2/3 bg-gradient-to-t from-pink-500/10 to-transparent"></div>
               <svg className="absolute bottom-0 left-0 w-full h-1/2 text-pink-500/50" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <path d="M0 100 L0 50 Q 25 20, 50 50 T 100 80 V 100 Z" fill="currentColor" />
                  <path d="M0 100 L0 50 Q 25 20, 50 50 T 100 80" fill="none" stroke="#ec4899" strokeWidth="0.5" />
               </svg>
               
               {/* Hover Glow */}
               <div className="absolute inset-0 bg-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
         </div>
      </motion.div>

      <style jsx>{`
         @keyframes pulse-slow {
            0%, 100% { opacity: 0.5; transform: translate(-50%, 0) scale(1); }
            50% { opacity: 0.8; transform: translate(-50%, 0) scale(1.1); }
         }
         .animate-pulse-slow {
            animation: pulse-slow 8s ease-in-out infinite;
         }
         .perspective-1000 {
            perspective: 1000px;
         }
      `}</style>
    </section>
  );
};

export default Hero8;