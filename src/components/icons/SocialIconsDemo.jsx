import React, { useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";
import { 
  Twitter, Facebook, Instagram, Linkedin, Github, 
  Youtube, Twitch, Dribbble, Figma, Share2, Globe, Mail 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Share2 size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4 flex-wrap gap-4">
      {children}
    </div>
  </div>
);

// --- 1. MAGNETIC BUTTONS (Physics) ---
const MagneticIcon = ({ icon: Icon }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  function handleMouse(e) {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct * 20);
    y.set(yPct * 20);
  }

  function reset() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div 
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      style={{ x: mouseX, y: mouseY }}
      className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white bg-black hover:bg-zinc-900 cursor-pointer transition-colors"
    >
      <Icon size={20} />
    </motion.div>
  );
};

// --- 2. NEON GLOW (Shadows) ---
const NeonIcon = ({ icon: Icon, color }) => {
  return (
    <div className="group relative">
      <div className={`absolute inset-0 bg-${color}-500 blur-[20px] opacity-0 group-hover:opacity-50 transition-opacity duration-500 rounded-full`}></div>
      <button className={`relative w-12 h-12 bg-black border border-white/10 rounded-full flex items-center justify-center text-white group-hover:border-${color}-500 transition-colors`}>
        <Icon size={20} className={`group-hover:text-${color}-500 transition-colors`} />
      </button>
    </div>
  );
};

// --- 3. LIQUID FILL (Vertical) ---
const LiquidIcon = ({ icon: Icon, color }) => {
  return (
    <div className="group relative w-12 h-12 rounded-xl overflow-hidden border border-white/10 bg-zinc-900 cursor-pointer">
      <div className={`absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-${color}-600`}></div>
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon size={20} className="text-zinc-400 group-hover:text-white transition-colors relative z-10" />
      </div>
    </div>
  );
};

// --- 4. GLASS ORB (3D Reflection) ---
const GlassOrb = ({ icon: Icon }) => {
  return (
    <div className="w-14 h-14 rounded-full bg-gradient-to-br from-white/10 to-transparent border border-white/20 backdrop-blur-md shadow-xl flex items-center justify-center group cursor-pointer hover:scale-110 transition-transform duration-300 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/20 to-transparent rounded-t-full pointer-events-none"></div>
      <Icon size={24} className="text-white drop-shadow-md group-hover:rotate-12 transition-transform" />
    </div>
  );
};

// --- 5. EXPANDABLE PILL (Text Reveal) ---
const ExpandableIcon = ({ icon: Icon, label }) => {
  return (
    <div className="group flex items-center bg-zinc-900 border border-white/10 rounded-full pl-3 pr-3 h-10 hover:pr-5 transition-all duration-300 cursor-pointer w-10 hover:w-auto overflow-hidden">
      <Icon size={18} className="text-white min-w-[18px]" />
      <span className="text-xs font-bold text-white ml-2 opacity-0 group-hover:opacity-100 whitespace-nowrap transition-opacity duration-300 delay-100">
        {label}
      </span>
    </div>
  );
};

// --- 6. GLITCH EFFECT (Layers) ---
const GlitchIcon = ({ icon: Icon }) => {
  return (
    <div className="group relative w-12 h-12 flex items-center justify-center bg-zinc-900 rounded-lg border border-white/10 cursor-pointer overflow-hidden">
      <Icon size={24} className="text-white relative z-10" />
      <Icon size={24} className="text-red-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-70 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-100" />
      <Icon size={24} className="text-blue-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-70 group-hover:-translate-x-1 group-hover:translate-y-1 transition-all duration-100" />
    </div>
  );
};

// --- 7. BORDER GRADIENT SPIN ---
const BorderSpin = ({ icon: Icon }) => {
  return (
    <div className="group relative w-12 h-12 flex items-center justify-center rounded-full bg-black cursor-pointer">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 rounded-full opacity-0 group-hover:opacity-100 blur transition duration-500 group-hover:duration-200 animate-tilt"></div>
      <div className="relative w-full h-full bg-black rounded-full flex items-center justify-center border border-white/10 group-hover:border-transparent">
        <Icon size={20} className="text-zinc-400 group-hover:text-white" />
      </div>
    </div>
  );
};

// --- 8. TOOLTIP REVEAL ---
const TooltipIcon = ({ icon: Icon, label }) => {
  return (
    <div className="group relative flex flex-col items-center">
      <div className="w-10 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 group-hover:text-white group-hover:bg-zinc-700 transition-colors cursor-pointer">
        <Icon size={20} />
      </div>
      <div className="absolute bottom-full mb-2 px-2 py-1 bg-white text-black text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none whitespace-nowrap">
        {label}
        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white"></div>
      </div>
    </div>
  );
};

// --- 9. GRAYSCALE TO BRAND ---
const BrandColorIcon = ({ icon: Icon, colorClass, hoverClass }) => {
  return (
    <button className={`w-12 h-12 bg-white/5 rounded-lg flex items-center justify-center text-zinc-500 hover:text-white hover:scale-110 transition-all duration-300 ${hoverClass}`}>
      <Icon size={24} />
    </button>
  );
};

// --- 10. FLOATING STACK (3D Layers) ---
const FloatingStack = ({ icon: Icon }) => {
  return (
    <div className="group relative w-12 h-12 cursor-pointer perspective-1000">
       <div className="absolute inset-0 bg-white/10 rounded-xl transform translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform duration-300"></div>
       <div className="absolute inset-0 bg-zinc-800 rounded-xl transform translate-x-1 translate-y-1 group-hover:translate-x-1.5 group-hover:translate-y-1.5 transition-transform duration-300"></div>
       <div className="absolute inset-0 bg-black border border-white/10 rounded-xl flex items-center justify-center text-white z-10 transform group-hover:-translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
          <Icon size={20} />
       </div>
    </div>
  );
};

// --- 11. CLICK RIPPLE ---
const RippleIcon = ({ icon: Icon }) => {
  return (
    <button className="relative w-12 h-12 rounded-full overflow-hidden border border-white/10 text-white hover:bg-white/5 active:scale-95 transition-all flex items-center justify-center group">
       <div className="absolute inset-0 bg-white/20 scale-0 group-active:scale-150 rounded-full transition-transform duration-500 ease-out origin-center"></div>
       <Icon size={20} className="relative z-10" />
    </button>
  );
};

// --- 12. ROTATING OUTLINE (Dashed) ---
const RotatingOutline = ({ icon: Icon }) => {
  return (
    <div className="group relative w-14 h-14 flex items-center justify-center cursor-pointer">
       <svg className="absolute w-full h-full animate-[spin_10s_linear_infinite] group-hover:animate-[spin_3s_linear_infinite] opacity-30 group-hover:opacity-100 transition-opacity">
          <circle cx="28" cy="28" r="26" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" className="text-white" />
       </svg>
       <Icon size={20} className="text-zinc-400 group-hover:text-white transition-colors" />
    </div>
  );
};


// --- MAIN PAGE ---
const SocialIconsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-teal-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Social <span className="text-zinc-600">& Icons.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Micro-interactions for brand assets. Magnetic, glowing, and 3D effects.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          <Section title="01 — Magnetic (Physics)">
             <div className="flex gap-4">
                <MagneticIcon icon={Twitter} />
                <MagneticIcon icon={Instagram} />
                <MagneticIcon icon={Dribbble} />
             </div>
          </Section>

          <Section title="02 — Neon Glow">
             <div className="flex gap-4">
                <NeonIcon icon={Twitter} color="blue" />
                <NeonIcon icon={Youtube} color="red" />
                <NeonIcon icon={Twitch} color="purple" />
             </div>
          </Section>

          <Section title="03 — Liquid Fill">
             <div className="flex gap-4">
                <LiquidIcon icon={Github} color="zinc" />
                <LiquidIcon icon={Linkedin} color="blue" />
                <LiquidIcon icon={Instagram} color="pink" />
             </div>
          </Section>

          <Section title="04 — Glass Orb">
             <div className="flex gap-4">
                <GlassOrb icon={Figma} />
                <GlassOrb icon={Dribbble} />
             </div>
          </Section>

          <Section title="05 — Expandable Pill" className="lg:col-span-2">
             <div className="flex gap-4">
                <ExpandableIcon icon={Twitter} label="Follow on X" />
                <ExpandableIcon icon={Github} label="Star Repo" />
                <ExpandableIcon icon={Youtube} label="Subscribe" />
             </div>
          </Section>

          <Section title="06 — Glitch Effect">
             <div className="flex gap-4">
                <GlitchIcon icon={Twitch} />
                <GlitchIcon icon={Github} />
             </div>
          </Section>

          <Section title="07 — Border Spin">
             <div className="flex gap-4">
                <BorderSpin icon={Instagram} />
                <BorderSpin icon={Dribbble} />
             </div>
          </Section>

          <Section title="08 — Tooltip Reveal">
             <div className="flex gap-4">
                <TooltipIcon icon={Globe} label="Website" />
                <TooltipIcon icon={Mail} label="Email Us" />
                <TooltipIcon icon={Share2} label="Share" />
             </div>
          </Section>

          <Section title="09 — Brand Color Hover">
             <div className="flex gap-4">
                <BrandColorIcon icon={Twitter} hoverClass="hover:bg-[#1DA1F2] hover:text-white" />
                <BrandColorIcon icon={Youtube} hoverClass="hover:bg-[#FF0000] hover:text-white" />
                <BrandColorIcon icon={Linkedin} hoverClass="hover:bg-[#0077b5] hover:text-white" />
             </div>
          </Section>

          <Section title="10 — Floating Stack">
             <div className="flex gap-6">
                <FloatingStack icon={Figma} />
                <FloatingStack icon={Dribbble} />
             </div>
          </Section>

          <Section title="11 — Click Ripple">
             <div className="flex gap-4">
                <RippleIcon icon={Share2} />
                <RippleIcon icon={Mail} />
             </div>
          </Section>

          <Section title="12 — Rotating Outline">
             <div className="flex gap-6">
                 <RotatingOutline icon={Globe} />
                 <RotatingOutline icon={Figma} />
             </div>
          </Section>

        </div>
      </div>
    </div>
  );
};

export default SocialIconsDemo;