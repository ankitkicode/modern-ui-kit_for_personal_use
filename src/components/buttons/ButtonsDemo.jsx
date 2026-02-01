import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring, animate } from "framer-motion";
import { 
  ArrowRight, Zap, Star, Send, Plus, Check, Loader2, 
  Trash2, Download, Copy, Play, Settings, Heart, Share2, 
  Bell, Search, Menu, X, ChevronRight, Fingerprint, 
  Command, Github, Twitter, Linkedin, Facebook, Mail, 
  ArrowUpRight, RefreshCw, Power, Shield
} from "lucide-react";

// --- HELPERS ---

const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-3xl border border-white/10 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4">{title}</h3>
    <div className="flex flex-wrap gap-6 items-center justify-center sm:justify-start">
      {children}
    </div>
  </div>
);

// Helper: Mouse Spotlight Button
const SpotlightButton = ({ children, className = "" }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <button
      onMouseMove={handleMouseMove}
      className={`relative overflow-hidden rounded-full group ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition duration-300"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              150px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.2),
              transparent 80%
            )
          `,
        }}
      />
      <div className="relative z-10">{children}</div>
    </button>
  );
};

// Helper: Magnetic Button
const MagneticButton = ({ children, className = "" }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((clientX - (left + width / 2)) * 0.3);
    y.set((clientY - (top + height / 2)) * 0.3);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseX, y: mouseY }}
      className={className}
    >
      {children}
    </motion.button>
  );
};

// --- MAIN DEMO COMPONENT ---

const ButtonsDemo = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [toggle, setToggle] = useState(false);

  const simulateLoad = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-pink-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6 text-white">
             The Button <span className="text-zinc-600">Arsenal.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             60+ Production-ready interactions. Sorted by design language.
           </p>
        </div>

        <div className="space-y-12">

          {/* 1. SAAS / MODERN (Stripe Style) */}
          <Section title="01 — Modern SaaS (Linear Style)" className="bg-[#0a0a0a]">
            <button className="px-6 py-2.5 bg-white text-black text-sm font-semibold rounded-lg hover:bg-zinc-200 transition-colors shadow-lg shadow-white/5">
               Create Account
            </button>

            <button className="px-6 py-2.5 bg-zinc-900 border border-zinc-800 text-zinc-300 text-sm font-semibold rounded-lg hover:bg-zinc-800 hover:text-white transition-colors">
               View Documentation
            </button>

            <button className="relative inline-flex h-10 overflow-hidden rounded-full p-[1px] focus:outline-none">
              <span className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
              <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-full bg-black px-6 py-1 text-sm font-medium text-white backdrop-blur-3xl">
                Shimmer Border
              </span>
            </button>

            <button className="group relative overflow-hidden rounded-lg bg-zinc-900 px-8 py-3 text-white transition-all hover:bg-zinc-800">
               <div className="absolute inset-0 w-3 bg-white/20 blur-xl group-hover:translate-x-full transition-transform duration-700 ease-in-out -skew-x-12 -translate-x-20"></div>
               Shine Sweep
            </button>

            <button className="group flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm font-medium">
               Read More <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </Section>

          {/* 2. NEO-BRUTALISM (Gumroad Style) */}
          <Section title="02 — Retro Pop (Neo-Brutalism)" className="bg-white text-black">
            <button className="px-8 py-3 bg-[#FFDE59] border-2 border-black font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_#000] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all">
               Buy Now
            </button>

            <button className="px-8 py-3 bg-[#FF5757] text-white border-b-4 border-r-4 border-black rounded-lg font-bold hover:border-b-2 hover:border-r-2 hover:mt-0.5 hover:ml-0.5 active:border-0 active:mt-1 active:ml-1 transition-all">
               Push Me
            </button>

            <button className="px-6 py-2 rounded-full border-2 border-black font-bold hover:bg-black hover:text-white transition-colors">
               Outline
            </button>

            <button className="w-12 h-12 bg-[#7F56D9] border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all">
               <Zap size={24} className="text-white" fill="white" />
            </button>
          </Section>

          {/* 3. AI / HOLOGRAPHIC (Neon) */}
          <Section title="03 — Artificial Intelligence (Glass & Neon)" className="bg-[#050505] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none"></div>

             <button className="px-8 py-3 rounded-full bg-black border border-zinc-800 text-white shadow-[0_0_15px_rgba(255,255,255,0.1)] hover:shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:border-white/50 transition-all duration-500">
                <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent font-bold">
                   AI Generate
                </span>
             </button>

             <button className="px-6 py-2 rounded-lg bg-zinc-900 text-green-400 font-mono text-sm border border-green-500/20 shadow-[inset_0_0_10px_rgba(74,222,128,0.2)] hover:shadow-[inset_0_0_20px_rgba(74,222,128,0.4),0_0_10px_rgba(74,222,128,0.4)] transition-all">
                System_Ready
             </button>

             <button className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-white font-medium hover:bg-white/10 transition-all">
                Glass Button
             </button>

             <SpotlightButton className="px-8 py-3 bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white">
                Hover Spotlight
             </SpotlightButton>
          </Section>

         {/* 4. LUXURY / ARCHITECTURAL (Minimal, Serif, Editorial) */}
          <Section title="04 — Luxury & Editorial (New Collection)" className="bg-[#1a1a1a]">
            
            {/* 1. The Curtain Fill (Classic High-End) */}
            <button className="group relative px-8 py-3 border border-white/20 overflow-hidden">
               <div className="absolute inset-0 w-full h-full bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.16,1,0.3,1]"></div>
               <span className="relative font-serif italic text-xl group-hover:text-black transition-colors duration-500">
                  view_collection
               </span>
            </button>

            {/* 2. The 3D Flip (Typography Swap) */}
            <button className="group h-6 overflow-hidden cursor-pointer">
               <div className="flex flex-col transition-transform duration-500 ease-[0.19,1,0.22,1] group-hover:-translate-y-6">
                  <span className="h-6 flex items-center text-xs font-mono uppercase tracking-[0.25em] text-neutral-400">
                     Manifesto
                  </span>
                  <span className="h-6 flex items-center text-xs font-mono uppercase tracking-[0.25em] text-white">
                     Read Now
                  </span>
               </div>
            </button>

            {/* 3. The Brackets (Technical/Blueprint) */}
            <button className="group flex items-center gap-2 text-white font-light transition-all hover:tracking-widest duration-500">
               <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-neutral-500 font-mono">[</span>
               <span className="uppercase text-xs tracking-widest">Specifications</span>
               <span className="opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 text-neutral-500 font-mono">]</span>
            </button>

            {/* 4. The Magnetic Circle (Physics Simulation) */}
            <MagneticButton className="w-24 h-24 rounded-full border border-white/20 flex items-center justify-center uppercase text-[10px] tracking-widest hover:bg-white hover:text-black transition-all duration-700 ease-out hover:scale-110">
               <div className="flex flex-col items-center gap-1">
                  <span>Play</span>
                  <span className="font-serif italic text-lg lowercase">film</span>
               </div>
            </MagneticButton>

            {/* 5. The Line Expand (Center Out) */}
            <button className="group relative py-2">
               <span className="font-serif text-2xl text-white opacity-80 group-hover:opacity-100 transition-opacity">
                  Our Legacy
               </span>
               <span className="absolute bottom-0 left-1/2 w-0 h-[1px] bg-white group-hover:w-full group-hover:left-0 transition-all duration-700 ease-[0.23,1,0.32,1]"></span>
            </button>

            {/* 6. The Arrow Bloom (Diagonal Reveal) */}
            <button className="group flex items-center gap-4 text-white">
               <span className="uppercase text-xs tracking-[0.2em] group-hover:opacity-50 transition-opacity">
                  Next Project
               </span>
               <div className="w-10 h-10 border border-white/20 rounded-full flex items-center justify-center overflow-hidden relative">
                  <ArrowRight size={16} className="absolute transition-all duration-500 group-hover:translate-x-10 group-hover:-translate-y-10" />
                  <ArrowRight size={16} className="absolute transition-all duration-500 -translate-x-10 translate-y-10 group-hover:translate-x-0 group-hover:translate-y-0" />
               </div>
            </button>

            {/* 7. The Blur Reveal (Focus Effect) */}
            <button className="group relative">
               <span className="absolute inset-0 blur-sm scale-110 opacity-0 group-hover:opacity-50 transition-opacity duration-700 text-white font-serif italic text-3xl">
                  Studio
               </span>
               <span className="relative font-serif italic text-3xl text-white group-hover:tracking-wider transition-all duration-700">
                  Studio
               </span>
            </button>

            {/* 8. The Offset Border (Constructivist) */}
            <button className="relative px-6 py-3 group">
               <div className="absolute inset-0 border border-white/30 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:translate-y-1"></div>
               <div className="absolute inset-0 border border-white/30 transition-all duration-300 ease-out group-hover:-translate-x-1 group-hover:-translate-y-1"></div>
               <span className="relative z-10 text-xs font-mono uppercase tracking-widest text-white">
                  Enquire
               </span>
            </button>

          </Section>

          {/* 5. GRADIENTS & MASKS (Vibrant) */}
          <Section title="05 — Gradients & Masks" className="bg-[#0f0f0f]">
             {/* Gradient Border + Text */}
             <button className="relative p-[2px] rounded-full bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 group">
                <div className="px-8 py-2 bg-black rounded-full relative group-hover:bg-transparent transition-colors duration-300">
                   <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500 bg-clip-text text-transparent font-bold group-hover:text-white transition-colors">
                      Unicorn Mode
                   </span>
                </div>
             </button>

             {/* Mesh Background */}
             <button className="relative px-8 py-3 rounded-lg overflow-hidden group font-bold text-white">
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-indigo-600 transition-all duration-300 group-hover:scale-110"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                <span className="relative z-10">Mesh Gradient</span>
             </button>

             {/* Diagonal Slide */}
             <button className="relative px-8 py-3 border border-pink-500 text-pink-500 font-bold overflow-hidden group rounded-lg">
                <div className="absolute inset-0 bg-pink-500 -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                <span className="relative z-10 group-hover:text-white transition-colors">Hover Slide</span>
             </button>
          </Section>

          {/* 6. CYBERPUNK / GLITCH (Gaming) */}
          <Section title="06 — Cyberpunk & Glitch" className="bg-black">
             {/* Glitch Effect */}
             <button className="relative px-8 py-3 font-mono font-bold text-white bg-black border border-white hover:bg-white hover:text-black transition-colors overflow-hidden group">
                <span className="relative z-10">GLITCH_MODE</span>
                <div className="absolute top-0 left-0 w-full h-full bg-red-500 opacity-0 group-hover:opacity-50 group-hover:translate-x-1 mix-blend-multiply transition-all"></div>
                <div className="absolute top-0 left-0 w-full h-full bg-blue-500 opacity-0 group-hover:opacity-50 group-hover:-translate-x-1 mix-blend-multiply transition-all"></div>
             </button>

             {/* Skewed Button */}
             <button className="px-8 py-3 bg-yellow-400 text-black font-black uppercase tracking-wider -skew-x-12 hover:bg-yellow-300 hover:-translate-y-1 transition-all">
                <span className="block skew-x-12">Start Game</span>
             </button>

             {/* Cyber Borders */}
             <button className="relative px-10 py-3 text-cyan-400 font-mono text-sm uppercase tracking-widest border border-cyan-500/30 hover:bg-cyan-500/10 hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] transition-all">
                <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-cyan-500"></div>
                <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-cyan-500"></div>
                Initialize
             </button>
          </Section>

          {/* 7. MICRO-INTERACTIONS (Functional) */}
          <Section title="07 — Micro-Interactions" className="bg-[#050505]">
             {/* Toggle Switch */}
             <button 
                onClick={() => setToggle(!toggle)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ${toggle ? "bg-green-500" : "bg-zinc-700"}`}
             >
                <motion.div 
                   animate={{ x: toggle ? 24 : 0 }}
                   className="w-6 h-6 bg-white rounded-full shadow-sm" 
                />
             </button>

             {/* Loading State */}
             <button 
                onClick={simulateLoad}
                disabled={loading || success}
                className={`relative px-8 py-3 rounded-lg font-medium transition-all duration-300 w-40 flex items-center justify-center overflow-hidden ${success ? "bg-green-500 text-white" : "bg-blue-600 text-white hover:bg-blue-500"}`}
             >
                <div className="relative z-10 flex items-center gap-2">
                   {loading ? <Loader2 className="animate-spin" size={18}/> : success ? <Check size={18}/> : "Save Changes"}
                </div>
                {loading && (
                   <motion.div 
                      className="absolute bottom-0 left-0 h-1 bg-white/30"
                      initial={{ width: 0 }} animate={{ width: "100%" }} transition={{ duration: 2 }}
                   />
                )}
             </button>

             {/* Copy Button */}
             <button className="group flex items-center gap-2 px-4 py-2 rounded-md bg-zinc-800 text-zinc-400 hover:text-white transition-colors active:scale-95 border border-transparent hover:border-zinc-700">
                <Copy size={16} />
                <span className="text-sm">Copy Code</span>
             </button>

             {/* Delete (Danger) */}
             <button className="px-6 py-2 rounded-lg border border-red-500/30 text-red-500 hover:bg-red-500/10 hover:border-red-500 transition-all flex items-center gap-2">
                <Trash2 size={16} /> Delete
             </button>
          </Section>

          {/* 8. SOCIAL & ICONS (Utility) */}
          <Section title="08 — Socials & Icons" className="bg-[#050505]">
             {/* Circular Socials */}
             {[Github, Twitter, Linkedin, Facebook, Mail].map((Icon, i) => (
                <button key={i} className="p-3 bg-zinc-900 rounded-full text-zinc-400 hover:bg-white hover:text-black transition-all duration-300 hover:-translate-y-1">
                   <Icon size={20} />
                </button>
             ))}

             {/* Play Button (Glass) */}
             <button className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:scale-110 hover:bg-white hover:text-black transition-all">
                <Play fill="currentColor" className="ml-1" />
             </button>

             {/* Notification */}
             <button className="p-3 rounded-xl hover:bg-zinc-800 text-zinc-400 hover:text-white transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-[#050505]"></span>
             </button>

             {/* Refresh */}
             <button className="group p-3 rounded-full bg-zinc-800 hover:bg-zinc-700 text-white transition-all">
                <RefreshCw size={20} className="group-hover:rotate-180 transition-transform duration-500" />
             </button>
          </Section>

          {/* 9. MINIMAL / GHOST (Clean) */}
          <Section title="09 — Minimal & Ghost" className="bg-[#0a0a0a]">
             {/* Underline Hover */}
             <button className="relative py-1 text-zinc-400 hover:text-white transition-colors group">
                Navigation
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left"></span>
             </button>

             {/* Bracket Reveal */}
             <button className="group text-sm font-mono text-zinc-400 hover:text-pink-500 transition-colors">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity mr-1">{`{`}</span>
                view_source
                <span className="opacity-0 group-hover:opacity-100 transition-opacity ml-1">{`}`}</span>
             </button>

             {/* Dot Status */}
             <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-500 text-xs font-bold uppercase tracking-wider hover:bg-green-500/20 transition-colors">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Online
             </button>
          </Section>

        </div>
      </div>
    </div>
  );
};

export default ButtonsDemo;