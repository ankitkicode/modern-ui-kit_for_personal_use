import React, { useState, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, animate } from "framer-motion";
import { Cpu, Terminal, Shield, Globe, Activity, Zap, Server } from "lucide-react";

// --- VISUAL: Typing Terminal ---
const TypingTerminal = () => {
  const codeString = `> initiating_neural_link...\n> connecting_to_mainframe...\n> status: [CONNECTED]\n> latency: 12ms\n> encrypting_packet_stream...`;
  const [text, setText] = useState("");

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(codeString.slice(0, i));
      i++;
      if (i > codeString.length) i = 0; // Loop
    }, 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-[#050505] rounded-xl border border-white/10 p-4 font-mono text-xs text-green-400 overflow-hidden relative shadow-inner">
      <div className="absolute top-0 left-0 w-full h-6 bg-[#1a1a1a] border-b border-white/5 flex items-center px-2 gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
      </div>
      <div className="mt-6 whitespace-pre-wrap leading-relaxed opacity-90">
        {text}
        <span className="animate-pulse">_</span>
      </div>
      {/* Scanline */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-500/5 to-transparent bg-[length:100%_4px] animate-scan pointer-events-none"></div>
    </div>
  );
};

// --- VISUAL: Radar Map ---
const RadarMap = () => {
  return (
    <div className="w-full h-full relative overflow-hidden rounded-xl bg-[#050505] border border-white/10">
      {/* Grid Map Background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
      
      {/* Radar Sweep */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent animate-spin-slow origin-bottom-left"></div>
      
      {/* Blinking Dots (Servers) */}
      {[...Array(6)].map((_, i) => (
        <div 
            key={i}
            className="absolute w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_10px_rgba(34,211,238,0.8)]"
            style={{ 
                top: `${Math.random() * 80 + 10}%`, 
                left: `${Math.random() * 80 + 10}%`,
                animation: `ping 2s cubic-bezier(0, 0, 0.2, 1) infinite ${Math.random()}s`
            }}
        ></div>
      ))}
    </div>
  );
};

// --- VISUAL: Audio Waveform ---
const AudioWave = () => {
  return (
    <div className="w-full h-full flex items-end justify-center gap-1 pb-4">
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="w-2 bg-purple-500 rounded-t-sm"
          animate={{ height: ["20%", "80%", "20%"] }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            delay: i * 0.1,
            ease: "easeInOut"
          }}
          style={{ opacity: 0.8 }}
        />
      ))}
    </div>
  );
};

// --- REUSABLE: Magic Card with Border Beam ---
const MagicCard = ({ title, subtitle, icon: Icon, children, className = "" }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative bg-[#0a0a0a] overflow-hidden rounded-3xl border border-white/10 ${className}`}
      onMouseMove={handleMouseMove}
    >
      {/* Spotlight Effect */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 z-10"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              500px circle at ${mouseX}px ${mouseY}px,
              rgba(120, 119, 198, 0.15),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* Moving Gradient Border (The "Beam") */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
         <div className="absolute -inset-[100%] animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0_340deg,white_360deg)] opacity-20" />
      </div>
      
      {/* Inner Content Wrapper (covers the beam center) */}
      <div className="absolute inset-[1px] bg-[#030014]/90 backdrop-blur-xl rounded-[23px] z-0"></div>

      {/* Actual Content */}
      <div className="relative z-10 p-6 md:p-8 h-full flex flex-col">
        <div className="flex justify-between items-start mb-6">
           <div className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 group-hover:text-purple-400 group-hover:scale-110 transition-all duration-300">
             <Icon size={20} />
           </div>
           {/* Tech Specs */}
           <div className="font-mono text-[10px] text-slate-600 uppercase tracking-widest border border-white/5 px-2 py-1 rounded">
              Sys_Ready
           </div>
        </div>
        
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-6">{subtitle}</p>
        
        <div className="mt-auto w-full h-32 md:h-40 rounded-xl overflow-hidden border border-white/5 bg-black/20 group-hover:border-purple-500/20 transition-colors">
           {children}
        </div>
      </div>
    </div>
  );
};

const Features2 = () => {
  return (
    <section className="relative py-32 bg-[#030014] overflow-hidden px-4 md:px-8">
      
      {/* Ambient Noise Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay"></div>
      
      {/* Glowing Mesh Gradients */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-purple-900/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-20">
        
        {/* Header */}
        <div className="mb-20 md:w-2/3">
           <div className="flex items-center gap-2 mb-4">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="font-mono text-xs text-green-500 tracking-widest uppercase">System Online</span>
           </div>
           <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tight mb-6">
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-white">Engineering</span> <br/>
             the future.
           </h2>
           <p className="text-slate-400 text-lg md:text-xl max-w-xl">
             Our platform provides the building blocks for the next generation of intelligent applications.
           </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[450px]">
          
          {/* Item 1: Terminal (Wide) */}
          <MagicCard 
            title="Native Integration" 
            subtitle="Connect your existing infrastructure with a single line of code. Full support for Python, Node.js, and Go."
            icon={Terminal}
            className="md:col-span-2"
          >
            <TypingTerminal />
          </MagicCard>

          {/* Item 2: Radar */}
          <MagicCard 
            title="Global Latency" 
            subtitle="Real-time edge processing in 35+ regions worldwide. Average latency < 20ms."
            icon={Globe}
          >
            <RadarMap />
          </MagicCard>

          {/* Item 3: Audio/Processing */}
          <MagicCard 
            title="Real-time Audio" 
            subtitle="Process voice streams with zero buffering. Speech-to-text in 98 languages."
            icon={Activity}
          >
             <div className="w-full h-full flex items-center justify-center bg-[#050505] relative">
                <AudioWave />
                <div className="absolute top-2 right-2 text-[10px] font-mono text-purple-500">Processing...</div>
             </div>
          </MagicCard>

          {/* Item 4: Server/Scale (Wide) */}
          <MagicCard 
            title="Infinite Scalability" 
            subtitle="Our serverless architecture handles millions of concurrent connections without breaking a sweat."
            icon={Server}
            className="md:col-span-2"
          >
            <div className="w-full h-full bg-[#050505] relative flex items-center justify-around px-8">
               {/* Animated Server Stacks */}
               {[1, 2, 3].map((s) => (
                  <div key={s} className="w-16 h-24 border border-white/10 rounded-lg flex flex-col gap-1 p-1 bg-white/5">
                     {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-2 w-full bg-white/10 rounded-sm overflow-hidden relative">
                           {/* Random activity lights */}
                           <motion.div 
                              animate={{ opacity: [0.2, 1, 0.2] }}
                              transition={{ duration: 0.5, delay: Math.random() * 2, repeat: Infinity }}
                              className="absolute left-0 top-0 h-full w-full bg-green-500/50"
                           />
                        </div>
                     ))}
                  </div>
               ))}
               <div className="absolute inset-0 bg-gradient-to-t from-[#050505] to-transparent pointer-events-none"></div>
            </div>
          </MagicCard>

        </div>
      </div>

      <style jsx>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(300%); }
        }
        .animate-scan {
          animation: scan 3s linear infinite;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default Features2;