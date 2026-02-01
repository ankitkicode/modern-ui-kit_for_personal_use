import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { 
  Zap, Shield, Globe, ArrowRight, Star, 
  Check, MoreHorizontal, Heart, Share2, 
  Layers, Cpu, Play, Terminal, Activity, 
  MousePointer2, MoveUpRight, Aperture, Disc
} from "lucide-react";

// --- UTILS & HOOKS ---

const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12 border-b border-white/5 pb-4 flex items-center gap-2">
      <span className="w-2 h-2 bg-zinc-800 rounded-full"></span> {title}
    </h3>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {children}
    </div>
  </div>
);

// Hook: 3D Tilt Effect
function useTilt(ref) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["7deg", "-7deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-7deg", "7deg"]);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return { handleMouseMove, handleMouseLeave, rotateX, rotateY };
}

// --- SPECIAL CARDS ---

// 1. Directional Glow Card (Spotlight)
const SpotlightCard = ({ children, className = "" }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      className={`group relative border border-white/10 overflow-hidden ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
};

// 2. Cinematic Video Reveal Card
const VideoCard = ({ video, title, subtitle }) => {
  return (
    <div className="group relative h-[400px] w-full bg-zinc-900 rounded-2xl overflow-hidden cursor-pointer">
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
        <video 
          src={video} 
          loop muted autoPlay playsInline 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
      </div>
      
      <div className="absolute inset-0 p-8 flex flex-col justify-between z-10 pointer-events-none mix-blend-difference text-white">
         <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center backdrop-blur-md">
            <Play size={14} fill="currentColor" />
         </div>
         <div>
            <h3 className="text-3xl font-bold uppercase tracking-tighter mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
               {title}
            </h3>
            <p className="text-sm font-mono opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
               {subtitle}
            </p>
         </div>
      </div>
    </div>
  );
};

// 3. Noise & Gradient Mesh Card
const NoiseCard = () => {
  return (
    <div className="group relative h-[350px] w-full bg-black rounded-[32px] overflow-hidden border border-white/10">
       {/* Animated Gradient Blob */}
       <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 animate-spin-slow blur-3xl opacity-50"></div>
       
       {/* Noise Overlay */}
       <div className="absolute inset-0 opacity-[0.15] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none mix-blend-overlay"></div>

       <div className="relative h-full p-8 flex flex-col justify-between z-10">
          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 text-white">
             <Aperture size={24} />
          </div>
          <div>
             <h4 className="text-2xl font-bold text-white mb-2">Sonic Texture</h4>
             <p className="text-zinc-400 text-sm leading-relaxed">
                Procedural noise generation mixed with fluid gradients.
             </p>
          </div>
       </div>
    </div>
  );
};

// 4. Bionic Tilt Card (Advanced 3D)
const BionicCard = ({ children }) => {
  const ref = useRef(null);
  const { handleMouseMove, handleMouseLeave, rotateX, rotateY } = useTilt(ref);

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className="relative h-[350px] w-full rounded-2xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 group perspective-1000 cursor-pointer"
    >
      <div style={{ transform: "translateZ(30px)" }} className="absolute inset-0 p-8 flex flex-col items-center justify-center text-center">
         {children}
      </div>
      
      {/* Glare Effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />
    </motion.div>
  );
};

// --- MAIN PAGE ---

const CardsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-24">
           <span className="text-pink-500 font-mono text-xs uppercase tracking-widest mb-4 block">
              // UI_Kit_v2.0
           </span>
           <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
             Visual <span className="text-zinc-600">Cards.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-xl border-l-2 border-zinc-800 pl-6">
             A curated collection of interface patterns focusing on micro-interactions, depth, and cinematic fidelity.
           </p>
        </div>

        <div className="space-y-32">

          {/* 1. CINEMATIC REVEAL (Video & Image) */}
          <Section title="01 — Cinematic & Media" className="bg-[#0a0a0a]">
             <VideoCard 
               video="https://cdn.coverr.co/videos/coverr-surfer-in-the-ocean-5389/1080p.mp4"
               title="Oceanic"
               subtitle="4K • 60FPS • Dolby Atmos"
             />
             <VideoCard 
               video="https://cdn.coverr.co/videos/coverr-driving-through-the-city-at-night-5464/1080p.mp4"
               title="Night City"
               subtitle="Cyberpunk • Neon • Rain"
             />
             
             {/* Curtain Reveal */}
             <div className="group relative h-[400px] w-full overflow-hidden bg-white cursor-pointer rounded-2xl">
                <div className="absolute inset-0 bg-black translate-y-0 group-hover:-translate-y-full transition-transform duration-700 ease-[0.76,0,0.24,1] z-10 flex items-center justify-center">
                   <h3 className="text-white font-mono uppercase tracking-widest text-sm">Hover to Reveal</h3>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1492633423870-43d1cd2775eb?q=80&w=2670&auto=format&fit=crop" 
                  className="w-full h-full object-cover"
                  alt="Reveal" 
                />
             </div>
          </Section>

          {/* 2. ADVANCED 3D (Physics Based) */}
          <Section title="02 — High Fidelity 3D" className="bg-[#050505]">
             
             <BionicCard>
                <div className="w-20 h-20 bg-blue-500/20 rounded-full flex items-center justify-center border border-blue-500/50 mb-6 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                   <Activity size={40} className="text-blue-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Real-time Data</h3>
                <p className="text-zinc-500 text-sm">Spring-based tilt physics.</p>
             </BionicCard>

             <BionicCard>
                <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center border border-purple-500/50 mb-6 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                   <Disc size={40} className="text-purple-400 animate-spin-slow" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Spatial Audio</h3>
                <p className="text-zinc-500 text-sm">Responsive to cursor movement.</p>
             </BionicCard>

             {/* Parallax Layers */}
             <div className="group relative h-[350px] w-full rounded-2xl bg-zinc-900 border border-white/10 overflow-hidden cursor-pointer">
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                <div className="absolute top-10 -right-10 w-64 h-64 bg-pink-600/20 rounded-full blur-[80px] transition-transform duration-500 group-hover:translate-x-10 group-hover:translate-y-10"></div>
                
                <div className="relative h-full flex flex-col justify-end p-8 transition-transform duration-300 group-hover:-translate-y-2">
                   <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mb-6 text-black">
                      <MoveUpRight />
                   </div>
                   <h3 className="text-3xl font-bold text-white mb-2">Parallax</h3>
                   <p className="text-zinc-400">Elements float at different depths.</p>
                </div>
             </div>
          </Section>

          {/* 3. EXPERIMENTAL TEXTURES */}
          <Section title="03 — Textures & Noise" className="bg-[#0a0a0a]">
             
             <NoiseCard />

             {/* Scramble Text Card */}
             <div className="group h-[350px] bg-white text-black rounded-[32px] p-8 flex flex-col justify-between border-4 border-transparent hover:border-black transition-all cursor-pointer relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                   <ArrowRight size={32} />
                </div>
                <h3 className="text-5xl font-black tracking-tighter uppercase leading-[0.9]">
                   Design <br/> Is <br/> Chaos.
                </h3>
                <div className="font-mono text-xs uppercase tracking-widest border-t-2 border-black pt-4">
                   System_Override_v9.0
                </div>
             </div>

             {/* Glass Morphism Ultimate */}
             <div className="relative h-[350px] rounded-[32px] p-[1px] overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 opacity-50 group-hover:opacity-100 transition-opacity duration-500 animate-gradient-xy"></div>
                <div className="relative h-full bg-black/90 backdrop-blur-3xl rounded-[32px] p-8 flex flex-col justify-center items-center text-center">
                   <Cpu size={48} className="text-white mb-6 opacity-80" />
                   <h3 className="text-2xl font-bold text-white mb-2">Holographic</h3>
                   <p className="text-zinc-400 text-sm">Dynamic border gradient with backdrop blur.</p>
                </div>
             </div>

          </Section>

          {/* 4. UTILITY / SAAS (Refined) */}
          <Section title="04 — Modern Utility" className="bg-[#050505]">
             <SpotlightCard className="rounded-2xl bg-zinc-900/50 h-[250px]">
                <div className="p-8 h-full flex flex-col justify-between">
                   <Globe className="text-blue-500" size={32} />
                   <div>
                      <h3 className="text-xl font-bold text-white mb-2">Global Edge</h3>
                      <p className="text-sm text-zinc-400">Deploy instantly to 35+ regions.</p>
                   </div>
                </div>
             </SpotlightCard>

             <SpotlightCard className="rounded-2xl bg-zinc-900/50 h-[250px]">
                <div className="p-8 h-full flex flex-col justify-between">
                   <Shield className="text-green-500" size={32} />
                   <div>
                      <h3 className="text-xl font-bold text-white mb-2">Zero Trust</h3>
                      <p className="text-sm text-zinc-400">Enterprise-grade security built-in.</p>
                   </div>
                </div>
             </SpotlightCard>

             <div className="group h-[250px] border border-white/10 rounded-2xl p-8 hover:bg-white/5 transition-colors cursor-pointer relative overflow-hidden">
                <div className="absolute -right-4 -top-4 w-24 h-24 bg-pink-500/20 rounded-full blur-2xl group-hover:bg-pink-500/30 transition-colors"></div>
                <Zap size={32} className="text-pink-500 mb-auto" />
                <div>
                   <h3 className="text-xl font-bold text-white mb-2">Instant Scale</h3>
                   <p className="text-sm text-zinc-400">Handle millions of requests per second.</p>
                </div>
             </div>
          </Section>

        </div>
      </div>

      <style jsx>{`
         .animate-spin-slow {
            animation: spin 8s linear infinite;
         }
         @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
         }
         .perspective-1000 {
            perspective: 1000px;
         }
      `}</style>
    </div>
  );
};

export default CardsDemo;