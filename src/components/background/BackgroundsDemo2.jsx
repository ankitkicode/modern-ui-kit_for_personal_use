import React, { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { 
  Layers, Sparkles, Grid, Aperture, Disc, Command, Cpu, Globe, 
  Maximize, Code, Zap, Radio, Waves, Box, Mountain, CloudRain,
  Activity, Monitor
} from "lucide-react";

// --- HELPERS ---
const BackgroundContainer = ({ title, icon: Icon, children, className = "bg-zinc-950" }) => (
  <div className={`relative h-[70vh] w-full rounded-[2rem] border border-white/10 overflow-hidden group ${className}`}>
    <div className="absolute inset-0 z-0">{children}</div>
    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center pointer-events-none select-none p-6 text-center">
        <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 shadow-2xl flex items-center gap-2">
            <Icon size={12} className="text-zinc-400" />
            <span className="text-white font-bold text-xs uppercase tracking-widest">{title}</span>
        </div>
    </div>
  </div>
);

// --- 1. MOVING DOT GRID ---
const DotGridBackground = () => (
  <div className="h-full w-full relative bg-[#0a0a0a]">
    <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:20px_20px] opacity-50" style={{ maskImage: 'radial-gradient(ellipse at center, black 40%, transparent 100%)' }}>
      <motion.div className="absolute inset-0" animate={{ backgroundPosition: ["0px 0px", "20px 20px"] }} transition={{ duration: 2, repeat: Infinity, ease: "linear" }} style={{ backgroundImage: 'radial-gradient(#ffffff33 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
    </div>
  </div>
);

// --- 2. AURORA GRADIENT BEAMS ---
const AuroraBackground = () => (
    <div className="h-full w-full relative bg-black overflow-hidden">
        <motion.div className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] opacity-30 blur-[80px]" animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} style={{ background: 'conic-gradient(from 0deg at 50% 50%, #FF0080, #7928CA, #FF4D4D, #F9CB28, #FF0080)' }} />
        <div className="absolute inset-0 bg-black/50"></div>
    </div>
);

// --- 3. GLOWING GRID BEAMS ---
const GridBeamsBackground = () => (
  <div className="h-full w-full relative bg-[#050505] overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]" style={{ maskImage: 'radial-gradient(ellipse at center, black 50%, transparent 100%)' }} />
      <motion.div className="absolute inset-0 opacity-30" style={{ background: 'conic-gradient(from 180deg at 50% 50%, transparent 0deg, rgba(16, 185, 129, 0.5) 180deg, transparent 360deg)', maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 70%)' }} animate={{ rotate: 360 }} transition={{ duration: 10, repeat: Infinity, ease: "linear" }} />
  </div>
);

// --- 4. RETRO NOISE & GRAIN ---
const NoiseBackground = () => (
    <div className="h-full w-full relative bg-zinc-900 overflow-hidden">
        <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay pointer-events-none z-20" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-purple-900/30 via-black to-indigo-900/30"></div>
    </div>
);

// --- 5. MOUSE FOLLOWING SPOTLIGHT ---
const SpotlightBackground = () => {
    const divRef = useRef(null);
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = ({ clientX, clientY, currentTarget }) => {
        let { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    };

    return (
        <div ref={divRef} onMouseMove={handleMouseMove} className="h-full w-full relative bg-black overflow-hidden group">
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff1a_1px,transparent_1px)] [background-size:16px_16px] opacity-50" />
            <motion.div className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ background: useMotionTemplate`radial-gradient(400px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.1), transparent 80%)` }} />
        </div>
    );
};

// --- 6. MOVING STRIPES ---
const StripesBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden">
        <motion.div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000, #000 10px, #fff 10px, #fff 20px)', backgroundSize: '28px 28px' }} animate={{ backgroundPosition: ["0px 0px", "28px 28px"] }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black"></div>
    </div>
);

// --- 7. PARTICLES ---
const ParticlesBackground = () => {
    return (
        <div className="h-full w-full relative bg-[#080808] overflow-hidden">
            {Array.from({ length: 20 }).map((_, i) => (
                <motion.div key={i} className="absolute bg-white rounded-full opacity-40" style={{ width: Math.random() * 3 + 1 + "px", height: Math.random() * 3 + 1 + "px", left: Math.random() * 100 + "%", top: Math.random() * 100 + "%" }} animate={{ y: [0, Math.random() * -100 - 50], opacity: [0, 0.8, 0] }} transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }} />
            ))}
        </div>
    );
};

// --- 8. CIRCUIT BOARD ---
const CircuitBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-20" xmlns="http://www.w3.org/2000/svg"><pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse"><path d="M0 10 H 20 V 30 H 40 V 10 H 60 V 50 H 80 V 10 H 100" fill="none" stroke="currentColor" strokeWidth="1" className="text-emerald-500" /><path d="M10 0 V 20 H 30 V 0 H 50 V 40 H 70 V 0 H 90 V 20" fill="none" stroke="currentColor" strokeWidth="1" className="text-emerald-500" /><circle cx="20" cy="30" r="2" fill="currentColor" className="text-emerald-500" /><circle cx="60" cy="50" r="2" fill="currentColor" className="text-emerald-500" /></pattern><rect x="0" y="0" width="100%" height="100%" fill="url(#circuit)"></rect></svg>
        {[...Array(3)].map((_,i) => (<motion.div key={i} className="absolute w-1 h-1 bg-emerald-400 rounded-full box-shadow-[0_0_10px_#10b981]" style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%` }} animate={{ opacity: [0, 1, 0], scale: [1, 2, 1] }} transition={{ duration: 2, repeat: Infinity, delay: Math.random()*2 }} />))}
        <div className="absolute inset-0 bg-radial-gradient(circle at center, transparent 30%, black 100%)"></div>
    </div>
);

// --- 9. MATRIX RAIN ---
const MatrixBackground = () => {
    return (
        <div className="h-full w-full relative bg-black overflow-hidden font-mono text-green-500 text-[10px] opacity-30">
            {Array.from({ length: 15 }).map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute top-0 flex flex-col leading-none"
                    style={{ left: `${i * 7}%`, writingMode: 'vertical-rl' }}
                    animate={{ y: ["-100%", "100%"] }}
                    transition={{ duration: Math.random() * 2 + 2, repeat: Infinity, ease: "linear", delay: Math.random() * 2 }}
                >
                    {"0101010101"}
                </motion.div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
        </div>
    );
};

// --- 10. RETRO SYNTHWAVE GRID ---
const RetroGridBackground = () => (
    <div className="h-full w-full relative bg-[#0f0518] overflow-hidden perspective-[500px]">
        <motion.div 
            className="absolute inset-0 origin-bottom"
            style={{ 
                transform: 'rotateX(60deg)',
                backgroundImage: 'linear-gradient(to right, rgba(236, 72, 153, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(236, 72, 153, 0.5) 1px, transparent 1px)',
                backgroundSize: '40px 40px',
                height: '200%',
                width: '100%'
            }}
            animate={{ backgroundPosition: ["0px 0px", "0px 40px"] }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0518] via-transparent to-transparent"></div>
        <div className="absolute top-0 w-full h-1/2 bg-gradient-to-b from-[#0f0518] to-transparent"></div>
    </div>
);

// --- 11. HYPNOTIC WAVES ---
const WavesBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden flex flex-col justify-center opacity-30">
        {[...Array(5)].map((_, i) => (
            <motion.div
                key={i}
                className="w-[200%] h-12 border-t border-b border-indigo-500/30 rounded-[100%]"
                style={{ marginLeft: '-50%' }}
                animate={{ rotate: [i % 2 === 0 ? 2 : -2, i % 2 === 0 ? -2 : 2] }}
                transition={{ duration: 4, repeat: Infinity, repeatType: "mirror", delay: i * 0.2 }}
            />
        ))}
    </div>
);

// --- 12. RADAR SCAN ---
const RadarBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,black_100%)] z-10"></div>
        <div className="w-[500px] h-[500px] border border-emerald-900/50 rounded-full absolute flex items-center justify-center">
             <div className="w-[350px] h-[350px] border border-emerald-900/50 rounded-full absolute"></div>
             <div className="w-[200px] h-[200px] border border-emerald-900/50 rounded-full absolute"></div>
        </div>
        <motion.div 
            className="absolute w-[500px] h-[500px] bg-gradient-to-t from-emerald-500/20 to-transparent rounded-full z-0 origin-center"
            style={{ maskImage: 'conic-gradient(from 0deg, transparent 0deg, black 360deg)' }}
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
    </div>
);

// --- 13. LIQUID FLUID (Mesh) ---
const LiquidBackground = () => (
    <div className="h-full w-full relative bg-white overflow-hidden filter blur-[40px]">
        <motion.div className="absolute top-0 left-0 w-full h-full bg-blue-400 opacity-60 mix-blend-multiply rounded-full" animate={{ x: [0, 50, 0], y: [0, 30, 0] }} transition={{ duration: 5, repeat: Infinity }} />
        <motion.div className="absolute top-0 right-0 w-full h-full bg-pink-400 opacity-60 mix-blend-multiply rounded-full" animate={{ x: [0, -50, 0], y: [0, 40, 0] }} transition={{ duration: 6, repeat: Infinity }} />
        <motion.div className="absolute -bottom-20 left-20 w-full h-full bg-yellow-400 opacity-60 mix-blend-multiply rounded-full" animate={{ x: [0, 30, 0], y: [0, -50, 0] }} transition={{ duration: 7, repeat: Infinity }} />
        <div className="absolute inset-0 bg-white/20 z-10"></div>
    </div>
);

// --- 14. HEXAGON PULSE ---
const HexBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden">
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg"><pattern id="hex" width="24" height="42" patternUnits="userSpaceOnUse" patternTransform="scale(2)"><path d="M12 0L24 7V21L12 28L0 21V7L12 0Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-white" /></pattern><rect width="100%" height="100%" fill="url(#hex)" /></svg>
        <motion.div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500 opacity-20" animate={{ scale: [1, 1.5, 1], opacity: [0.1, 0.3, 0.1] }} transition={{ duration: 3, repeat: Infinity }}>
             <svg width="100" height="116" viewBox="0 0 24 28" fill="currentColor"><path d="M12 0L24 7V21L12 28L0 21V7L12 0Z"/></svg>
        </motion.div>
    </div>
);

// --- 15. SHOOTING STARS ---
const ShootingStarsBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden">
        {Array.from({ length: 6 }).map((_, i) => (
            <motion.div 
                key={i}
                className="absolute h-px bg-gradient-to-r from-transparent via-white to-transparent"
                style={{ width: '100px', top: `${Math.random() * 100}%`, left: '-100px', rotate: '45deg' }}
                animate={{ x: ['0vw', '120vw'], y: ['0vh', '120vh'], opacity: [0, 1, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: Math.random() * 3, ease: "easeIn" }}
            />
        ))}
         <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.1),transparent_70%)]"></div>
    </div>
);

// --- 16. BOKEH BLUR ---
const BokehBackground = () => (
    <div className="h-full w-full relative bg-[#050505] overflow-hidden">
        {Array.from({ length: 8 }).map((_, i) => (
            <motion.div 
                key={i}
                className="absolute rounded-full bg-white opacity-5 mix-blend-overlay"
                style={{ 
                    width: Math.random() * 100 + 50 + 'px', 
                    height: Math.random() * 100 + 50 + 'px', 
                    left: Math.random() * 100 + '%', 
                    top: Math.random() * 100 + '%' 
                }}
                animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }}
                transition={{ duration: Math.random() * 3 + 3, repeat: Infinity }}
            />
        ))}
    </div>
);

// --- 17. WARP SPEED ---
const WarpBackground = () => {
    return (
        <div className="h-full w-full relative bg-black overflow-hidden perspective-[500px]">
            {Array.from({ length: 30 }).map((_, i) => (
                <motion.div key={i} className="absolute bg-white rounded-full" style={{ width: '2px', height: '2px', left: '50%', top: '50%' }} animate={{ x: [Math.random() * 400 - 200, (Math.random() * 800 - 400) * 3], y: [Math.random() * 400 - 200, (Math.random() * 800 - 400) * 3], z: [0, 500], opacity: [0, 1, 0], scale: [0.5, 3] }} transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: Math.random() * 2 }} />
            ))}
        </div>
    );
};

// --- 18. FLICKER GRID ---
const FlickerGridBackground = () => (
    <div className="h-full w-full relative bg-black grid grid-cols-12 grid-rows-6 gap-px border border-white/5">
        {Array.from({ length: 72 }).map((_, i) => (
            <motion.div 
                key={i} 
                className="bg-white/5"
                animate={{ opacity: [0.05, 0.2, 0.05] }}
                transition={{ duration: Math.random() * 2 + 1, repeat: Infinity, delay: Math.random() * 5 }}
            />
        ))}
    </div>
);

// --- 19. ISO CUBES PATTERN ---
const IsoBackground = () => (
    <div className="h-full w-full relative bg-zinc-950 overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
        <motion.div 
            className="absolute inset-0 opacity-20"
            style={{ 
                backgroundImage: 'linear-gradient(30deg, #444 1px, transparent 1px), linear-gradient(150deg, #444 1px, transparent 1px)', 
                backgroundSize: '40px 40px' 
            }}
            animate={{ backgroundPosition: ["0px 0px", "0px 40px"] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        />
    </div>
);

// --- 20. GRADIENT ORBS ---
const OrbBackground = () => (
  <div className="h-full w-full relative bg-zinc-950 overflow-hidden backdrop-blur-3xl">
      <motion.div className="absolute top-0 -left-20 w-64 h-64 bg-purple-600 rounded-full mix-blend-multiply filter blur-2xl opacity-30" animate={{ x: [0, 50, 0], y: [0, 30, 0], scale: [1, 1.2, 1] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute bottom-0 -right-20 w-64 h-64 bg-blue-600 rounded-full mix-blend-multiply filter blur-2xl opacity-30" animate={{ x: [0, -50, 0], y: [0, -30, 0], scale: [1, 1.3, 1] }} transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 1 }} />
      <motion.div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-emerald-600 rounded-full mix-blend-multiply filter blur-2xl opacity-20" animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }} />
  </div>
);

// --- MAIN PAGE ---
const BackgroundsDemo2 = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-fuchsia-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Animated <span className="text-zinc-600">Backgrounds.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Depth, motion, and texture to bring empty spaces to life.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-6">
           <BackgroundContainer title="Moving Dots" icon={Grid}><DotGridBackground /></BackgroundContainer>
           <BackgroundContainer title="Aurora" icon={Layers}><AuroraBackground /></BackgroundContainer>
           <BackgroundContainer title="Grid Beams" icon={Aperture}><GridBeamsBackground /></BackgroundContainer>
           <BackgroundContainer title="Retro Noise" icon={Disc}><NoiseBackground /></BackgroundContainer>
           <BackgroundContainer title="Spotlight" icon={Maximize}><SpotlightBackground /></BackgroundContainer>
           <BackgroundContainer title="Stripes" icon={Command}><StripesBackground /></BackgroundContainer>
           <BackgroundContainer title="Particles" icon={Sparkles}><ParticlesBackground /></BackgroundContainer>
           <BackgroundContainer title="Circuit" icon={Cpu}><CircuitBackground /></BackgroundContainer>
           <BackgroundContainer title="Matrix Rain" icon={Code}><MatrixBackground /></BackgroundContainer>
           <BackgroundContainer title="Synthwave" icon={Mountain}><RetroGridBackground /></BackgroundContainer>
           <BackgroundContainer title="Hypnotic" icon={Waves}><WavesBackground /></BackgroundContainer>
           <BackgroundContainer title="Radar Scan" icon={Radio}><RadarBackground /></BackgroundContainer>
           <BackgroundContainer title="Liquid Fluid" icon={Activity}><LiquidBackground /></BackgroundContainer>
           <BackgroundContainer title="Hex Pulse" icon={Box}><HexBackground /></BackgroundContainer>
           <BackgroundContainer title="Shooting Stars" icon={Sparkles}><ShootingStarsBackground /></BackgroundContainer>
           <BackgroundContainer title="Bokeh Blur" icon={CloudRain}><BokehBackground /></BackgroundContainer>
           <BackgroundContainer title="Warp Speed" icon={Globe}><WarpBackground /></BackgroundContainer>
           <BackgroundContainer title="Flicker Grid" icon={Grid}><FlickerGridBackground /></BackgroundContainer>
           <BackgroundContainer title="Isometric" icon={Box}><IsoBackground /></BackgroundContainer>
           <BackgroundContainer title="Orbs" icon={Layers}><OrbBackground /></BackgroundContainer>
        </div>
      </div>
    </div>
  );
};

export default BackgroundsDemo2;