import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowRight, Play, Command, Sparkles, Globe, Code, Zap, MoveRight, ChevronDown } from "lucide-react";

// --- GLOBAL ASSETS ---
const GrainOverlay = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.07] z-50 mix-blend-overlay" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
);

// =================================================================================================
// 1. THE "LINEAR" SAAS HERO (Spotlight + 3D Tilt)
// =================================================================================================
const Hero1 = () => {
  return (
    <div className="relative min-h-screen bg-[#000212] overflow-hidden flex flex-col items-center pt-32 px-4 border-b border-white/5">
      <GrainOverlay />
      
      {/* Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] bg-indigo-500/20 rounded-[100%] blur-[120px] -z-10 animate-pulse-slow" />
      
      {/* Badge */}
      <motion.button 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="group relative flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-indigo-500/50 transition-colors mb-8"
      >
        <span className="text-xs font-medium text-indigo-300">New Feature</span>
        <span className="text-zinc-500">|</span>
        <span className="text-xs text-zinc-300 group-hover:text-white transition-colors">AI Auto-Completion</span>
        <ArrowRight size={12} className="text-zinc-500 group-hover:text-indigo-400 transition-colors" />
      </motion.button>

      {/* Title */}
      <motion.h1 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
        className="text-6xl md:text-8xl font-medium text-center text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40 tracking-tight leading-[1.1] mb-6 max-w-4xl"
      >
        Designed for the <br/> future of speed.
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
        className="text-lg text-zinc-400 text-center max-w-xl mb-10 leading-relaxed"
      >
        The first project management tool that actually understands your code. Built for high-performance engineering teams.
      </motion.p>

      {/* Buttons */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
        className="flex items-center gap-4 mb-20"
      >
        <button className="h-12 px-8 rounded-full bg-gradient-to-b from-indigo-500 to-indigo-600 text-white font-medium shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:shadow-[0_0_30px_rgba(99,102,241,0.6)] transition-shadow">
          Start for free
        </button>
        <button className="h-12 px-8 rounded-full bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors flex items-center gap-2">
          <Play size={16} fill="white" /> Watch video
        </button>
      </motion.div>

      {/* 3D Dashboard Mockup */}
      <motion.div 
        initial={{ opacity: 0, rotateX: 20, y: 100 }} 
        whileInView={{ opacity: 1, rotateX: 0, y: 0 }} 
        transition={{ duration: 1.2, ease: "circOut" }}
        style={{ perspective: 1200 }}
        className="w-full max-w-6xl px-4"
      >
        <div className="relative rounded-t-2xl border border-white/10 bg-[#0A0A0A] p-2 shadow-2xl overflow-hidden group">
           <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"></div>
           <img src="https://cdn.dribbble.com/userupload/12563720/file/original-e9a3770387693952a2022737604f3299.png?resize=1504x1128" className="rounded-xl w-full opacity-80 group-hover:opacity-100 transition-opacity duration-700" alt="Dashboard" />
        </div>
      </motion.div>
    </div>
  );
};

// =================================================================================================
// 2. THE "AWWWARDS" KINETIC (Typography)
// =================================================================================================
const Hero2 = () => {
  const { scrollY } = useScroll();
  const x1 = useTransform(scrollY, [0, 500], [0, 200]);
  const x2 = useTransform(scrollY, [0, 500], [0, -200]);

  return (
    <div className="relative min-h-screen bg-[#EBEBEB] text-black overflow-hidden flex flex-col justify-center border-b border-black/10">
      <GrainOverlay />
      <div className="w-full max-w-[90vw] mx-auto z-10">
         <div className="flex justify-between items-end border-b border-black mb-10 pb-4">
            <span className="font-mono text-xs uppercase tracking-widest">( Creative Studio )</span>
            <span className="font-mono text-xs uppercase tracking-widest">Est. 2024</span>
         </div>
         
         <div className="relative py-10">
            <motion.h1 style={{ x: x1 }} className="text-[12vw] leading-[0.8] font-black tracking-tighter text-black whitespace-nowrap">
               DIGITAL
            </motion.h1>
            <motion.h1 style={{ x: x2 ,WebkitTextStroke: "2px black" }} className="text-[12vw] leading-[0.8] font-black tracking-tighter text-transparent -mt-4 md:-mt-10 stroke-black whitespace-nowrap" >
               EXPERIENCE
            </motion.h1>
         </div>

         <div className="flex flex-col md:flex-row justify-between items-start mt-10 gap-10">
            <p className="max-w-md text-xl font-medium leading-tight">We craft award-winning websites for brands that refuse to blend in.</p>
            <button className="h-16 w-16 rounded-full bg-black text-white flex items-center justify-center hover:scale-110 transition-transform">
               <ArrowRight className="-rotate-45" />
            </button>
         </div>
      </div>
    </div>
  );
};

// =================================================================================================
// 3. THE "APPLE" PRODUCT REVEAL (Video Text Mask)
// =================================================================================================
const Hero3 = () => (
  <div className="relative h-screen bg-black flex items-center justify-center overflow-hidden border-b border-white/10">
     <video autoPlay loop muted playsInline className="absolute inset-0 w-full h-full object-cover opacity-60">
        <source src="https://assets.mixkit.co/videos/preview/mixkit-ink-swirling-in-water-202-large.mp4" type="video/mp4" />
     </video>
     <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
     
     <div className="relative z-10 text-center px-4">
        <motion.h1 
           initial={{ scale: 0.8, opacity: 0 }} 
           whileInView={{ scale: 1, opacity: 1 }} 
           transition={{ duration: 1.5, ease: "easeOut" }}
           className="text-[15vw] font-bold text-white leading-none tracking-tighter mix-blend-overlay"
        >
           FLUID
        </motion.h1>
        <motion.div 
           initial={{ y: 50, opacity: 0 }} 
           whileInView={{ y: 0, opacity: 1 }} 
           transition={{ delay: 0.5, duration: 1 }}
           className="mt-8 flex flex-col items-center"
        >
           <p className="text-white/80 text-xl font-light tracking-widest uppercase mb-8">The Essence of Motion</p>
           <div className="w-px h-20 bg-gradient-to-b from-white to-transparent"></div>
        </motion.div>
     </div>
  </div>
);

// =================================================================================================
// 4. THE "VERCEL" GRID (Interactive)
// =================================================================================================
const Hero4 = () => {
  return (
    <div className="relative min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden border-b border-black/5">
       {/* Perspective Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
       
       <div className="relative z-10 text-center max-w-4xl px-6">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mx-auto mb-6 w-16 h-16 bg-black rounded-2xl flex items-center justify-center shadow-2xl rotate-3"><Code className="text-white" /></motion.div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-bold tracking-tighter text-black mb-6">
             Develop like it's <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">2050.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-xl text-zinc-500 mb-10 max-w-2xl mx-auto">
             Deploy web projects with the speed of thought. Zero configuration, global edge network, and infinite scalability.
          </motion.p>
          <div className="flex justify-center gap-4">
             <button className="bg-black text-white px-8 py-3 rounded-lg font-medium hover:bg-zinc-800 transition-colors shadow-lg shadow-black/20">Start Deploying</button>
             <button className="bg-white text-black border border-zinc-200 px-8 py-3 rounded-lg font-medium hover:bg-zinc-50 transition-colors">Contact Sales</button>
          </div>
       </div>
    </div>
  );
};

// =================================================================================================
// 5. THE "DARK MATTER" (Particles & Orb)
// =================================================================================================
const Hero5 = () => (
  <div className="relative h-screen bg-[#050505] flex items-center justify-center overflow-hidden border-b border-white/5">
     <GrainOverlay />
     {/* Central Orb */}
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-white rounded-full blur-[100px] opacity-10 animate-pulse-slow"></div>
     <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-500 rounded-full blur-[80px] opacity-20 mix-blend-screen animate-blob"></div>
     
     <div className="relative z-10 text-center px-4">
        <motion.h1 
           initial={{ letterSpacing: "1em", opacity: 0 }} 
           animate={{ letterSpacing: "-0.05em", opacity: 1 }} 
           transition={{ duration: 1.5, ease: "circOut" }}
           className="text-7xl md:text-9xl font-bold text-white mb-4"
        >
           NEXUS
        </motion.h1>
        <motion.p 
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 1 }}
           className="text-zinc-500 uppercase tracking-[0.5em] text-sm"
        >
           System Online
        </motion.p>
     </div>
  </div>
);

// =================================================================================================
// 6. THE "STARTUP" (Floating Elements)
// =================================================================================================
const Hero6 = () => (
  <div className="relative min-h-[90vh] bg-zinc-50 flex items-center justify-center overflow-hidden border-b border-zinc-200">
     <div className="absolute inset-0 pointer-events-none">
        {/* Floating Icons */}
        <motion.div animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-1/4 left-1/4 w-16 h-16 bg-white rounded-2xl shadow-xl flex items-center justify-center text-blue-500"><Globe /></motion.div>
        <motion.div animate={{ y: [0, 30, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-1/4 right-1/4 w-20 h-20 bg-black rounded-2xl shadow-xl flex items-center justify-center text-white"><Zap /></motion.div>
        <motion.div animate={{ y: [0, -25, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 0.5 }} className="absolute top-1/3 right-1/6 w-12 h-12 bg-orange-500 rounded-xl shadow-xl flex items-center justify-center text-white"><Sparkles size={20} /></motion.div>
     </div>

     <div className="relative z-10 text-center max-w-3xl px-6">
        <h1 className="text-6xl md:text-8xl font-black text-zinc-900 mb-8 leading-tight">
           Make ideas <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-violet-600">happen.</span>
        </h1>
        <p className="text-xl text-zinc-600 mb-8 max-w-lg mx-auto">Collaboration software for teams that want to ship faster, better, and together.</p>
        <form className="flex w-full max-w-sm mx-auto p-1 bg-white rounded-full shadow-lg border border-zinc-100">
           <input type="email" placeholder="Email address" className="flex-1 px-6 outline-none text-zinc-700 rounded-full" />
           <button className="px-6 py-3 bg-black text-white rounded-full font-bold hover:scale-105 transition-transform">Get Started</button>
        </form>
     </div>
  </div>
);

// =================================================================================================
// 7. THE "ARCHITECT" (Grid Lines & Precision)
// =================================================================================================
const Hero7 = () => (
  <div className="relative h-screen bg-[#111] border-b border-white/5 flex flex-col pt-32 px-4 md:px-20 overflow-hidden">
     {/* Grid Lines */}
     <div className="absolute inset-0 border-l border-white/5 left-1/4"></div>
     <div className="absolute inset-0 border-l border-white/5 left-2/4"></div>
     <div className="absolute inset-0 border-l border-white/5 left-3/4"></div>
     <div className="absolute top-1/3 inset-x-0 border-t border-white/5"></div>
     <div className="absolute bottom-1/3 inset-x-0 border-t border-white/5"></div>

     <div className="relative z-10 max-w-4xl">
        <div className="text-emerald-500 font-mono text-sm mb-4">01 — INTRO</div>
        <h1 className="text-6xl md:text-8xl font-medium text-white leading-none mb-8">
           Precision in <br/> every pixel.
        </h1>
        <div className="flex gap-8 items-start">
           <p className="text-zinc-500 max-w-sm text-sm md:text-base leading-relaxed">
              We build digital infrastructures that scale. From solid foundations to the smallest detail, quality is our priority.
           </p>
           <div className="w-32 h-32 border border-white/20 rounded-full flex items-center justify-center animate-spin-slow">
              <ArrowRight className="text-white" />
           </div>
        </div>
     </div>
  </div>
);

// =================================================================================================
// 8. THE "CYBERPUNK" GLITCH
// =================================================================================================
const Hero8 = () => (
  <div className="relative h-[80vh] bg-[#050505] flex items-center justify-center border-b border-white/5 overflow-hidden">
     <div className="relative group cursor-none">
        <h1 className="text-9xl font-black text-white relative z-10 mix-blend-difference tracking-tighter">FUTURE</h1>
        {/* Glitch Layers */}
        <h1 className="text-9xl font-black text-red-500 absolute top-0 left-0 -ml-2 opacity-0 group-hover:opacity-70 group-hover:animate-pulse tracking-tighter">FUTURE</h1>
        <h1 className="text-9xl font-black text-cyan-500 absolute top-0 left-0 ml-2 opacity-0 group-hover:opacity-70 group-hover:animate-pulse tracking-tighter" style={{ animationDelay: '0.05s' }}>FUTURE</h1>
     </div>
     <div className="absolute bottom-10 left-10 font-mono text-xs text-zinc-500">
        SYSTEM_READY...<br/>
        INITIATING SEQUENCE_99
     </div>
  </div>
);

// =================================================================================================
// 9. THE "EDITORIAL" (Image + Text Split)
// =================================================================================================
const Hero9 = () => (
  <div className="min-h-screen bg-white flex flex-col md:flex-row border-b border-black">
     <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-between border-r border-black">
        <h2 className="text-xl font-bold uppercase tracking-widest">Collection 2025</h2>
        <div>
           <h1 className="text-7xl md:text-9xl font-serif text-black mb-6 leading-[0.9]">Pure <br/>Form.</h1>
           <p className="text-zinc-600 text-lg max-w-sm mb-8">Minimalist furniture design for the modern home. Sustainable materials meets timeless aesthetics.</p>
           <button className="text-black border-b-2 border-black pb-1 hover:pb-2 transition-all font-bold uppercase tracking-widest">Explore Catalog</button>
        </div>
        <div className="flex gap-4 text-sm font-bold">
           <span>INSTAGRAM</span>
           <span>TWITTER</span>
        </div>
     </div>
     <div className="w-full md:w-1/2 relative overflow-hidden group">
        <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors"></div>
     </div>
  </div>
);

// =================================================================================================
// 10. THE "GLASSMORPHISM" CARD
// =================================================================================================
const Hero10 = () => (
  <div className="relative min-h-screen bg-black flex items-center justify-center border-b border-white/5 overflow-hidden">
     {/* Background Blobs */}
     <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob"></div>
     <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-screen filter blur-[100px] opacity-50 animate-blob animation-delay-2000"></div>
     
     {/* Glass Card */}
     <motion.div 
        initial={{ y: 50, opacity: 0 }} whileInView={{ y: 0, opacity: 1 }}
        className="relative z-10 w-full max-w-4xl bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl p-12 md:p-20 text-center shadow-2xl"
     >
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">Glass UI</h1>
        <p className="text-xl text-white/70 mb-10 max-w-xl mx-auto">Create stunning frosted glass effects with our utility-first library. Works on any background.</p>
        <div className="flex justify-center gap-4">
           <button className="px-8 py-3 bg-white text-black font-bold rounded-lg hover:bg-zinc-200">Get Started</button>
           <button className="px-8 py-3 bg-white/10 text-white border border-white/20 font-bold rounded-lg hover:bg-white/20">Read More</button>
        </div>
     </motion.div>
  </div>
);

// =================================================================================================
// 11. THE "SCROLL TRIGGER" VIDEO (Full Screen)
// =================================================================================================
const Hero11 = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start start", "end start"] });
   const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.5]);

   return (
      <div ref={container} className="relative h-screen bg-black overflow-hidden border-b border-white/5">
         <motion.div style={{ scale, opacity }} className="absolute inset-0">
            <img src="https://images.unsplash.com/photo-1477346611705-65d1883cee1e?q=80&w=2000" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40"></div>
         </motion.div>
         <div className="absolute inset-0 flex flex-col items-center justify-center text-white z-10">
            <motion.h1 
               initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }}
               className="text-8xl md:text-[10rem] font-black tracking-tighter"
            >
               MOUNTAIN
            </motion.h1>
            <p className="text-xl uppercase tracking-[0.5em]">Expedition 2025</p>
         </div>
      </div>
   );
};

// =================================================================================================
// 12. THE "INTERACTIVE" MESH
// =================================================================================================
const Hero12 = () => {
   return (
      <div className="relative min-h-[90vh] bg-[#050505] overflow-hidden flex flex-col justify-center px-8 md:px-20 border-b border-white/5">
         {/* Animated Mesh Gradient Background */}
         <div className="absolute inset-0 opacity-30">
            <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,#3b82f6_0%,transparent_50%)] animate-spin-slow"></div>
         </div>
         
         <div className="relative z-10 max-w-4xl">
            <div className="flex items-center gap-4 mb-6">
               <div className="w-12 h-1 bg-blue-500"></div>
               <span className="text-blue-500 font-mono">NEXT GEN</span>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold text-white leading-none mb-8">
               Intelligence <br/> <span className="text-zinc-600">embedded.</span>
            </h1>
            <p className="text-zinc-400 text-lg max-w-lg mb-10">
               We integrate advanced AI models directly into your workflow, making you 10x more productive without changing how you work.
            </p>
            <div className="flex items-center gap-4 text-white font-mono cursor-pointer hover:gap-6 transition-all">
               <span>VIEW CASE STUDY</span>
               <ArrowRight />
            </div>
         </div>
      </div>
   );
};

// --- MAIN DEMO PAGE ---
const ModernHeroDemo = () => {
  return (
    <div className="bg-black text-white font-sans selection:bg-indigo-500/30">
       <div className="py-24 text-center border-b border-white/10 relative overflow-hidden">
          <GrainOverlay />
          <span className="text-indigo-400 font-mono text-xs uppercase tracking-widest mb-4 block">Vault UI Pro</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">Hero Sections</h1>
          <p className="text-zinc-500 max-w-xl mx-auto text-lg">
             12 award-winning, high-performance hero section patterns. 
             Optimized for conversion and visual impact.
          </p>
       </div>

       <Hero1 />
       <Hero2 />
       <Hero3 />
       <Hero4 />
       <Hero5 />
       <Hero6 />
       <Hero7 />
       <Hero8 />
       <Hero9 />
       <Hero10 />
       <Hero11 />
       <Hero12 />
    </div>
  );
};

export default ModernHeroDemo;