import React, { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Play, Sparkles, Zap } from "lucide-react";

const Hero2 = () => {
  const containerRef = useRef(null);
  
  // --- Parallax & Mouse Move Logic ---
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  // Mouse Position for tilt effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5;
    const y = (e.clientY - top) / height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  // Smooth spring animation for tilt
  const springConfig = { damping: 30, stiffness: 200 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  // Background blobs move opposite to mouse for depth
  const bgX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, -20]), springConfig);
  const bgY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, -20]), springConfig);


  // --- Animation Variants ---
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0, filter: "blur(10px)" },
    visible: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
      transition: { type: "spring", bounce: 0.4, duration: 1 },
    },
  };

  return (
    <section 
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative min-h-[110vh] flex flex-col items-center justify-center bg-[#030014] text-white overflow-hidden pt-32 perspective-1000"
    >
      
      {/* --- Reactive Background Glows --- */}
      <motion.div 
        style={{ x: bgX, y: bgY, opacity }}
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[80vw] h-[80vh] bg-purple-600/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen" 
      />
      <motion.div 
        style={{ x: useTransform(bgX, v => -v), y: useTransform(bgY, v => -v), opacity }}
        className="absolute bottom-0 right-0 w-[50vw] h-[50vh] bg-cyan-500/15 blur-[120px] rounded-full pointer-events-none mix-blend-screen" 
      />
      {/* Grid overlay for tech feel */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] pointer-events-none"></div>


      {/* --- Main Content --- */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        style={{ y, opacity }} // Scroll parallax applied here
        className="relative z-20 text-center px-6 max-w-5xl mx-auto"
      >
        
        {/* Animated Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-900/10 text-purple-300 text-sm font-medium backdrop-blur-md shadow-[0_0_20px_-5px_rgba(168,85,247,0.4)]">
            <Sparkles size={16} className="text-purple-400 animate-pulse" />
            <span>Nebula Neural Engine v3.0 Released</span>
          </div>
        </motion.div>

        {/* Massive Headline with Gradient */}
        <motion.h1 
          variants={itemVariants}
          className="text-6xl md:text-9xl font-extrabold tracking-tighter mb-8 leading-[1]"
        >
          Hyper-Scale <br />
          <span className="relative inline-block">
             <span className="absolute -inset-2 bg-gradient-to-r from-purple-600 via-cyan-500 to-purple-600 blur-2xl opacity-30 animate-gradient-x"></span>
             <span className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-cyan-300 to-purple-400 animate-gradient-x">
                Intelligence.
             </span>
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          variants={itemVariants}
          className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Deploy autonomous AI agents that build, optimize, and scale your infrastructure. The future of automation is <span className="text-slate-200 font-semibold">self-evolving</span>.
        </motion.p>

        {/* Magnetic Buttons */}
        <motion.div 
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button 
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="group relative px-8 py-4 rounded-full bg-white text-black font-bold text-lg flex items-center justify-center gap-2 shadow-[0_0_30px_-5px_rgba(255,255,255,0.5)] overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">Start Free Trial <ArrowRight size={20} /></span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent transition-transform duration-700 ease-in-out z-0" />
          </motion.button>
          
          <motion.button 
             whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.1)" }} whileTap={{ scale: 0.95 }}
            className="px-8 py-4 rounded-full border border-white/10 bg-white/5 text-white font-medium text-lg flex items-center justify-center gap-2 backdrop-blur-md transition-colors"
          >
            <Play size={20} fill="currentColor" /> Watch Keynote
          </motion.button>
        </motion.div>

      </motion.div>

      {/* --- 3D Interactive Visual (The "AI Core") --- */}
      <motion.div
        style={{ rotateX, rotateY, opacity }}
        initial={{ opacity: 0, scale: 0.8, y: 100 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 1.2, type: "spring" }}
        className="mt-24 relative z-10 w-full max-w-4xl aspect-[16/9] perspective-1000 pointer-events-none"
      >
         {/* The Glowing Interface Container */}
        <div 
            className="w-full h-full rounded-3xl border border-white/20 bg-[#0f0728]/40 backdrop-blur-xl p-8 shadow-2xl relative overflow-hidden"
            style={{ transformStyle: "preserve-3d", transform: "translateZ(0)" }}
        >
            {/* Inner Glow pulsing */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-cyan-500/30 blur-[100px] rounded-full animate-pulse-slow mix-blend-screen"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100px] h-[100px] bg-purple-500/40 blur-[80px] rounded-full animate-pulse-slow delay-700 mix-blend-screen"></div>
            
            {/* Floating Elements (Parallax Effect inside) */}
            <motion.div style={{ x: useTransform(mouseX, [-0.5, 0.5], [20, -20]), y: useTransform(mouseY, [-0.5, 0.5], [10, -10]) }} className="absolute top-10 left-10 p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-3 shadow-lg">
                <Zap className="text-cyan-400" size={20} /> <span className="text-sm font-mono text-cyan-200">AI Processing: 99.8%</span>
            </motion.div>
            
            <motion.div style={{ x: useTransform(mouseX, [-0.5, 0.5], [-30, 30]), y: useTransform(mouseY, [-0.5, 0.5], [20, -20]) }} className="absolute bottom-20 right-20 p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-md flex items-center gap-3 shadow-lg">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div> <span className="text-sm font-mono text-slate-300">Neural Nodes Online</span>
            </motion.div>

            {/* Center Grid Visual */}
             <div className="absolute inset-0 flex items-center justify-center opacity-30">
                <div className="w-[80%] h-[80%] bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:2rem_2rem] border border-white/10 rounded-xl mask-radial"></div>
            </div>

             {/* Scanline Effect */}
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent bg-[length:100%_4px] animate-scanline pointer-events-none"></div>

        </div>
         {/* Reflection/Glow underneath the 3D element */}
         <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-[80%] h-[100px] bg-gradient-to-r from-purple-600/30 to-cyan-600/30 blur-[100px] rounded-[100%] -z-10"></div>
      </motion.div>

      {/* Custom Tailwind Animations for this component */}
      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 5s ease infinite;
        }
        @keyframes pulse-slow {
            0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
            50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.2); }
        }
        .animate-pulse-slow {
            animation: pulse-slow 4s ease-in-out infinite;
        }
        @keyframes scanline {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
        }
        .animate-scanline {
            animation: scanline 8s linear infinite;
        }
        .mask-radial {
            -webkit-mask-image: radial-gradient(circle at center, black 40%, transparent 100%);
        }
      `}</style>
    </section>
  );
};

export default Hero2;