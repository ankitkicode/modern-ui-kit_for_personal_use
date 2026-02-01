import React, { useRef, useState, useEffect } from "react";
import { 
  motion, useScroll, useTransform, useSpring, 
  useInView, useMotionValueEvent, useVelocity 
} from "framer-motion";
import { 
  ArrowRight, ArrowDown, Layers, Image as ImageIcon, 
  Type, Box, Zap, Layout, Monitor, Code, Star, CheckCircle 
} from "lucide-react";

// --- 1. VELOCITY TEXT REVEAL ---
const TextReveal = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="min-h-[50vh] flex flex-col justify-center px-8 md:px-20 py-20">
       <span className="text-emerald-500 font-mono text-sm mb-6 flex items-center gap-2">
          <Type size={16} /> Scroll Reveal
       </span>
       <h1 className="text-5xl md:text-8xl font-bold text-white leading-[1.1]">
          {["We", "Build", "Digital", "Experiences"].map((word, i) => (
             <span key={i} className="inline-block overflow-hidden mr-4 align-top">
                <motion.span 
                   className="inline-block"
                   initial={{ y: "100%" }}
                   animate={isInView ? { y: 0 } : {}}
                   transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                >
                   {word}
                </motion.span>
             </span>
          ))}
       </h1>
    </div>
  );
};

// --- 2. PARALLAX IMAGE GALLERY ---
const ParallaxGallery = () => {
   const ref = useRef(null);
   const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
   
   const y1 = useTransform(scrollYProgress, [0, 1], [0, -200]);
   const y2 = useTransform(scrollYProgress, [0, 1], [0, -400]);
   const y3 = useTransform(scrollYProgress, [0, 1], [0, -100]);

   const images = [
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&q=80",
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&q=80",
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400&q=80"
   ];

   return (
      <div ref={ref} className="min-h-screen py-20 px-8 md:px-20 flex gap-8 items-center justify-center overflow-hidden bg-zinc-950">
         <motion.div style={{ y: y1 }} className="w-1/3 pt-20">
            <img src={images[0]} className="w-full aspect-[3/4] object-cover rounded-2xl shadow-2xl opacity-80 hover:opacity-100 transition-opacity" />
         </motion.div>
         <motion.div style={{ y: y2 }} className="w-1/3">
            <img src={images[1]} className="w-full aspect-[3/4] object-cover rounded-2xl shadow-2xl opacity-80 hover:opacity-100 transition-opacity" />
         </motion.div>
         <motion.div style={{ y: y3 }} className="w-1/3 pt-40">
            <img src={images[2]} className="w-full aspect-[3/4] object-cover rounded-2xl shadow-2xl opacity-80 hover:opacity-100 transition-opacity" />
         </motion.div>
      </div>
   );
};

// --- 3. HORIZONTAL SCROLL SECTION ---
const HorizontalScroll = () => {
   const targetRef = useRef(null);
   const { scrollYProgress } = useScroll({ target: targetRef });
   const x = useTransform(scrollYProgress, [0, 1], ["1%", "-95%"]);

   const cards = [
      { title: "Strategy", color: "bg-red-500" },
      { title: "Design", color: "bg-orange-500" },
      { title: "Development", color: "bg-yellow-500" },
      { title: "Testing", color: "bg-emerald-500" },
      { title: "Deployment", color: "bg-blue-500" },
      { title: "Marketing", color: "bg-purple-500" },
      { title: "Support", color: "bg-pink-500" },
   ];

   return (
      <section ref={targetRef} className="relative h-[300vh] bg-black">
         <div className="sticky top-0 flex h-screen items-center overflow-hidden">
            <motion.div style={{ x }} className="flex gap-8 pl-20">
               {cards.map((card, i) => (
                  <div key={i} className="group relative h-[450px] w-[450px] overflow-hidden rounded-3xl bg-zinc-900 border border-white/10 p-8 flex flex-col justify-between hover:bg-zinc-800 transition-colors">
                     <div className={`w-12 h-12 rounded-full ${card.color} mb-4`}></div>
                     <h3 className="text-4xl font-black text-white uppercase">{card.title}</h3>
                     <span className="text-9xl font-black text-white/5 absolute top-4 right-4">{i+1}</span>
                  </div>
               ))}
            </motion.div>
         </div>
      </section>
   );
};

// --- 4. STACKING CARDS (Sticky) ---
const CardStack = () => {
   const cards = [
      { color: "#27272a", title: "Phase 01: Ideation" },
      { color: "#18181b", title: "Phase 02: Prototyping" },
      { color: "#09090b", title: "Phase 03: Finalization" },
   ];

   return (
      <div className="py-40 px-8 md:px-20 bg-zinc-950">
         <div className="mb-20">
            <span className="text-blue-500 font-mono text-sm uppercase">Process</span>
            <h2 className="text-5xl font-bold text-white mt-2">How we work.</h2>
         </div>
         <div className="flex flex-col gap-10">
            {cards.map((card, i) => (
               <CardItem key={i} i={i} {...card} range={[i * 0.25, 1]} targetScale={1 - (cards.length - i) * 0.05} />
            ))}
         </div>
      </div>
   );
};

const CardItem = ({ i, title, color, range, targetScale }) => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({
      target: container,
      offset: ['start end', 'start start']
   });
   const scale = useTransform(scrollYProgress, range, [1, targetScale]);
   
   return (
      <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
         <motion.div 
            style={{ scale, backgroundColor: color, top: `calc(-5% + ${i * 25}px)` }} 
            className="relative w-full max-w-4xl h-[500px] rounded-3xl border border-white/10 p-10 flex flex-col justify-between origin-top shadow-2xl"
         >
            <h2 className="text-4xl font-bold text-white">{title}</h2>
            <div className="flex justify-between items-end">
               <p className="text-zinc-400 max-w-sm">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor.</p>
               <button className="bg-white text-black px-6 py-3 rounded-full font-bold">Learn more</button>
            </div>
         </motion.div>
      </div>
   );
};

// --- 5. 3D FLIP REVEAL ---
// --- 5. 3D FLIP REVEAL (CORRECTED) ---
const FlipSection = () => {
   return (
      <div className="py-20 px-8 md:px-20 bg-black">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
               <FlipCard key={i} index={i} />
            ))}
         </div>
      </div>
   );
};

const FlipCard = ({ index }) => {
   const ref = useRef(null);
   
   // "start 1" = jab card ka top screen ke bottom par aaye
   // "end 0.6" = jab card screen ke thoda upar aa jaye
   const { scrollYProgress } = useScroll({
      target: ref,
      offset: ["start 1", "end 0.6"] 
   });
   
   // Rotation 90deg (flat) se 0deg (stand up) tak
   const rotateX = useTransform(scrollYProgress, [0, 1], [90, 0]);
   const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
   const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

   return (
      <motion.div 
         ref={ref}
         style={{ 
            rotateX, 
            opacity, 
            scale,
            transformPerspective: 1000, // Ye important hai 3D look ke liye
            transformOrigin: "bottom"   // Bottom se flip hoga
         }}
         className="aspect-[3/4] bg-zinc-900 border border-white/10 rounded-2xl p-8 flex flex-col justify-end group hover:bg-zinc-800 transition-colors"
      >
         <h3 className="text-3xl font-bold text-white mb-2">Feature {index}</h3>
         <p className="text-zinc-500">Smooth 3D reveal on scroll.</p>
      </motion.div>
   );
};
// --- 6. IMAGE ZOOM HERO ---
const ZoomHero = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({
      target: container,
      offset: ['start start', 'end start']
   });
   
   const scale = useTransform(scrollYProgress, [0, 1], [1, 4]);
   const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

   return (
      <div ref={container} className="relative h-[200vh] bg-black overflow-hidden">
         <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
            <motion.div style={{ scale }} className="w-full h-full relative">
               <img 
                  src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1600" 
                  className="w-full h-full object-cover" 
               />
               <motion.div style={{ opacity }} className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-center p-4">
                  <h1 className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-4">UNIVERSE</h1>
                  <p className="text-zinc-300 text-lg">Scroll to warp speed</p>
                  <ArrowDown className="text-white mt-8 animate-bounce" />
               </motion.div>
            </motion.div>
         </div>
      </div>
   );
};

// --- 7. STICKY TEXT REVEAL (Apple Style) ---
const StickyReveal = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({
      target: container,
      offset: ["start end", "end end"]
   });
   
   const opacity = useTransform(scrollYProgress, [0, 0.5, 0.8], [0.2, 1, 1]);

   return (
      <div ref={container} className="min-h-[150vh] bg-black flex items-center justify-center relative">
         <motion.div style={{ opacity }} className="sticky top-1/2 -translate-y-1/2 text-center p-8 max-w-4xl">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
               "The best way to predict the future is to <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">create it</span>."
            </h2>
         </motion.div>
      </div>
   );
};

// --- 8. PINNED SIDE-BY-SIDE (Apple Style) ---
const PinnedScroll = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container });
   
   return (
      <div ref={container} className="relative h-[300vh] bg-zinc-950">
         <div className="sticky top-0 h-screen flex">
            {/* Left Static */}
            <div className="w-1/2 flex items-center justify-center p-20">
               <div className="max-w-md">
                  <h2 className="text-5xl font-bold text-white mb-6">Features</h2>
                  <p className="text-zinc-400 text-lg">Explore the powerful tools we offer to streamline your workflow.</p>
               </div>
            </div>
            {/* Right Scrolling Content (Simulated via transform) */}
            <div className="w-1/2 h-full flex items-center justify-center overflow-hidden">
               <motion.div style={{ y: useTransform(scrollYProgress, [0, 1], ["50%", "-50%"]) }} className="flex flex-col gap-8">
                  {[1,2,3,4].map(i => (
                     <div key={i} className="w-80 h-96 bg-zinc-900 border border-white/10 rounded-3xl flex items-center justify-center shadow-2xl">
                        <span className="text-6xl font-bold text-zinc-800">{i}</span>
                     </div>
                  ))}
               </motion.div>
            </div>
         </div>
      </div>
   );
};

// --- 9. TEXT GRADIENT FILL (Scroll Mask) ---
const TextGradientScroll = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start 0.8", "start 0.2"] });
   
   return (
      <div ref={container} className="py-32 px-8 flex justify-center bg-black">
         <h1 className="text-6xl md:text-8xl font-black text-center leading-tight max-w-5xl relative">
            {/* Background Layer (Dim) */}
            <span className="text-zinc-800 absolute inset-0 z-0">Build faster with our tools.</span>
            
            {/* Foreground Layer (Bright) */}
            <motion.span 
               style={{ opacity: scrollYProgress }} 
               className="text-white relative z-10"
            >
               Build faster with our tools.
            </motion.span>
         </h1>
      </div>
   );
};

// --- 10. SVG PATH DRAWING ---
const PathDrawing = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start center", "end center"] });
   
   return (
      <div ref={container} className="h-[150vh] bg-zinc-950 relative flex justify-center">
         <div className="sticky top-0 h-screen w-full max-w-2xl flex items-center justify-center">
            <svg width="200" height="500" viewBox="0 0 100 400" fill="none" xmlns="http://www.w3.org/2000/svg" className="stroke-white stroke-[2px]">
               <motion.path 
                  d="M50 0 C 50 100, 0 100, 0 200 C 0 300, 100 300, 100 400"
                  style={{ pathLength: scrollYProgress }}
               />
            </svg>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-4 py-2 rounded border border-white/20 text-xs">Scroll to Draw</div>
         </div>
      </div>
   );
};

// --- 11. 3D PERSPECTIVE GRID ---
const PerspectiveGrid = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
   const rotateX = useTransform(scrollYProgress, [0, 1], [20, 60]);
   const y = useTransform(scrollYProgress, [0, 1], [0, -200]);

   return (
      <div ref={container} className="h-screen bg-black overflow-hidden perspective-[1000px] flex items-center justify-center relative">
         <motion.div 
            style={{ rotateX, y }}
            className="w-[150vw] h-[150vh] bg-[linear-gradient(to_right,#333_1px,transparent_1px),linear-gradient(to_bottom,#333_1px,transparent_1px)] bg-[size:50px_50px] border border-zinc-800"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none"></div>
         <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-5xl font-bold text-white mix-blend-difference">The Grid</h2>
      </div>
   );
};

// --- 12. CURTAIN REVEAL (Footer) ---
const CurtainReveal = () => {
   return (
      <div className="relative z-0 bg-black" style={{ height: "calc(100vh + 400px)" }}>
         {/* Main Content pushing down */}
         <div className="h-[400px] bg-zinc-900 border-b border-white/10 flex items-center justify-center relative z-10 rounded-b-[3rem]">
            <p className="text-zinc-500">Keep scrolling for the reveal</p>
         </div>
         
         {/* Fixed Footer Behind */}
         <div className="fixed bottom-0 left-0 right-0 h-[400px] bg-indigo-900 flex items-center justify-center -z-10">
            <div className="text-center">
               <h2 className="text-4xl font-bold text-white mb-4">You found the footer.</h2>
               <button className="bg-white text-indigo-900 px-6 py-2 rounded-full font-bold">Get Started</button>
            </div>
         </div>
      </div>
   );
};

// --- 13. BACKGROUND COLOR SHIFT ---
const ColorShift = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start center", "end center"] });
   const backgroundColor = useTransform(scrollYProgress, [0, 0.5, 1], ["#000000", "#4f46e5", "#000000"]);
   
   return (
      <motion.div ref={container} style={{ backgroundColor }} className="h-[100vh] flex items-center justify-center transition-colors">
         <h2 className="text-6xl font-black text-white mix-blend-overlay">COLOR SHIFT</h2>
      </motion.div>
   );
};

// --- 14. ZOOM OUT SCREENSHOT (Browser Mockup) ---
const ZoomOutBrowser = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
   const scale = useTransform(scrollYProgress, [0, 0.5], [1.2, 0.8]);
   const rotateX = useTransform(scrollYProgress, [0, 0.5], [0, 20]);
   
   return (
      <div ref={container} className="h-[150vh] bg-zinc-950 perspective-[1000px] overflow-hidden flex items-start justify-center pt-20">
         <motion.div 
            style={{ scale, rotateX }}
            className="w-[90%] max-w-5xl aspect-video bg-zinc-800 rounded-xl border border-white/10 shadow-2xl overflow-hidden"
         >
            <div className="h-8 bg-zinc-900 border-b border-white/10 flex items-center gap-2 px-4">
               <div className="w-3 h-3 rounded-full bg-red-500"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
               <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="p-8 grid grid-cols-3 gap-4">
               <div className="col-span-3 h-40 bg-zinc-700/30 rounded-lg animate-pulse"></div>
               <div className="h-40 bg-zinc-700/30 rounded-lg animate-pulse"></div>
               <div className="h-40 bg-zinc-700/30 rounded-lg animate-pulse"></div>
               <div className="h-40 bg-zinc-700/30 rounded-lg animate-pulse"></div>
            </div>
         </motion.div>
      </div>
   );
};

// --- 15. CIRCULAR TEXT ROTATION ---
const CircularScroll = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
   const rotate = useTransform(scrollYProgress, [0, 1], [0, 360]);
   
   return (
      <div ref={container} className="h-[80vh] flex items-center justify-center bg-black overflow-hidden relative">
         <motion.div style={{ rotate }} className="relative w-[600px] h-[600px] rounded-full border border-dashed border-white/20 flex items-center justify-center">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-2 text-white">DEVELOP</div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-black px-2 text-white">DESIGN</div>
            <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-2 text-white rotate-90">DEPLOY</div>
            <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 bg-black px-2 text-white rotate-90">SCALE</div>
            
            <div className="w-96 h-96 rounded-full border border-white/10 flex items-center justify-center">
               <Zap size={64} className="text-white" />
            </div>
         </motion.div>
      </div>
   );
};

// --- 16. IMAGE COMPARE SCROLL ---
const ImageCompare = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start center", "end center"] });
   const clip = useTransform(scrollYProgress, [0, 1], [0, 100]);
   
   return (
      <div ref={container} className="h-[100vh] bg-black flex items-center justify-center">
         <div className="relative w-full max-w-4xl aspect-video rounded-xl overflow-hidden border border-white/10">
            {/* Image 1 (Base) */}
            <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80" className="absolute inset-0 w-full h-full object-cover grayscale" />
            
            {/* Image 2 (Overlay) */}
            <motion.div 
               className="absolute inset-0 w-full h-full"
               style={{ clipPath: useTransform(clip, c => `inset(0 ${100 - c}% 0 0)`) }}
            >
               <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80" className="w-full h-full object-cover" />
            </motion.div>
            
            {/* Handle */}
            <motion.div 
               className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-10"
               style={{ left: useTransform(clip, c => `${c}%`) }}
            >
               <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg text-black">
                  <ArrowRight size={16} />
               </div>
            </motion.div>
         </div>
      </div>
   );
};

// --- 17. STAGGERED LIST REVEAL ---
const StaggeredList = () => {
   const items = ["Seamless Integration", "Real-time Analytics", "Global Infrastructure", "Enterprise Security", "24/7 Support"];
   return (
      <div className="py-20 px-8 max-w-2xl mx-auto bg-black">
         {items.map((item, i) => (
            <StaggerItem key={i} text={item} index={i} />
         ))}
      </div>
   );
};
const StaggerItem = ({ text, index }) => {
   const ref = useRef(null);
   const isInView = useInView(ref, { once: true, margin: "-50px" });
   return (
      <motion.div 
         ref={ref}
         initial={{ opacity: 0, x: -50 }}
         animate={isInView ? { opacity: 1, x: 0 } : {}}
         transition={{ duration: 0.5, delay: index * 0.1 }}
         className="flex items-center gap-4 py-6 border-b border-white/10"
      >
         <CheckCircle className="text-emerald-500" />
         <span className="text-2xl font-bold text-white">{text}</span>
      </motion.div>
   );
};

// --- 18. CODE TYPING SCROLL ---
const CodeType = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container, offset: ["start center", "end center"] });
   const code = `function future() {\n  return "Build with Vault UI";\n}\n\n// Initialize system\nconst app = new App();\napp.run();`;
   const len = useTransform(scrollYProgress, [0, 1], [0, code.length]);
   const [display, setDisplay] = useState("");
   
   useMotionValueEvent(len, "change", (latest) => {
      setDisplay(code.slice(0, Math.floor(latest)));
   });

   return (
      <div ref={container} className="h-[80vh] flex items-center justify-center bg-zinc-950">
         <div className="w-full max-w-lg bg-[#0d0d0d] p-6 rounded-xl border border-white/10 font-mono text-sm shadow-2xl">
            <div className="flex gap-2 mb-4"><div className="w-3 h-3 bg-red-500 rounded-full"></div><div className="w-3 h-3 bg-yellow-500 rounded-full"></div><div className="w-3 h-3 bg-green-500 rounded-full"></div></div>
            <pre className="text-green-400 min-h-[150px]">{display}<span className="animate-pulse">_</span></pre>
         </div>
      </div>
   );
};

// --- 19. SKEW VELOCITY LIST ---
const SkewList = () => {
   const { scrollY } = useScroll();
   const scrollVelocity = useVelocity(scrollY);
   const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
   const skew = useTransform(smoothVelocity, [-1000, 1000], [-10, 10]);
   
   return (
      <div className="py-20 bg-black overflow-hidden">
         <motion.div style={{ skewY: skew }} className="flex flex-col gap-4 items-center">
            {[...Array(5)].map((_, i) => (
               <div key={i} className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-zinc-800 to-zinc-500 uppercase tracking-tighter hover:text-white transition-colors cursor-default">
                  Velocity Skew
               </div>
            ))}
         </motion.div>
      </div>
   );
};

// --- 20. FLOATING IMAGES (Parallax Column) ---
const FloatingImages = () => {
   const container = useRef(null);
   const { scrollYProgress } = useScroll({ target: container });
   const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
   
   return (
      <div ref={container} className="h-[100vh] bg-black overflow-hidden relative flex justify-center items-center">
         <h2 className="text-5xl font-bold text-white z-10 mix-blend-difference">Gallery</h2>
         <motion.div style={{ y }} className="absolute inset-0 flex justify-between p-10 opacity-50">
            <div className="flex flex-col gap-10 mt-20">
               <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80" className="rounded-lg w-48 h-64 object-cover" />
               <img src="https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=400&q=80" className="rounded-lg w-48 h-64 object-cover" />
            </div>
            <div className="flex flex-col gap-10 -mt-20">
               <img src="https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?w=400&q=80" className="rounded-lg w-48 h-64 object-cover" />
               <img src="https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400&q=80" className="rounded-lg w-48 h-64 object-cover" />
            </div>
         </motion.div>
      </div>
   );
};

// --- PROGRESS BAR HELPER ---
const ScrollProgress = () => {
   const { scrollYProgress } = useScroll();
   return <motion.div style={{ scaleX: scrollYProgress }} className="fixed top-0 left-0 right-0 h-1 bg-emerald-500 origin-left z-50" />;
};

// --- MAIN PAGE ---
const ScrollDemo = () => {
  return (
    <div className="bg-black text-white">
      <ScrollProgress />
      
      {/* Intro */}
      <div className="h-screen flex flex-col justify-center px-8 md:px-20 relative">
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,#222,transparent_50%)]"></div>
         <span className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-4">Vault UI Library</span>
         <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8">Scroll <span className="text-zinc-600">FX.</span></h1>
         <p className="text-xl text-zinc-400 max-w-xl">25+ Advanced scroll-triggered animations. Scroll down to experience physics, parallax, and sticky effects.</p>
         <ArrowDown className="mt-12 text-zinc-600 animate-bounce" />
      </div>

      <div className="border-t border-white/10"><TextReveal /></div>
      <div className="border-t border-white/10"><ZoomHero /></div>
      <div className="border-t border-white/10"><PinnedScroll /></div>
      <div className="border-t border-white/10"><ParallaxGallery /></div>
      <div className="border-t border-white/10"><StickyReveal /></div>
      <div className="border-t border-white/10"><TextGradientScroll /></div>
      <div className="border-t border-white/10"><HorizontalScroll /></div>
      <div className="border-t border-white/10"><PerspectiveGrid /></div>
      <div className="border-t border-white/10"><CardStack /></div>
      <div className="border-t border-white/10"><PathDrawing /></div>
      <div className="border-t border-white/10"><ColorShift /></div>
      <div className="border-t border-white/10"><ZoomOutBrowser /></div>
      <div className="border-t border-white/10"><FlipSection /></div>
      <div className="border-t border-white/10"><CircularScroll /></div>
      <div className="border-t border-white/10"><ImageCompare /></div>
      <div className="border-t border-white/10"><StaggeredList /></div>
      <div className="border-t border-white/10"><CodeType /></div>
      <div className="border-t border-white/10"><SkewList /></div>
      <div className="border-t border-white/10"><FloatingImages /></div>
      {/* <div className="border-t border-white/10"><CurtainReveal /></div> */}

      <div className="h-[50vh] flex items-center justify-center border-t border-white/10 bg-indigo-900">
         <p className="text-white font-bold">End of Demo</p>
      </div>
    </div>
  );
};

export default ScrollDemo;