import React, {useState} from "react";
import { motion } from "framer-motion";
import { Sparkles, Layers, Zap, Grid, Box , Eye , Upload} from "lucide-react";
import { GradientBars } from "./GradientBars";


// --- REUSABLE WRAPPER ---
const BgWrapper = ({ title, children }) => (
  <div className="relative w-full h-[400px] rounded-3xl overflow-hidden border border-white/10 group mb-12">
    {children}
    {/* Label Overlay */}
    <div className="absolute top-6 left-6 z-50 bg-black/50 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full">
      <span className="text-xs font-mono text-zinc-300 uppercase tracking-widest">{title}</span>
    </div>
    {/* Content Placeholder (to show contrast) */}
    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
       <h2 className="text-4xl md:text-6xl font-bold text-white opacity-90 tracking-tighter mix-blend-overlay">
          {title}
       </h2>
    </div>
  </div>
);

// --- 1. DOT MATRIX (Faded Edges) ---
const DotMatrixBg = () => (
  <div className="absolute inset-0 bg-black">
    <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:24px_24px]"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
  </div>
);

// --- 2. GRID BEAMS (Moving Lines) ---
const GridBeamsBg = () => (
  <div className="absolute inset-0 bg-[#020617] overflow-hidden">
    {/* Static Grid */}
    <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:40px_40px] opacity-20"></div>
    
    {/* Moving Beam Horizontal */}
    <motion.div 
       className="absolute top-[40%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent"
       animate={{ left: ["-100%", "100%"] }}
       transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
    />
    {/* Moving Beam Vertical */}
    <motion.div 
       className="absolute top-0 left-[30%] w-[1px] h-full bg-gradient-to-b from-transparent via-purple-500 to-transparent"
       animate={{ top: ["-100%", "100%"] }}
       transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

// --- 3. AURORA BOREALIS ---
const AuroraBg = () => (
  <div className="absolute inset-0 bg-zinc-950 overflow-hidden">
    <div className="absolute top-[-50%] left-[-50%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg_at_50%_50%,#00000000_50%,#10b981_50%,#3b82f6_100%)] opacity-30 blur-[100px] animate-aurora"></div>
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
  </div>
);

// --- 4. RETRO SUNSET (Vaporwave) ---
const RetroGridBg = () => (
  <div className="absolute inset-0 bg-[#0f0518] overflow-hidden flex items-center justify-center perspective-1000">
    <div className="absolute top-0 w-full h-full bg-gradient-to-b from-transparent via-[#f0abfc]/10 to-[#a855f7]/30 z-10"></div>
    {/* Floor Grid */}
    <div className="absolute bottom-[-30%] w-[200%] h-[100%] bg-[linear-gradient(to_right,#a855f7_1px,transparent_1px),linear-gradient(to_bottom,#a855f7_1px,transparent_1px)] bg-[size:60px_60px] [transform:rotateX(60deg)] opacity-40 animate-grid-flow-forward origin-top"></div>
    {/* Sun */}
    <div className="absolute bottom-[30%] w-64 h-64 bg-gradient-to-t from-yellow-400 to-pink-600 rounded-full blur-2xl opacity-60"></div>
  </div>
);

// --- 5. SUBTLE NOISE GRADIENT (SaaS Standard) ---
const NoiseGradientBg = () => (
  <div className="absolute inset-0 bg-zinc-950">
    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.05] via-transparent to-rose-500/[0.05] blur-3xl"></div>
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
  </div>
);

// --- 6. HEXAGON MESH ---
const HexagonBg = () => (
  <div className="absolute inset-0 bg-[#050505] overflow-hidden">
    <svg className="absolute inset-0 w-full h-full opacity-[0.07]" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="hex" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="scale(1.5)">
          <path d="M20 0L40 10V30L20 40L0 30V10L20 0Z" fill="none" stroke="white" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hex)" />
    </svg>
    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-black/50 to-black"></div>
  </div>
);

// --- 7. MOVING PARTICLES (Stars) ---
const ParticlesBg = () => (
  <div className="absolute inset-0 bg-black overflow-hidden">
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute bg-white rounded-full opacity-0"
        style={{
          width: Math.random() * 3 + 1,
          height: Math.random() * 3 + 1,
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
        }}
        animate={{
          opacity: [0, 1, 0],
          scale: [0, 1.5, 0],
        }}
        transition={{
          duration: Math.random() * 3 + 2,
          repeat: Infinity,
          delay: Math.random() * 5,
        }}
      />
    ))}
  </div>
);

// --- 8. ABSTRACT ORBS (Blurry Blobs) ---
const AbstractOrbsBg = () => (
  <div className="absolute inset-0 bg-zinc-950 overflow-hidden">
    <motion.div 
      animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[120px]"
    />
    <motion.div 
      animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px]"
    />
  </div>
);

// --- 9. CIRCUIT BOARD (Tech) ---
const CircuitBg = () => (
  <div className="absolute inset-0 bg-[#0a0a0a] overflow-hidden">
    <div className="absolute inset-0 opacity-[0.05] bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')]"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] to-transparent"></div>
  </div>
);

// --- 10. DIAGONAL STRIPES ---
const StripesBg = () => (
  <div className="absolute inset-0 bg-[#111] overflow-hidden">
    <div className="absolute inset-0 opacity-10 bg-[repeating-linear-gradient(45deg,#fff_0,#fff_1px,transparent_0,transparent_50%)] bg-[size:10px_10px]"></div>
  </div>
);

// --- 11. WAVES (SVG) ---
const WavesBg = () => (
  <div className="absolute inset-0 bg-[#02040a] overflow-hidden">
    <svg className="absolute bottom-0 w-full h-full opacity-20" viewBox="0 0 1440 320" preserveAspectRatio="none">
      <motion.path 
        fill="#3b82f6" 
        fillOpacity="0.5" 
        d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
        animate={{ d: "M0,192L48,180C96,160,192,140,288,160C384,180,480,240,576,240C672,240,768,180,864,170C960,160,1056,200,1152,210C1248,220,1344,180,1392,160L1440,140L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" }}
        transition={{ duration: 5, repeat: Infinity, repeatType: "mirror", ease: "easeInOut" }}
      />
    </svg>
  </div>
);

// --- 12. VIGNETTE FOCUS (Spotlight Center) ---
const VignetteBg = () => (
  <div className="absolute inset-0 bg-[#050505] flex items-center justify-center">
    <div className="absolute w-[800px] h-[800px] bg-white/[0.03] rounded-full blur-[100px]"></div>
    <div className="absolute inset-0 bg-[radial-gradient(transparent_0%,#050505_70%)]"></div>
  </div>
);

const GradientBarsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center relative overflow-hidden font-sans">
      
      {/* --- 1. THE BACKGROUND COMPONENT --- */}
      {/* You can pass different colors here. Try ['#3b82f6', 'transparent'] for Blue */}
      <GradientBars
        bars={40} 
        colors={['#ec4899', '#050505']} // Pink to Black fade
        height="h-screen" // Full screen height
      />

 

    </div>
  );
};

// --- MAIN DEMO PAGE ---
const BackgroundsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-purple-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6">
             Backgrounds.
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             12 Full-width, reusable background components. <br/>
             Copy these <code>absolute inset-0</code> layers to any section.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           
           <BgWrapper title="01. Dot Matrix">
              <DotMatrixBg />
           </BgWrapper>

           <BgWrapper title="02. Grid Beams">
              <GridBeamsBg />
           </BgWrapper>

           <BgWrapper title="03. Aurora Borealis">
              <AuroraBg />
           </BgWrapper>

           <BgWrapper title="04. Retro Vaporwave">
              <RetroGridBg />
           </BgWrapper>

           <BgWrapper title="05. SaaS Noise">
              <NoiseGradientBg />
           </BgWrapper>

           <BgWrapper title="06. Hexagon Mesh">
              <HexagonBg />
           </BgWrapper>

           <BgWrapper title="07. Moving Particles">
              <ParticlesBg />
           </BgWrapper>

           <BgWrapper title="08. Abstract Orbs">
              <AbstractOrbsBg />
           </BgWrapper>

           <BgWrapper title="09. Circuit Board">
              <CircuitBg />
           </BgWrapper>

           <BgWrapper title="10. Diagonal Stripes">
              <StripesBg />
           </BgWrapper>

           <BgWrapper title="11. Liquid Waves">
              <WavesBg />
           </BgWrapper>

           <BgWrapper title="12. Vignette Focus">
              <VignetteBg />
           </BgWrapper>

           <BgWrapper title="Reference Overlay">
          <GradientBarsDemo/>
            </BgWrapper>

        </div>
      </div>

      <style jsx>{`
         @keyframes aurora {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
         }
         .animate-aurora { animation: aurora 30s linear infinite; }
         
         @keyframes grid-flow-forward {
            0% { transform: perspective(500px) rotateX(60deg) translateY(0); }
            100% { transform: perspective(500px) rotateX(60deg) translateY(60px); }
         }
         .animate-grid-flow-forward { animation: grid-flow-forward 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default BackgroundsDemo;