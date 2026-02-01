import React, { useRef } from "react";
import { 
  motion, 
  useScroll, 
  useTransform, 
  useSpring, 
  useVelocity, 
  useAnimationFrame, 
  useMotionValue 
} from "framer-motion";
import { ArrowDown } from "lucide-react";

// --- SUB-COMPONENT: Velocity Text ---
// Allows text to move based on scroll speed
const VelocityText = ({ children, baseVelocity = 100 }) => {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], { clamp: false });

  const x = useTransform(baseX, (v) => `${wrap(-20, -45, v)}%`);

  const directionFactor = useRef(1);
  
  useAnimationFrame((t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000);
    
    // Change direction based on scroll
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1;
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1;
    }

    moveBy += directionFactor.current * moveBy * velocityFactor.get();
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <div className="overflow-hidden whitespace-nowrap flex flex-nowrap">
      <motion.div className="flex flex-nowrap font-black text-[12vw] md:text-[15vw] uppercase leading-[0.85] tracking-tighter" style={{ x }}>
        <span className="block mr-10">{children} </span>
        <span className="block mr-10">{children} </span>
        <span className="block mr-10">{children} </span>
        <span className="block mr-10">{children} </span>
      </motion.div>
    </div>
  );
};

// Helper for wrapping range
const wrap = (min, max, v) => {
  const rangeSize = max - min;
  return ((((v - min) % rangeSize) + rangeSize) % rangeSize) + min;
};

const MarqueScroll = () => {
  return (
    <section className="relative h-screen bg-[#111] text-[#e1e1e1] flex flex-col justify-center overflow-hidden">
      
      {/* Noise Overlay */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
      
      {/* Main Typography */}
      <div className="relative z-10 py-10 mix-blend-overlay opacity-80">
         <VelocityText baseVelocity={-2}>Creative Developer —</VelocityText>
         <VelocityText baseVelocity={2}>Visual Designer —</VelocityText>
      </div>

      {/* Intro Text */}
      <div className="absolute bottom-20 left-6 md:left-20 max-w-md z-20">
         <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-lg md:text-xl font-light leading-relaxed text-neutral-400"
         >
            I craft digital experiences that blend <span className="text-white font-medium">art</span>, <span className="text-white font-medium">code</span>, and <span className="text-white font-medium">interaction</span>.
         </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
         className="absolute bottom-10 right-10 z-20 flex items-center gap-2 text-xs uppercase tracking-widest text-neutral-500"
         animate={{ y: [0, 10, 0] }}
         transition={{ repeat: Infinity, duration: 2 }}
      >
         Scroll <ArrowDown size={14} />
      </motion.div>

    </section>
  );
};

export default MarqueScroll;