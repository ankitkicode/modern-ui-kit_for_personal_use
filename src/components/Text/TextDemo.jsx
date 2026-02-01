import React, { useState, useEffect, useRef } from "react";
import { 
  motion, useScroll, useTransform, useSpring, 
  useMotionValue, useMotionTemplate, useVelocity, useAnimationFrame 
} from "framer-motion";
import { Type, ArrowDown } from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-12 border-b border-white/5 pb-4 flex items-center gap-2">
      <Type size={14} /> {title}
    </h3>
    <div className="flex flex-col gap-16">
      {children}
    </div>
  </div>
);

// --- 1. SCRAMBLE TEXT (Matrix Style) ---
const ScrambleText = ({ text, className = "" }) => {
  const [display, setDisplay] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890!@#$%^&*()_+";

  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text.split("").map((letter, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          }).join("")
      );
      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3;
    }, 30);
  };

  return (
    <span onMouseEnter={scramble} className={`cursor-pointer font-mono ${className}`}>
      {display}
    </span>
  );
};

// --- 2. HOVER STAGGER (Letters Jump) ---
const HoverStagger = ({ text }) => {
  return (
    <motion.div className="flex overflow-hidden cursor-pointer" whileHover="hover">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          variants={{ hover: { y: -5 } }}
          transition={{ duration: 0.2, delay: i * 0.02, type: "spring", stiffness: 300 }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </motion.div>
  );
};

// --- 3. TYPEWRITER EFFECT ---
const Typewriter = ({ text, speed = 50 }) => {
  const [displayedText, setDisplayedText] = useState("");
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
      } else {
        clearInterval(timer);
      }
    }, speed);
    return () => clearInterval(timer);
  }, [text, speed]);

  return (
    <span className="font-mono">
      {displayedText}<span className="animate-pulse">_</span>
    </span>
  );
};

// --- 4. SCROLL GRADIENT REVEAL ---
const ScrollRevealText = ({ children }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0.3, 0.7], [0.1, 1]);
  return (
    <motion.h2 ref={ref} style={{ opacity }} className="text-4xl md:text-6xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-zinc-800">
      {children}
    </motion.h2>
  );
};

// --- 5. VARIABLE FONT (Mouse Weight) ---
const VariableFontText = ({ text }) => {
  const ref = useRef(null);
  const mouseX = useMotionValue(0);
  const smoothWeight = useSpring(mouseX, { stiffness: 50, damping: 20 });
  const weight = useTransform(smoothWeight, [-300, 300], [100, 900]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const center = rect.left + rect.width / 2;
    mouseX.set(e.clientX - center);
  };

  return (
    <motion.h1
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => mouseX.set(0)}
      style={{ fontWeight: weight }}
      className="text-6xl md:text-8xl cursor-default text-center w-full transition-colors hover:text-white text-zinc-400"
    >
      {text}
    </motion.h1>
  );
};

// --- 6. MASKED WORD REVEAL ---
const MaskedReveal = ({ text, delay = 0 }) => {
  const words = text.split(" ");
  return (
    <div className="flex flex-wrap gap-x-3 gap-y-1">
      {words.map((word, i) => (
        <div key={i} className="overflow-hidden">
          <motion.span
            initial={{ y: "100%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: delay + (i * 0.05), ease: [0.33, 1, 0.68, 1] }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </div>
      ))}
    </div>
  );
};

// --- 7. INFINITE MARQUEE ---
const Marquee = ({ text }) => {
  return (
    <div className="overflow-hidden whitespace-nowrap flex gap-8 w-full border-y border-white/10 py-4">
      <motion.div 
        className="flex gap-8 text-4xl font-bold uppercase tracking-tighter text-transparent stroke-text"
        animate={{ x: "-50%" }}
        transition={{ duration: 10, ease: "linear", repeat: Infinity }}
      >
        <span>{text}</span><span>{text}</span><span>{text}</span><span>{text}</span>
      </motion.div>
      <style jsx>{`.stroke-text { -webkit-text-stroke: 1px rgba(255,255,255,0.3); }`}</style>
    </div>
  );
};

// --- 8. AURORA GRADIENT TEXT ---
const AuroraText = ({ text }) => {
  return (
    <h1 className="text-5xl md:text-7xl font-bold tracking-tighter bg-clip-text text-transparent bg-[linear-gradient(to_right,#ec4899,#8b5cf6,#3b82f6,#ec4899)] [background-size:200%_auto] animate-gradient-x">
      {text}
    </h1>
  );
};

// --- 9. WORD ROTATOR (Vertical Carousel) ---
const WordRotator = () => {
  const words = ["Better", "Faster", "Stronger", "Smarter"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-4xl md:text-6xl font-bold flex items-center gap-3">
      <span>Build</span>
      <div className="h-[1.2em] overflow-hidden relative w-[250px]">
        <motion.div
          key={index}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.5, ease: "backOut" }}
          className="absolute top-0 left-0 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"
        >
          {words[index]}
        </motion.div>
      </div>
    </div>
  );
};

// --- 10. VELOCITY SCROLL (Skew on Scroll) ---
const VelocityScroll = ({ text }) => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const skew = useTransform(scrollVelocity, [-1000, 1000], [-20, 20]);
  const x = useTransform(scrollY, [0, 1000], [0, -200]);

  return (
    <div className="overflow-hidden">
      <motion.h1 style={{ skew, x }} className="text-8xl md:text-[10rem] font-black uppercase whitespace-nowrap opacity-20">
        {text} — {text}
      </motion.h1>
    </div>
  );
};

// --- 11. SPOTLIGHT REVEAL (Flashlight) ---
const SpotlightText = ({ text }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div 
      onMouseMove={handleMouseMove} 
      className="relative text-5xl md:text-7xl font-bold tracking-tighter cursor-default overflow-hidden bg-black py-4"
    >
      <span className="text-zinc-900 absolute inset-0 py-4">{text}</span>
      <motion.span 
        className="relative z-10 text-white"
        style={{
          maskImage: useMotionTemplate`radial-gradient(100px circle at ${mouseX}px ${mouseY}px, white, transparent)`,
          WebkitMaskImage: useMotionTemplate`radial-gradient(100px circle at ${mouseX}px ${mouseY}px, white, transparent)`
        }}
      >
        {text}
      </motion.span>
    </div>
  );
};

// --- MAIN PAGE ---
const TextDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20 overflow-x-hidden">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-24">
           <span className="text-purple-500 font-mono text-xs uppercase tracking-widest mb-4 block">
              // Component_Library_v3.0
           </span>
           <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8">
             Text <span className="text-zinc-600">FX.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-xl border-l-2 border-zinc-800 pl-6">
             Advanced kinetic typography for headlines, captions, and interactive elements.
           </p>
        </div>

        <div className="grid grid-cols-1 gap-20">

          {/* 1. HERO & LANDING */}
          <Section title="01 — Hero Headlines">
             <div>
                <span className="text-xs text-zinc-500 mb-2 block font-mono">01. LINEAR GRADIENT</span>
                <h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40">
                   Build faster. <br/> Ship better.
                </h2>
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">02. MASKED WORD REVEAL</span>
                <div className="text-3xl md:text-5xl font-light leading-tight">
                   <MaskedReveal text="Design is intelligence made visible." />
                </div>
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-2 block font-mono">03. AURORA GRADIENT</span>
                <AuroraText text="Creative Labs" />
             </div>
          </Section>

          {/* 2. INTERACTIVE */}
          <Section title="02 — Interactive (Mouse Driven)">
             <div className="w-full flex flex-col items-center">
                <span className="text-xs text-zinc-500 mb-4 block font-mono">01. VARIABLE WEIGHT (HOVER)</span>
                <VariableFontText text="INTERACTION" />
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">02. DECRYPTION SCRAMBLE</span>
                <div className="text-3xl text-green-500 mb-2">
                   <ScrambleText text="SYSTEM_ACCESS_GRANTED" />
                </div>
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">03. SPOTLIGHT REVEAL</span>
                <SpotlightText text="HIDDEN TRUTH" />
             </div>
          </Section>

          {/* 3. SCROLL DRIVEN */}
          <Section title="03 — Scroll Driven FX">
             <div className="py-10">
                <span className="text-xs text-zinc-500 mb-4 block font-mono">01. SCROLL OPACITY REVEAL</span>
                <ScrollRevealText>
                   Great typography is invisible. <br/> It just feels right.
                </ScrollRevealText>
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">02. VELOCITY SKEW</span>
                <VelocityScroll text="SCROLL FAST" />
             </div>
          </Section>

          {/* 4. UTILITY / DYNAMIC */}
          <Section title="04 — Dynamic Data">
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">01. ROTATING WORDS</span>
                <WordRotator />
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">02. TYPEWRITER</span>
                <div className="bg-zinc-900 p-6 rounded-xl border border-zinc-800 font-mono text-green-400">
                   <span>$ </span>
                   <Typewriter text="npm install @motion/library" />
                </div>
             </div>
          </Section>

          {/* 5. CREATIVE / GLITCH */}
          <Section title="05 — Creative & Glitch">
             <div>
                <span className="text-xs text-zinc-500 mb-8 block font-mono">01. CSS GLITCH</span>
                <h2 className="glitch text-6xl font-black uppercase tracking-widest relative inline-block text-white" data-text="CYBERPUNK">
                   CYBERPUNK
                </h2>
             </div>
             <div>
                <span className="text-xs text-zinc-500 mb-4 block font-mono">02. INFINITE MARQUEE</span>
                <Marquee text="CREATIVE • DEVELOPER • DESIGNER • " />
             </div>
          </Section>

        </div>
      </div>

      <style jsx>{`
         .glitch { position: relative; }
         .glitch::before, .glitch::after {
            content: attr(data-text); position: absolute; top: 0; left: 0; width: 100%; height: 100%;
         }
         .glitch::before {
            left: 2px; text-shadow: -1px 0 #ff00c1; clip: rect(44px, 450px, 56px, 0); animation: glitch-anim 5s infinite linear alternate-reverse;
         }
         .glitch::after {
            left: -2px; text-shadow: -1px 0 #00fff9; clip: rect(44px, 450px, 56px, 0); animation: glitch-anim2 5s infinite linear alternate-reverse;
         }
         @keyframes glitch-anim {
            0% { clip: rect(35px, 9999px, 16px, 0); } 20% { clip: rect(74px, 9999px, 86px, 0); } 40% { clip: rect(18px, 9999px, 6px, 0); } 60% { clip: rect(62px, 9999px, 14px, 0); } 80% { clip: rect(2px, 9999px, 85px, 0); } 100% { clip: rect(54px, 9999px, 20px, 0); }
         }
         @keyframes glitch-anim2 {
            0% { clip: rect(66px, 9999px, 80px, 0); } 20% { clip: rect(4px, 9999px, 20px, 0); } 40% { clip: rect(55px, 9999px, 12px, 0); } 60% { clip: rect(2px, 9999px, 46px, 0); } 80% { clip: rect(10px, 9999px, 5px, 0); } 100% { clip: rect(78px, 9999px, 35px, 0); }
         }
         @keyframes gradient-x {
            0%, 100% { background-position: 0% 50%; } 50% { background-position: 100% 50%; }
         }
         .animate-gradient-x { animation: gradient-x 3s ease infinite; }
      `}</style>
    </div>
  );
};

export default TextDemo;