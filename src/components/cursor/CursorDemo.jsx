import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate, AnimatePresence } from "framer-motion";
import { 
  MousePointer2, Move, Zap, Search, Eye, 
  Sparkles, Magnet, Layers, Image as ImageIcon,
  ArrowUpRight, Circle, Aperture, Video, Box, 
  Type, Grid, Activity, Play
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <MousePointer2 size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4 relative z-10">
      {children}
    </div>
  </div>
);

// --- 1. SPOTLIGHT CARD ---
const SpotlightCard = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const handleMouseMove = ({ clientX, clientY, currentTarget }) => {
    let { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };
  return (
    <div onMouseMove={handleMouseMove} className="group relative w-full max-w-sm bg-zinc-900 rounded-2xl border border-white/10 p-6 overflow-hidden">
      <motion.div className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300" style={{ background: useMotionTemplate`radial-gradient(650px circle at ${mouseX}px ${mouseY}px, rgba(255,255,255,0.15), transparent 80%)` }} />
      <div className="relative"><Zap size={24} className="text-white mb-4" /><h3 className="text-lg font-bold text-white mb-2">Spotlight Effect</h3><p className="text-zinc-400 text-sm">Hover over this card to reveal the gradient border following your cursor.</p></div>
    </div>
  );
};

// --- 2. MAGNETIC BUTTON ---
const MagneticButton = () => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });
  const handleMouseMove = (e) => {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set(e.clientX - left - width / 2);
    y.set(e.clientY - top - height / 2);
  };
  return (
    <motion.button ref={ref} onMouseMove={handleMouseMove} onMouseLeave={() => { x.set(0); y.set(0); }} style={{ x: mouseX, y: mouseY }} className="relative px-8 py-4 rounded-full bg-white text-black font-bold text-lg flex items-center gap-2 group">
      <span className="relative z-10 flex items-center gap-2">Magnetic <Magnet size={18} /></span>
      <motion.div className="absolute inset-0 bg-zinc-200 rounded-full -z-0 scale-0 group-hover:scale-100 transition-transform origin-center duration-300" />
    </motion.button>
  );
};

// --- 3. TEXT MASK (Flashlight) ---
const TextMask = () => {
  const containerRef = useRef(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const { left, top } = containerRef.current.getBoundingClientRect();
    setMousePosition({ x: e.clientX - left, y: e.clientY - top });
  };
  return (
    <div ref={containerRef} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onMouseMove={handleMouseMove} className="relative w-full h-40 bg-black flex items-center justify-center overflow-hidden cursor-none rounded-xl border border-white/10">
      <div className="absolute inset-0 flex items-center justify-center"><p className="text-4xl font-black text-zinc-800 uppercase tracking-widest text-center px-8">Hidden<br/>Reality</p></div>
      <motion.div className="absolute inset-0 bg-white flex items-center justify-center pointer-events-none" animate={{ WebkitMaskPosition: `${mousePosition.x - 75}px ${mousePosition.y - 75}px` }} transition={{ type: "tween", ease: "backOut", duration: 0.1 }} style={{ WebkitMaskImage: "radial-gradient(circle, black 50%, transparent 100%)", WebkitMaskSize: "150px", WebkitMaskRepeat: "no-repeat", opacity: hovered ? 1 : 0 }}>
         <p className="text-4xl font-black text-black uppercase tracking-widest text-center px-8">Hidden<br/>Reality</p>
      </motion.div>
    </div>
  );
};

// --- 4. TILT CARD ---
const TiltCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);
  return (
    <div style={{ perspective: 1000 }}>
      <motion.div style={{ x, y, rotateX, rotateY, z: 100 }} drag dragElastic={0.16} dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }} whileTap={{ cursor: "grabbing" }} className="w-48 h-64 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-2xl flex flex-col items-center justify-center cursor-grab relative">
        <Move size={32} className="text-white mb-2" /><span className="text-white font-bold">Drag Me</span>
      </motion.div>
    </div>
  );
};

// --- 5. IMAGE REVEAL LIST ---
const ImageRevealList = () => {
  const [activeImg, setActiveImg] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const listRef = useRef(null);
  const handleMouseMove = (e) => {
    if (!listRef.current) return;
    const { left, top } = listRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - left, y: e.clientY - top });
  };
  return (
    <div ref={listRef} onMouseMove={handleMouseMove} className="w-full relative py-4">
      <div className="space-y-2 relative z-10">
        {[{ title: "Neon Tokyo", img: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=300" }, { title: "Cyber Punk", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300" }, { title: "Retro Wave", img: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?q=80&w=300" }].map((item, i) => (
          <div key={i} onMouseEnter={() => setActiveImg(item.img)} onMouseLeave={() => setActiveImg(null)} className="p-4 border-b border-white/10 flex justify-between items-center group cursor-pointer">
            <span className="text-lg font-bold text-zinc-400 group-hover:text-white group-hover:translate-x-4 transition-all duration-300">{item.title}</span><ArrowUpRight className="text-zinc-600 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all" />
          </div>
        ))}
      </div>
      <motion.img src={activeImg} className="absolute w-48 h-32 object-cover rounded-lg pointer-events-none z-0 border-2 border-white/20" style={{ top: 0, left: 0 }} animate={{ x: mousePos.x + 20, y: mousePos.y - 60, opacity: activeImg ? 1 : 0, scale: activeImg ? 1 : 0.8, rotate: mousePos.x * 0.05 }} transition={{ type: "spring", stiffness: 150, damping: 15 }} />
    </div>
  );
};

// --- 6. GLARE CARD ---
const GlareCard = () => {
    const cardRef = useRef(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [0, 200], [10, -10]);
    const rotateY = useTransform(x, [0, 300], [-10, 10]);
    function handleMouse(event) { const rect = cardRef.current.getBoundingClientRect(); x.set(event.clientX - rect.left); y.set(event.clientY - rect.top); }
    return (
        <div className="perspective-[1000px]">
            <motion.div ref={cardRef} onMouseMove={handleMouse} style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className="relative w-64 h-40 bg-black rounded-xl border border-white/10 overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-zinc-900 flex flex-col items-center justify-center p-6 text-center"><Sparkles className="text-yellow-500 mb-2" /><h3 className="text-white font-bold">Holo Card</h3><p className="text-zinc-500 text-xs mt-1">Move cursor to see glare</p></div>
                <motion.div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 mix-blend-overlay" style={{ background: useMotionTemplate`linear-gradient(115deg, transparent 0%, rgba(255, 255, 255, 0.3) ${x}px, transparent 100%)` }} />
            </motion.div>
        </div>
    );
};

// --- 7. MAGNIFIER ---
const Magnifier = () => {
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const [hovering, setHovering] = useState(false);
    const imgUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400";
    const handleMouseMove = (e) => { const { left, top, width, height } = e.currentTarget.getBoundingClientRect(); setPos({ x: ((e.clientX - left) / width) * 100, y: ((e.clientY - top) / height) * 100 }); };
    return (
        <div className="relative w-48 h-48 rounded-full overflow-hidden border-4 border-zinc-800 cursor-none" onMouseEnter={() => setHovering(true)} onMouseLeave={() => setHovering(false)} onMouseMove={handleMouseMove}>
            <img src={imgUrl} className="w-full h-full object-cover grayscale blur-[2px]" />
            {hovering && <div className="absolute w-20 h-20 border-2 border-white rounded-full shadow-2xl pointer-events-none" style={{ left: `calc(${pos.x}% - 40px)`, top: `calc(${pos.y}% - 40px)`, backgroundImage: `url(${imgUrl})`, backgroundPosition: `${pos.x}% ${pos.y}%`, backgroundSize: '300%' }} />}
        </div>
    );
};

// --- 8. RIPPLE BUTTON ---
const RippleButton = () => (
    <button className="relative overflow-hidden px-8 py-3 bg-blue-600 text-white font-bold rounded-lg shadow-lg group">
        <span className="relative z-10">Click Me</span>
        <div className="absolute inset-0 rounded-lg overflow-hidden"><div className="absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent to-white opacity-20 group-hover:animate-shine" /></div>
        <style jsx>{` @keyframes shine { 100% { left: 125%; } } .group-hover\:animate-shine { animation: shine 0.75s; } `}</style>
    </button>
);

// --- 9. PIXEL TRAIL ---
const PixelTrail = () => (
    <div className="grid grid-cols-5 gap-1 w-fit">
        {[...Array(25)].map((_, i) => <div key={i} className="w-8 h-8 bg-zinc-800 rounded-sm hover:bg-emerald-500 hover:scale-90 transition-all duration-300 ease-out cursor-crosshair"></div>)}
    </div>
);

// --- 10. BLEND CURSOR ---
const BlendCursorDemo = () => (
    <div className="relative w-full h-32 bg-white flex items-center justify-center cursor-none group overflow-hidden rounded-xl">
         <h3 className="text-4xl font-black text-black z-10">INVERT</h3>
         <div className="absolute inset-0 flex items-center justify-center"><motion.div className="w-12 h-12 bg-white rounded-full mix-blend-difference pointer-events-none" animate={{ x: [-50, 50, -50] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} /></div>
    </div>
);

// --- 11. MAGNETIC TEXT ---
const MagneticText = () => {
   const ref = useRef(null);
   const x = useMotionValue(0);
   const y = useMotionValue(0);
   const handleMouseMove = (e) => { const { left, top, width, height } = ref.current.getBoundingClientRect(); x.set((e.clientX - (left + width / 2)) * 0.5); y.set((e.clientY - (top + height / 2)) * 0.5); };
   return (
      <div onMouseMove={handleMouseMove} onMouseLeave={() => { x.set(0); y.set(0); }} ref={ref} className="p-8 cursor-pointer">
         <motion.h2 style={{ x, y }} transition={{ type: "spring", stiffness: 150, damping: 15 }} className="text-4xl font-black text-white hover:text-pink-500 transition-colors">HOVER</motion.h2>
      </div>
   );
};

// --- 12. FLUID CANVAS ---
const FluidCanvas = () => (
    <div className="w-full h-40 bg-black rounded-2xl overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 opacity-20 blur-[60px] group-hover:opacity-40 transition-opacity"></div>
        <div className="absolute inset-0 flex items-center justify-center"><p className="text-white font-bold opacity-50 group-hover:opacity-100 transition-opacity">Hover for Aura</p></div>
        <motion.div className="absolute w-32 h-32 bg-blue-500 rounded-full blur-[40px] opacity-60" animate={{ x: [0, 100, -50, 0], y: [0, -50, 50, 0] }} transition={{ duration: 5, repeat: Infinity }} />
        <motion.div className="absolute right-0 w-32 h-32 bg-purple-500 rounded-full blur-[40px] opacity-60" animate={{ x: [0, -100, 50, 0], y: [0, 50, -50, 0] }} transition={{ duration: 7, repeat: Infinity }} />
    </div>
);

// --- 13. SQUISHY CURSOR (Rubber) ---
const SquishyCursor = () => {
   const [hovered, setHovered] = useState(false);
   return (
      <div className="relative w-full h-32 bg-zinc-900 rounded-xl flex items-center justify-center cursor-none overflow-hidden" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
         <span className="text-zinc-500 text-sm">Hover me</span>
         {hovered && (
            <motion.div 
               className="absolute w-8 h-8 border-2 border-white rounded-full pointer-events-none"
               initial={{ scale: 0 }}
               animate={{ scale: [1, 1.5, 0.8, 1], rotate: [0, 90, 0] }}
               transition={{ duration: 0.5, repeat: Infinity, repeatType: "mirror" }}
            />
         )}
      </div>
   );
};

// --- 14. VIDEO MASK REVEAL ---
const VideoMask = () => {
   const [pos, setPos] = useState({ x: 0, y: 0 });
   const ref = useRef(null);
   const handleMove = (e) => {
      const rect = ref.current.getBoundingClientRect();
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
   };
   return (
      <div ref={ref} onMouseMove={handleMove} className="relative w-full h-40 bg-black rounded-xl overflow-hidden cursor-none flex items-center justify-center group">
         <h3 className="text-4xl font-black text-zinc-800 uppercase z-0">Video</h3>
         <motion.div 
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ 
               background: "url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExODg3YnB6YjR6YjR6YjR6YjR6YjR6YjR6YjR6YjR6YjR6/3o7TKSjRrfIPjeiVyM/giphy.gif')",
               backgroundSize: "cover",
               WebkitMaskImage: `radial-gradient(circle at ${pos.x}px ${pos.y}px, black 20%, transparent 50%)`
            }}
         />
      </div>
   );
};

// --- 15. TRAILING GOO (SVG Filter) ---
const GooTrail = () => {
   const trails = Array.from({ length: 5 });
   return (
      <div className="w-full h-32 bg-black rounded-xl relative overflow-hidden filter url('#goo')">
         <svg style={{ position: 'absolute', width: 0, height: 0 }}>
            <filter id="goo"><feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" /><feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" /><feComposite in="SourceGraphic" in2="goo" operator="atop"/></filter>
         </svg>
         <div className="absolute inset-0 flex items-center justify-center text-zinc-500">Move Cursor</div>
         {trails.map((_, i) => (
            <motion.div 
               key={i}
               className="absolute w-8 h-8 bg-emerald-500 rounded-full opacity-80"
               animate={{ x: [0, Math.random()*200, 0], y: [0, Math.random()*100, 0] }}
               transition={{ duration: 2 + i, repeat: Infinity, ease: "easeInOut" }}
            />
         ))}
      </div>
   );
};

// --- 16. TEXT DISTORTION (Skew) ---
const TextDistort = () => {
   return (
      <div className="group cursor-pointer">
         <div className="overflow-hidden h-8">
            <motion.div className="flex flex-col group-hover:-translate-y-8 transition-transform duration-300 ease-[cubic-bezier(0.76,0,0.24,1)]">
               <span className="text-2xl font-black text-white uppercase">Menu</span>
               <span className="text-2xl font-black text-emerald-500 uppercase skew-y-6">Menu</span>
            </motion.div>
         </div>
      </div>
   );
};

// --- 17. INTERACTIVE MESH (Grid) ---
const InteractiveMesh = () => {
   const [hovered, setHovered] = useState(null);
   return (
      <div className="grid grid-cols-6 gap-1 w-fit">
         {[...Array(24)].map((_, i) => (
            <motion.div 
               key={i}
               onMouseEnter={() => setHovered(i)}
               onMouseLeave={() => setHovered(null)}
               animate={{ scale: hovered === i ? 0.8 : 1, borderRadius: hovered === i ? "50%" : "20%" }}
               className="w-6 h-6 bg-zinc-800 transition-colors hover:bg-white"
            />
         ))}
      </div>
   );
};

// --- 18. HOVER DISTORTION IMAGE ---
const HoverDistort = () => {
   return (
      <div className="relative w-48 h-32 rounded-xl overflow-hidden group cursor-pointer">
         <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=300" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
         <div className="absolute inset-0 bg-emerald-500 mix-blend-multiply opacity-0 group-hover:opacity-60 transition-opacity duration-300"></div>
         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <span className="text-white font-bold text-lg tracking-widest">VIEW</span>
         </div>
      </div>
   );
};

// --- 19. FOLLOWER TAG ---
const FollowerTag = () => {
   const [pos, setPos] = useState({ x: 0, y: 0 });
   const ref = useRef(null);
   const handleMove = (e) => {
      const rect = ref.current.getBoundingClientRect();
      setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
   };
   return (
      <div ref={ref} onMouseMove={handleMove} className="relative w-full h-40 bg-zinc-900 rounded-xl overflow-hidden group cursor-none">
         <div className="absolute inset-0 flex items-center justify-center text-zinc-500">Hover Area</div>
         <div 
            className="absolute bg-white text-black text-xs font-bold px-3 py-1 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: pos.x + 10, top: pos.y + 10 }}
         >
            View Project
         </div>
      </div>
   );
};

// --- 20. SCROLL PROGRESS CIRCLE ---
const ScrollProgress = () => {
   return (
      <div className="relative w-12 h-12 flex items-center justify-center group cursor-pointer">
         <svg className="w-full h-full -rotate-90">
            <circle cx="24" cy="24" r="20" stroke="#333" strokeWidth="4" fill="transparent" />
            <motion.circle 
               cx="24" cy="24" r="20" 
               stroke="#fff" strokeWidth="4" fill="transparent" strokeDasharray="126"
               animate={{ strokeDashoffset: [126, 0] }}
               transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
         </svg>
         <ArrowUpRight size={16} className="absolute text-white" />
      </div>
   );
};

// --- MAIN PAGE ---
const CursorDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Cursor <span className="text-zinc-600">& Mouse FX.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Interactive elements that react to movement. Magnetic, masking, and trails.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Spotlight Card"><SpotlightCard /></Section>
           <Section title="02 — Magnetic Button"><MagneticButton /></Section>
           <Section title="03 — Text Mask (Flashlight)" className="lg:col-span-2"><TextMask /></Section>
           <Section title="04 — Tilt Card (3D)"><TiltCard /></Section>
           <Section title="05 — Image Reveal List" className="lg:col-span-2"><ImageRevealList /></Section>
           <Section title="06 — Glare Card"><GlareCard /></Section>
           <Section title="07 — Magnifying Glass"><Magnifier /></Section>
           <Section title="08 — Ripple Button"><RippleButton /></Section>
           <Section title="09 — Pixel Trail"><PixelTrail /></Section>
           <Section title="10 — Blend Mode Cursor"><BlendCursorDemo /></Section>
           <Section title="11 — Magnetic Text"><MagneticText /></Section>
           <Section title="12 — Fluid Aura"><FluidCanvas /></Section>
           <Section title="13 — Squishy Cursor"><SquishyCursor /></Section>
           <Section title="14 — Video Mask"><VideoMask /></Section>
           <Section title="15 — Goo Trail"><GooTrail /></Section>
           <Section title="16 — Text Distort"><TextDistort /></Section>
           <Section title="17 — Interactive Mesh"><InteractiveMesh /></Section>
           <Section title="18 — Hover Distort"><HoverDistort /></Section>
           <Section title="19 — Follower Tag"><FollowerTag /></Section>
           <Section title="20 — Scroll Progress"><ScrollProgress /></Section>
        </div>
      </div>
    </div>
  );
};

export default CursorDemo;