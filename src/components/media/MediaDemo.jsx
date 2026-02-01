import React, { useState, useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring, AnimatePresence } from "framer-motion";
import { 
  Image as ImageIcon, Play, Pause, MoveHorizontal, 
  Maximize2, ExternalLink, ArrowRight, Layers, X, ZoomIn, Eye 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative overflow-hidden bg-zinc-950/50 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <ImageIcon size={14} /> {title}
    </h3>
    <div className="w-full h-full min-h-[300px] flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. BEFORE / AFTER SLIDER ---
const CompareSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);

  const handleMove = (e) => {
    if (!isDragging.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <div 
      className="w-full h-80 rounded-2xl relative overflow-hidden select-none cursor-ew-resize group"
      onMouseMove={handleMove}
      onMouseDown={() => (isDragging.current = true)}
      onMouseUp={() => (isDragging.current = false)}
      onMouseLeave={() => (isDragging.current = false)}
    >
      <div className="absolute inset-0">
         <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" alt="After" className="w-full h-full object-cover grayscale" />
         <div className="absolute top-4 right-4 bg-black/50 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white uppercase">After</div>
      </div>
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}>
         <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" alt="Before" className="w-full h-full object-cover" />
         <div className="absolute top-4 left-4 bg-black/50 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white uppercase">Before</div>
      </div>
      <div className="absolute top-0 bottom-0 w-1 bg-white z-10 cursor-ew-resize" style={{ left: `${sliderPosition}%` }}>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(0,0,0,0.5)]">
           <MoveHorizontal size={14} className="text-black" />
        </div>
      </div>
    </div>
  );
};

// --- 2. INFINITE LOGO MARQUEE ---
const LogoMarquee = () => {
  const logos = ["Stripe", "Linear", "Vercel", "OpenAI", "Raycast", "Figma", "Notion", "Prisma"];
  return (
    <div className="w-full overflow-hidden bg-black/20 border border-white/5 rounded-xl py-8 relative">
       <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#0a0a0a] to-transparent z-10"></div>
       <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#0a0a0a] to-transparent z-10"></div>
       <div className="flex w-[200%] animate-marquee">
          {[...logos, ...logos, ...logos].map((logo, i) => (
             <div key={i} className="flex-1 flex justify-center items-center min-w-[120px] opacity-50 font-bold text-xl text-zinc-400 font-mono uppercase tracking-widest">{logo}</div>
          ))}
       </div>
       <style jsx>{`@keyframes marquee { 0% { transform: translateX(0%); } 100% { transform: translateX(-50%); } } .animate-marquee { animation: marquee 20s linear infinite; }`}</style>
    </div>
  );
};

// --- 3. HOVER IMAGE REVEAL ---
const HoverReveal = () => {
  const [hoveredImg, setHoveredImg] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const listRef = useRef(null);

  const projects = [
    { name: "Nexus AI", cat: "Fintech", img: "https://images.unsplash.com/photo-1642104704074-907c0698cbd9?q=80&w=400&auto=format&fit=crop" },
    { name: "Apex Labs", cat: "Development", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=400&auto=format&fit=crop" },
    { name: "Urban Soul", cat: "E-Commerce", img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=400&auto=format&fit=crop" },
  ];

  const handleMouseMove = (e) => {
    if(!listRef.current) return;
    const rect = listRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div ref={listRef} onMouseMove={handleMouseMove} onMouseLeave={() => setHoveredImg(null)} className="w-full relative">
       <motion.div
          className="absolute z-20 pointer-events-none w-64 h-40 bg-zinc-800 rounded-lg overflow-hidden border border-white/10 shadow-2xl"
          animate={{ x: mousePos.x + 20, y: mousePos.y - 80, opacity: hoveredImg ? 1 : 0, scale: hoveredImg ? 1 : 0.8 }}
          transition={{ type: "spring", damping: 20, stiffness: 200 }}
       >
          {hoveredImg && <img src={hoveredImg} alt="Preview" className="w-full h-full object-cover" />}
       </motion.div>
       <div className="divide-y divide-white/10 border-y border-white/10">
          {projects.map((p, i) => (
             <div key={i} onMouseEnter={() => setHoveredImg(p.img)} className="py-6 flex justify-between items-center group cursor-pointer hover:px-4 transition-all duration-300">
                <h3 className="text-2xl font-bold text-zinc-400 group-hover:text-white transition-colors">{p.name}</h3>
                <span className="text-xs font-mono uppercase tracking-widest text-zinc-600 group-hover:text-emerald-500 transition-colors">{p.cat}</span>
             </div>
          ))}
       </div>
    </div>
  );
};

// --- 4. VIDEO MODAL ---
const VideoModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <>
      <div className="relative w-64 h-40 rounded-xl overflow-hidden cursor-pointer group" onClick={() => setIsOpen(true)}>
         <img src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=600&auto=format&fit=crop" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
         <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white border border-white/30 group-hover:scale-110 transition-transform"><Play size={20} fill="currentColor" /></div>
         </div>
      </div>
      <AnimatePresence>
         {isOpen && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl p-4" onClick={() => setIsOpen(false)}>
               <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                  <iframe width="100%" height="100%" src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" title="Video" frameBorder="0" allow="autoplay; encrypted-media" allowFullScreen></iframe>
                  <button className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white" onClick={() => setIsOpen(false)}><X size={20} /></button>
               </motion.div>
            </div>
         )}
      </AnimatePresence>
    </>
  );
};

// --- 5. 3D TILT CARD (Apple Style) ---
const TiltCard = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  function handleMouse(e) {
      const rect = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - rect.left - rect.width / 2);
      y.set(e.clientY - rect.top - rect.height / 2);
  }

  return (
    <motion.div 
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouse} onMouseLeave={() => { x.set(0); y.set(0); }}
      className="w-64 h-80 bg-zinc-900 rounded-xl border border-white/10 relative cursor-pointer"
    >
       <div style={{ transform: "translateZ(50px)" }} className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full mb-4 shadow-lg"></div>
          <h3 className="text-xl font-bold text-white">3D Interaction</h3>
          <p className="text-zinc-500 text-sm mt-2">Mouse tracking tilt effect with depth.</p>
       </div>
    </motion.div>
  );
};

// --- 6. MAGNIFIER LENS ---
const Magnifier = () => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [show, setShow] = useState(false);
  const imgUrl = "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=600";

  return (
    <div 
      className="relative w-full h-64 rounded-xl overflow-hidden cursor-crosshair"
      onMouseEnter={() => setShow(true)} onMouseLeave={() => setShow(false)}
      onMouseMove={(e) => {
         const rect = e.currentTarget.getBoundingClientRect();
         setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
      }}
    >
       <img src={imgUrl} className="w-full h-full object-cover" />
       {show && (
          <div 
            className="absolute w-32 h-32 rounded-full border-2 border-white/50 shadow-2xl pointer-events-none"
            style={{ 
               top: pos.y - 64, left: pos.x - 64, 
               backgroundImage: `url(${imgUrl})`,
               backgroundPosition: `${(pos.x / 400) * 100}% ${(pos.y / 256) * 100}%`, // Approx scale
               backgroundSize: "200%"
            }}
          />
       )}
    </div>
  );
};

// --- 7. MASONRY GALLERY ---
const MasonryGallery = () => {
   return (
      <div className="columns-2 md:columns-3 gap-4 space-y-4">
         {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="break-inside-avoid relative group rounded-xl overflow-hidden">
               <img src={`https://source.unsplash.com/random/300x${200 + (i % 3) * 100}?sig=${i}`} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
               <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <Maximize2 className="text-white" />
               </div>
            </div>
         ))}
      </div>
   );
};

// --- 8. GLITCH IMAGE ---
const GlitchImage = () => {
   return (
      <div className="relative w-full h-64 overflow-hidden rounded-xl group">
         <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=600" className="w-full h-full object-cover opacity-80" />
         <div className="absolute inset-0 bg-red-500 mix-blend-multiply opacity-0 group-hover:opacity-40 translate-x-1 animate-pulse"></div>
         <div className="absolute inset-0 bg-blue-500 mix-blend-multiply opacity-0 group-hover:opacity-40 -translate-x-1 animate-pulse delay-75"></div>
         <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-black text-white italic opacity-0 group-hover:opacity-100 tracking-tighter mix-blend-overlay">CYBER</span>
         </div>
      </div>
   );
};

// --- 9. SPOTLIGHT CARD ---
const SpotlightCard = () => {
   const x = useMotionValue(0);
   const y = useMotionValue(0);

   function handleMouse(e) {
      const rect = e.currentTarget.getBoundingClientRect();
      x.set(e.clientX - rect.left);
      y.set(e.clientY - rect.top);
   }

   return (
      <div onMouseMove={handleMouse} className="relative w-full h-64 bg-zinc-900 rounded-xl overflow-hidden border border-white/10 group">
         <motion.div 
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{ background: useMotionValue(0) }} // Placeholder for template
         />
         {/* Simplified radial gradient simulation via CSS for brevity in this block, normally use useMotionTemplate */}
         <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_var(--x)_var(--y),rgba(255,255,255,0.1),transparent_40%)]" style={{"--x": "50%", "--y": "50%"}}></div>
         
         <div className="relative z-10 p-8 flex flex-col justify-end h-full">
            <h3 className="text-2xl font-bold text-white">Spotlight</h3>
            <p className="text-zinc-400">Hover over this card to see the gradient follow your cursor.</p>
         </div>
      </div>
   );
};

// --- 10. EXPANDING CARD ---
const ExpandingCard = () => {
   return (
      <div className="flex gap-2 h-64 w-full">
         {[1,2,3,4].map((i) => (
            <div key={i} className="flex-1 hover:flex-[3] transition-all duration-500 bg-zinc-800 rounded-xl overflow-hidden relative group cursor-pointer border border-white/5">
               <img src={`https://source.unsplash.com/random/400x600?nature,sig=${i}`} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
               <div className="absolute bottom-4 left-4 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                  <h4 className="text-white font-bold">Nature {i}</h4>
               </div>
            </div>
         ))}
      </div>
   );
};

// --- 11. SCROLL PARALLAX ---
const ScrollParallax = () => {
   return (
      <div className="h-64 w-full overflow-hidden relative flex gap-4 bg-black rounded-xl">
         <div className="flex flex-col gap-2 animate-[scrollUp_10s_linear_infinite]">
            {[1,2,3].map(i => <img key={i} src={`https://source.unsplash.com/random/200x200?sig=${i}`} className="w-full h-32 object-cover rounded" />)}
         </div>
         <div className="flex flex-col gap-2 animate-[scrollDown_12s_linear_infinite]">
            {[4,5,6].map(i => <img key={i} src={`https://source.unsplash.com/random/200x200?sig=${i}`} className="w-full h-32 object-cover rounded" />)}
         </div>
         <style jsx>{`@keyframes scrollUp { to { transform: translateY(-50%); } } @keyframes scrollDown { from { transform: translateY(-50%); } to { transform: translateY(0); } }`}</style>
      </div>
   );
};

// --- MAIN PAGE ---
const MediaDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-pink-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Media <span className="text-zinc-600">& Gallery.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Sliders, reveals, and video components for rich media experiences.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Before / After"><CompareSlider /></Section>
           <Section title="02 — Infinite Marquee"><LogoMarquee /></Section>
           <Section title="03 — 3D Tilt Card"><TiltCard /></Section>
           <Section title="04 — Video Modal"><VideoModal /></Section>
           <Section title="05 — Magnifier Lens"><Magnifier /></Section>
           <Section title="06 — Glitch Effect"><GlitchImage /></Section>
           <Section title="07 — Expanding Cards" className="md:col-span-2"><ExpandingCard /></Section>
           <Section title="08 — Hover Reveal" className="md:col-span-2"><HoverReveal /></Section>
           <Section title="09 — Masonry Grid" className="md:col-span-3"><MasonryGallery /></Section>
           <Section title="10 — Scroll Parallax"><ScrollParallax /></Section>
        </div>
      </div>
    </div>
  );
};

export default MediaDemo;