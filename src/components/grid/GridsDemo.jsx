import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { 
  Grid, Layout, Box, Maximize, ArrowUpRight, 
  Image as ImageIcon, BarChart3, Shield, Zap, Globe,
  Cpu, MapPin, Activity, Command, MoreHorizontal
} from "lucide-react";

// --- UTILS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12 border-b border-white/5 pb-4 flex items-center gap-2">
      <Grid size={14} /> {title}
    </h3>
    <div className="flex flex-col gap-16">
      {children}
    </div>
  </div>
);

// --- 1. MAGIC BORDER GRID (Vercel Style) ---
const MagicGrid = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div 
      className="group relative grid grid-cols-1 md:grid-cols-3 gap-[1px] bg-white/10 border border-white/10 rounded-2xl overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Dynamic Glow Layer */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 group-hover:opacity-100 transition duration-300 z-0"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(59, 130, 246, 0.15),
              transparent 80%
            )
          `,
        }}
      />

      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="relative bg-[#0a0a0a] p-8 h-64 group/item hover:bg-zinc-900/50 transition-colors z-10">
           <div className="h-10 w-10 bg-zinc-800 rounded-lg mb-4 flex items-center justify-center border border-white/5 group-hover/item:bg-blue-500/20 group-hover/item:text-blue-400 transition-colors">
              <Box size={20} />
           </div>
           <h3 className="text-lg font-bold text-white mb-2">Module {i}</h3>
           <p className="text-zinc-500 text-sm leading-relaxed">
              Highly composable layouts that automatically adjust to screen size and content type.
           </p>
        </div>
      ))}
    </div>
  );
};

// --- 2. COMPLEX BENTO DASHBOARD ---
const UltimateBento = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-4 md:grid-rows-3 gap-4 h-auto md:h-[600px]">
      
      {/* 1. Main Stat (Large) */}
      <div className="md:col-span-2 md:row-span-2 bg-[#0F0F0F] border border-white/5 rounded-3xl p-8 relative overflow-hidden group">
         <div className="absolute top-0 right-0 p-4 opacity-50"><MoreHorizontal /></div>
         <div className="relative z-10">
            <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest">Total Revenue</span>
            <h2 className="text-5xl font-bold text-white mt-2 mb-8">$124,500.00</h2>
            {/* Fake Graph */}
            <div className="flex items-end gap-1 h-24">
               {[40, 70, 30, 80, 50, 90, 60, 100, 70, 40].map((h, i) => (
                  <motion.div 
                     key={i} 
                     initial={{ height: 0 }}
                     whileInView={{ height: `${h}%` }}
                     transition={{ delay: i * 0.05 }}
                     className="flex-1 bg-zinc-800 rounded-t-sm hover:bg-green-500 transition-colors"
                  />
               ))}
            </div>
         </div>
      </div>

      {/* 2. Map / Location (Tall) */}
      <div className="md:col-span-1 md:row-span-2 bg-[#0F0F0F] border border-white/5 rounded-3xl relative overflow-hidden flex flex-col items-center justify-center p-6 group">
         <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
         <div className="w-24 h-24 bg-blue-500/10 rounded-full flex items-center justify-center mb-4 animate-pulse">
            <MapPin className="text-blue-500" size={32} />
         </div>
         <h3 className="text-white font-bold">San Francisco</h3>
         <p className="text-zinc-500 text-xs">Primary Server</p>
      </div>

      {/* 3. Command Center (Square) */}
      <div className="md:col-span-1 md:row-span-1 bg-gradient-to-br from-purple-900/20 to-black border border-white/5 rounded-3xl p-6 flex flex-col justify-between group hover:border-purple-500/30 transition-colors">
         <Command className="text-purple-400" />
         <div>
            <h3 className="text-white font-bold">Actions</h3>
            <p className="text-zinc-500 text-xs">Cmd + K</p>
         </div>
      </div>

      {/* 4. Status (Square) */}
      <div className="md:col-span-1 md:row-span-1 bg-[#0F0F0F] border border-white/5 rounded-3xl p-6 flex items-center gap-4">
         <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]"></div>
         <div>
            <h3 className="text-white font-bold">Systems</h3>
            <p className="text-zinc-500 text-xs">All operational</p>
         </div>
      </div>

      {/* 5. Wide Bottom Bar */}
      <div className="md:col-span-3 md:row-span-1 bg-zinc-900/50 border border-white/5 rounded-3xl p-6 flex items-center justify-between relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shine"></div>
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-black font-bold">
               <Zap size={20} fill="black" />
            </div>
            <div>
               <h3 className="text-white font-bold">Upgrade to Pro</h3>
               <p className="text-zinc-500 text-xs">Unlock advanced analytics and more.</p>
            </div>
         </div>
         <button className="bg-white text-black px-4 py-2 rounded-lg text-sm font-bold hover:bg-zinc-200 transition-colors">
            Upgrade
         </button>
      </div>

      {/* 6. Small Tile */}
      <div className="md:col-span-1 md:row-span-1 bg-[#0F0F0F] border border-white/5 rounded-3xl flex items-center justify-center">
         <Activity className="text-zinc-700" size={48} />
      </div>

    </div>
  );
};

// --- 3. RETRO 3D PERSPECTIVE PLANE ---
const RetroPlane = () => {
  return (
    <div className="h-[500px] w-full bg-black border border-white/10 rounded-3xl relative overflow-hidden flex items-center justify-center perspective-1000">
       
       {/* Sun */}
       <div className="absolute top-20 w-32 h-32 bg-gradient-to-b from-yellow-300 to-red-500 rounded-full blur-md z-0"></div>
       
       {/* Horizon Line */}
       <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500 to-transparent z-10 box-shadow-[0_0_20px_#3b82f6]"></div>

       {/* Moving Grid */}
       <div className="absolute bottom-0 w-[200%] h-[50%] bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:40px_40px] [transform:rotateX(60deg)_translateY(-100px)] origin-bottom animate-grid-retro opacity-30"></div>
       
       {/* Content Overlay */}
       <div className="relative z-20 text-center mt-32">
          <h2 className="text-6xl font-black italic text-transparent bg-clip-text bg-gradient-to-b from-white to-white/0 uppercase tracking-tighter" style={{ WebkitTextStroke: "1px white" }}>
             Cyber<br/>Grid
          </h2>
       </div>
    </div>
  );
};

// --- 4. DOT MATRIX REVEAL (Interactive) ---
const DotMatrix = () => {
  // Creating a 20x10 grid of dots
  const dots = Array.from({ length: 120 });
  
  return (
    <div className="grid grid-cols-12 gap-4 p-8 bg-zinc-900 rounded-3xl border border-white/5 w-full">
       {dots.map((_, i) => (
          <motion.div
             key={i}
             initial={{ opacity: 0.2, scale: 1 }}
             whileHover={{ opacity: 1, scale: 1.5, backgroundColor: "#3b82f6" }}
             transition={{ duration: 0.2 }}
             className="w-2 h-2 bg-zinc-600 rounded-full mx-auto cursor-crosshair"
          />
       ))}
    </div>
  );
};

// --- MAIN PAGE ---
const GridsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-orange-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Grids & <span className="text-zinc-600">Layouts.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Structural components for organizing content. Includes mouse-tracking borders, bento dashboards, and 3D planes.
           </p>
        </div>

        <div className="flex flex-col gap-24">

          {/* 1. MAGIC BORDER GRID */}
          <Section title="01 — Magic Border (Mouse Tracking)">
             <MagicGrid />
             <p className="text-center text-zinc-500 text-xs mt-4">
                The borders light up based on cursor position using <code>useMotionTemplate</code>.
             </p>
          </Section>

          {/* 2. ULTIMATE BENTO */}
          <Section title="02 — Ultimate Bento Dashboard">
             <UltimateBento />
          </Section>

          {/* 3. RETRO PERSPECTIVE */}
          <Section title="03 — Retro 3D Plane">
             <RetroPlane />
          </Section>

          {/* 4. DOT MATRIX */}
          <Section title="04 — Interactive Dot Matrix">
             <DotMatrix />
          </Section>

        </div>
      </div>

      <style jsx>{`
         @keyframes grid-retro {
            0% { transform: rotateX(60deg) translateY(0); }
            100% { transform: rotateX(60deg) translateY(40px); }
         }
         .animate-grid-retro {
            animation: grid-retro 1s linear infinite;
         }
         @keyframes shine {
            100% { transform: translateX(100%); }
         }
         .animate-shine {
            animation: shine 3s infinite;
         }
         .perspective-1000 {
            perspective: 1000px;
         }
      `}</style>
    </div>
  );
};

export default GridsDemo;