import React, { useRef } from "react";
import { 
  motion, useScroll, useTransform, useSpring, 
  useVelocity, useAnimationFrame, useMotionValue 
} from "framer-motion";
import { 
  Infinity as InfinityIcon, Star, Zap, TrendingUp, 
  Globe, Shield, Award, MessageSquare, ArrowRight,
  Figma, Github, Chrome, Twitter, Slack, Dribbble
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <InfinityIcon size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4 overflow-hidden relative">
      {children}
    </div>
  </div>
);

// --- 1. BASIC LOGO MARQUEE (Fade Edge) ---
const LogoMarquee = () => {
  const logos = [Figma, Github, Chrome, Twitter, Slack, Dribbble];
  
  return (
    <div className="w-full relative flex overflow-hidden mask-gradient-x">
       <motion.div 
          className="flex gap-12 items-center whitespace-nowrap py-4"
          animate={{ x: "-50%" }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
       >
          {[...logos, ...logos, ...logos, ...logos].map((Icon, i) => (
             <div key={i} className="flex items-center gap-2 text-zinc-500 font-bold text-xl uppercase tracking-widest">
                <Icon size={24} /> <span>Brand</span>
             </div>
          ))}
       </motion.div>
       <style jsx>{`
          .mask-gradient-x { mask-image: linear-gradient(to right, transparent, black 20%, black 80%, transparent); }
       `}</style>
    </div>
  );
};

// --- 2. REVIEW CARDS (Horizontal) ---
const ReviewMarquee = () => {
  const reviews = [
     { user: "Alex", text: "Incredible attention to detail." },
     { user: "Sarah", text: "The animations are butter smooth." },
     { user: "Mike", text: "Saved me weeks of dev time." },
     { user: "Emily", text: "Best design system I've used." },
  ];

  return (
    <div className="w-full relative overflow-hidden">
       <motion.div 
          className="flex gap-4 w-max"
          animate={{ x: "-50%" }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
       >
          {[...reviews, ...reviews, ...reviews].map((r, i) => (
             <div key={i} className="w-64 p-4 bg-zinc-900 border border-white/10 rounded-xl flex flex-col gap-2">
                <div className="flex text-yellow-500 gap-0.5">
                   {[1,2,3,4,5].map(s => <Star key={s} size={12} fill="currentColor" />)}
                </div>
                <p className="text-zinc-300 text-sm">"{r.text}"</p>
                <p className="text-zinc-500 text-xs font-bold">- {r.user}</p>
             </div>
          ))}
       </motion.div>
    </div>
  );
};

// --- 3. VELOCITY SCROLL (Scroll Speed) ---
function ParallaxText({ children, baseVelocity = 100 }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);
  const directionFactor = useRef(1);

  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    if (velocityFactor.get() < 0) directionFactor.current = -1;
    else if (velocityFactor.get() > 0) directionFactor.current = 1;
    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden m-0 whitespace-nowrap flex flex-nowrap">
      <motion.div style={{ x }} className="font-black uppercase text-5xl flex whitespace-nowrap gap-8 text-zinc-800">
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
        <span>{children} </span>
      </motion.div>
    </div>
  );
}
const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const VelocityScroll = () => {
   return (
      <div className="w-full py-12 bg-white flex flex-col gap-0 rounded-xl overflow-hidden cursor-default">
         <ParallaxText baseVelocity={-5}>Framer Motion</ParallaxText>
         <ParallaxText baseVelocity={5}>Scroll Velocity</ParallaxText>
      </div>
   );
};

// --- 4. REVERSE DIRECTION ROW ---
const ReverseMarquee = () => {
   return (
      <div className="w-full flex flex-col gap-4">
         {/* Row 1: Left */}
         <div className="flex gap-4 overflow-hidden w-full mask-gradient-x">
            <motion.div 
               className="flex gap-4 w-max"
               animate={{ x: "-50%" }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
               {[...Array(10)].map((_,i) => (
                  <div key={i} className="px-4 py-2 bg-zinc-800 rounded-full text-zinc-400 text-sm font-bold whitespace-nowrap border border-white/5">
                     UI Design
                  </div>
               ))}
            </motion.div>
         </div>
         {/* Row 2: Right */}
         <div className="flex gap-4 overflow-hidden w-full mask-gradient-x">
            <motion.div 
               className="flex gap-4 w-max"
               initial={{ x: "-50%" }}
               animate={{ x: "0%" }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
               {[...Array(10)].map((_,i) => (
                  <div key={i} className="px-4 py-2 bg-white text-black rounded-full text-sm font-bold whitespace-nowrap border border-white/5">
                     Development
                  </div>
               ))}
            </motion.div>
         </div>
      </div>
   );
};

// --- 5. VERTICAL COLUMNS (Parallax) ---
const VerticalParallax = () => {
   return (
      <div className="h-64 w-full overflow-hidden relative flex gap-4 justify-center bg-black mask-gradient-y">
         {/* Col 1: Up */}
         <motion.div 
            className="flex flex-col gap-4"
            animate={{ y: "-50%" }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         >
            {[...Array(10)].map((_, i) => (
               <img key={i} src={`https://picsum.photos/200/300?random=${i}`} className="w-32 h-40 object-cover rounded-xl opacity-60" />
            ))}
         </motion.div>
         {/* Col 2: Down */}
         <motion.div 
            className="flex flex-col gap-4"
            initial={{ y: "-50%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
         >
            {[...Array(10)].map((_, i) => (
               <img key={i} src={`https://picsum.photos/200/300?random=${i+10}`} className="w-32 h-40 object-cover rounded-xl opacity-60" />
            ))}
         </motion.div>
         
         <style jsx>{`
            .mask-gradient-y { mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent); }
         `}</style>
      </div>
   );
};

// --- 6. ANGLED TEXT STRIP ---
const AngledMarquee = () => {
   return (
      <div className="w-full h-40 bg-zinc-900 rounded-xl overflow-hidden relative flex items-center justify-center border border-white/10">
         <div className="bg-yellow-500 absolute w-[120%] py-2 rotate-12 flex justify-center shadow-xl">
            <motion.div 
               className="flex gap-8 whitespace-nowrap font-black text-black uppercase tracking-tighter text-xl"
               animate={{ x: "-50%" }}
               transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
               {[...Array(20)].map((_, i) => <span key={i}>⚠️ Under Construction</span>)}
            </motion.div>
         </div>
         <div className="bg-black absolute w-[120%] py-2 -rotate-12 flex justify-center shadow-xl border-y border-white/20">
            <motion.div 
               className="flex gap-8 whitespace-nowrap font-black text-white uppercase tracking-tighter text-xl"
               initial={{ x: "-50%" }}
               animate={{ x: "0%" }}
               transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
            >
               {[...Array(20)].map((_, i) => <span key={i}>🚀 Launching Soon</span>)}
            </motion.div>
         </div>
      </div>
   );
};

// --- 7. HOVER PAUSE ---
const HoverPauseMarquee = () => {
   return (
      <div className="w-full overflow-hidden group">
         <motion.div 
            className="flex gap-4 w-max group-hover:[animation-play-state:paused]"
            animate={{ x: "-50%" }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         >
            {[...Array(10)].map((_, i) => (
               <div key={i} className="w-40 h-24 bg-zinc-800 rounded-xl flex items-center justify-center border border-white/5 hover:bg-zinc-700 hover:border-white/20 transition-colors cursor-pointer">
                  <span className="text-zinc-500 font-mono text-xs">Item {i}</span>
               </div>
            ))}
         </motion.div>
      </div>
   );
};

// --- 8. NEWS TICKER (Notification) ---
const NewsTicker = () => {
   return (
      <div className="w-full bg-emerald-900/30 border-y border-emerald-500/30 py-2 overflow-hidden flex items-center">
         <div className="bg-emerald-500 text-black text-[10px] font-bold px-2 py-0.5 rounded ml-4 mr-4 shrink-0 uppercase">
            Breaking
         </div>
         <motion.div 
            className="whitespace-nowrap text-emerald-400 text-sm font-medium flex gap-12"
            animate={{ x: "-100%" }}
            transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
         >
            <span>BTC hits new all-time high of $100k</span>
            <span>Vault UI releases version 2.0 with React support</span>
            <span>AI takes over web development jobs (just kidding)</span>
            <span>New components added to the library</span>
         </motion.div>
      </div>
   );
};

// --- 9. CIRCULAR TEXT SPIN ---
const CircularSpin = () => {
   const text = "SCROLL • DOWN • TO • EXPLORE • ";
   return (
      <div className="relative w-32 h-32 flex items-center justify-center">
         <motion.div 
            className="absolute inset-0 w-full h-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
         >
            <svg viewBox="0 0 100 100" width="100%" height="100%">
               <defs>
                  <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
               </defs>
               <text fontSize="11" fontWeight="bold" fill="white" letterSpacing="2">
                  <textPath href="#circle">{text}</textPath>
               </text>
            </svg>
         </motion.div>
         <ArrowRight className="text-white" />
      </div>
   );
};

// --- 10. INTERACTIVE TAGS ---
const TagMarquee = () => {
   const tags = ["React", "Next.js", "Tailwind", "Framer", "Three.js", "Node", "GraphQL", "Supabase"];
   return (
      <div className="w-full overflow-hidden mask-gradient-x">
         <motion.div 
            className="flex gap-3 w-max py-2"
            animate={{ x: "-50%" }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
         >
            {[...tags, ...tags, ...tags].map((tag, i) => (
               <button key={i} className="px-4 py-1.5 bg-zinc-900 border border-white/10 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-white/30 transition-all text-xs font-bold uppercase tracking-wider">
                  #{tag}
               </button>
            ))}
         </motion.div>
      </div>
   );
};

// --- 11. IMAGE STRIP (Film Roll) ---
const FilmRoll = () => {
   return (
      <div className="w-full overflow-hidden">
         <div className="bg-black border-y-4 border-dashed border-zinc-800 py-4 flex relative">
            <motion.div 
               className="flex gap-0 w-max"
               animate={{ x: "-50%" }}
               transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
               {[...Array(10)].map((_, i) => (
                  <div key={i} className="w-48 h-32 border-x-4 border-black relative grayscale hover:grayscale-0 transition-all duration-500">
                     <img src={`https://picsum.photos/300/200?random=${i+50}`} className="w-full h-full object-cover" />
                     <div className="absolute bottom-2 right-2 text-[10px] bg-black/50 text-white px-1 font-mono">00{i+1}</div>
                  </div>
               ))}
            </motion.div>
         </div>
      </div>
   );
};

// --- 12. DOT MATRIX SCROLL ---
const DotMatrix = () => {
   return (
      <div className="w-full h-24 overflow-hidden relative bg-black flex items-center">
         <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:8px_8px]"></div>
         <motion.div 
            className="whitespace-nowrap text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 via-white to-zinc-800 opacity-50"
            animate={{ x: ["100%", "-100%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
         >
            DIGITAL FRONTIER
         </motion.div>
      </div>
   );
};

// --- MAIN PAGE ---
const MarqueeDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-yellow-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Infinite <span className="text-zinc-600">& Scroll.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Marquees, parallax effects, and velocity-based animations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
           <Section title="01 — Logo Marquee (Fade)" className="md:col-span-2"><LogoMarquee /></Section>
           <Section title="02 — Review Cards"><ReviewMarquee /></Section>
           <Section title="03 — Velocity Scroll (Interactive)"><VelocityScroll /></Section>
           <Section title="04 — Reverse Rows"><ReverseMarquee /></Section>
           <Section title="05 — Vertical Parallax"><VerticalParallax /></Section>
           <Section title="06 — Angled Strip"><AngledMarquee /></Section>
           <Section title="07 — Hover Pause"><HoverPauseMarquee /></Section>
           <Section title="08 — News Ticker" className="md:col-span-2"><NewsTicker /></Section>
           <Section title="09 — Circular Spin"><CircularSpin /></Section>
           <Section title="10 — Interactive Tags"><TagMarquee /></Section>
           <Section title="11 — Film Roll" className="md:col-span-2"><FilmRoll /></Section>
           <Section title="12 — Dot Matrix"><DotMatrix /></Section>
        </div>
      </div>
    </div>
  );
};

export default MarqueeDemo;