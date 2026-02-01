import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, TrendingUp, Wallet, Globe, Shield } from "lucide-react";
import PhysicsCard from "../cards/PhysicsCard";
// --- ANIMATION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: { type: "spring", stiffness: 100 }
  },
};

// --- COMPONENT: FLOATING BADGE (Parallax) ---
const FloatingBadge = ({ icon: Icon, text, amount, className, delay, yOffset = 10 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20, scale: 0.8 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    transition={{ delay: delay, duration: 0.5 }}
    className={`absolute z-30 ${className}`}
  >
    <motion.div
      animate={{ y: [-yOffset, yOffset, -yOffset] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: delay }}
      className="flex items-center gap-3 bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 p-3 pr-5 rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-emerald-500/20 to-teal-500/20 flex items-center justify-center text-emerald-400 border border-emerald-500/10">
        <Icon size={18} />
      </div>
      <div>
        <p className="text-[10px] uppercase tracking-wider text-zinc-500 font-bold">{text}</p>
        <p className="text-sm text-white font-bold font-mono">{amount}</p>
      </div>
    </motion.div>
  </motion.div>
);

// --- COMPONENT: ORBITING ICON ---
const OrbitingIcon = ({ icon: Icon, angle, radius, duration, delay }) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-0">
      <motion.div
        style={{ width: radius * 2, height: radius * 2 }}
        animate={{ rotate: 360 }}
        transition={{ duration: duration, repeat: Infinity, ease: "linear", delay: delay }}
        className="rounded-full border border-white/5 relative"
      >
        <motion.div
           className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#02040a] border border-white/10 p-2 rounded-full text-zinc-400"
           style={{ transformOrigin: "center center" }}
           animate={{ rotate: -360 }} // Counter-rotate to keep icon upright
           transition={{ duration: duration, repeat: Infinity, ease: "linear", delay: delay }}
        >
           <Icon size={14} />
        </motion.div>
      </motion.div>
    </div>
  );
};

// --- MAIN COMPONENT ---
const Hero11 = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-[110vh] flex items-center justify-center overflow-hidden bg-[#02040a]">
         
         {/* 1. ANIMATED BACKGROUND FLOOR */}
         <div className="absolute inset-0 pointer-events-none">
            {/* Moving Grid */}
            <div className="absolute bottom-[-20%] left-[-50%] right-[-50%] h-[800px] bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:50px_50px] [transform:perspective(1000px)_rotateX(60deg)] animate-grid-move mask-image-gradient"></div>
            
            {/* Ambient Spotlights */}
            <div className="absolute top-[-10%] left-[10%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
            <div className="absolute bottom-[0%] right-[0%] w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[100px]"></div>
            
            {/* Cinematic Noise */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
         </div>

         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center relative z-10">
            
            {/* 2. LEFT CONTENT (Staggered Entry) */}
            <motion.div 
               variants={containerVariants}
               initial="hidden"
               animate="visible"
            >
               {/* Animated Badge */}
               <motion.div variants={itemVariants}>
                 <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-900/10 text-emerald-400 text-xs font-mono uppercase tracking-widest mb-8 hover:bg-emerald-900/20 transition-colors cursor-default shadow-[0_0_20px_-5px_rgba(16,185,129,0.3)]">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                    </span>
                    System V3.0 Live
                 </div>
               </motion.div>

               {/* Headline */}
               <motion.h1 variants={itemVariants} className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-[0.95]">
                  Finance <br/>
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-200 to-emerald-400 animate-gradient-x bg-[length:200%_auto]">
                     Without Limits
                  </span>
               </motion.h1>
               
               <motion.p variants={itemVariants} className="text-lg text-zinc-400 mb-10 max-w-lg leading-relaxed border-l-2 border-zinc-800 pl-6">
                  Experience a financial operating system designed for scale. 
                  Instant liquidity, automated yield, and zero-fee global transfers.
               </motion.p>

               {/* Magnetic Buttons */}
               <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 mb-12">
                  <button className="group relative px-8 py-4 bg-emerald-500 text-[#02040a] font-bold rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_40px_-10px_#10b981]">
                     <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                     <span className="relative flex items-center gap-2">
                        Open Account <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                     </span>
                  </button>
                  
                  <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-medium rounded-full hover:bg-white/10 transition-colors backdrop-blur-md flex items-center gap-2">
                     Contact Sales
                  </button>
               </motion.div>

               {/* Social Proof */}
               <motion.div variants={itemVariants} className="flex items-center gap-4">
                  <div className="flex -space-x-3">
                     {[1,2,3,4].map((i) => (
                        <div key={i} className="w-10 h-10 rounded-full border-2 border-[#02040a] bg-zinc-800 overflow-hidden relative">
                           <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="User" className="w-full h-full object-cover grayscale opacity-70" />
                        </div>
                     ))}
                     <div className="w-10 h-10 rounded-full border-2 border-[#02040a] bg-zinc-800 flex items-center justify-center text-xs font-bold text-white">
                        +2k
                     </div>
                  </div>
                  <div className="text-sm">
                     <span className="block text-white font-bold">TrustPilot 4.9/5</span>
                     <span className="text-zinc-500 text-xs">Based on verified reviews</span>
                  </div>
               </motion.div>
            </motion.div>

            {/* 3. RIGHT VISUALS (Complex 3D Scene) */}
            <div className="relative h-[600px] flex items-center justify-center perspective-1000">
               
               {/* Orbits */}
               <OrbitingIcon icon={Globe} radius={280} duration={40} delay={0} />
               <OrbitingIcon icon={Shield} radius={220} duration={30} delay={2} />
               <OrbitingIcon icon={Wallet} radius={160} duration={20} delay={5} />

               {/* Main 3D Card */}
               <div className="relative z-20 transform transition-transform hover:scale-105 duration-500">
                  <PhysicsCard />
                  
                  {/* Card Reflection (Floor) */}
                  <div className="absolute -bottom-10 left-0 right-0 h-10 bg-gradient-to-t from-transparent to-emerald-500/10 blur-xl opacity-50 transform scale-y-[-1]"></div>
               </div>

               {/* Floating Badges (Decorations) */}
               <FloatingBadge 
                  icon={TrendingUp} 
                  text="Yield Earned" 
                  amount="+ $420.50" 
                  className="-top-8 -right-8" 
                  delay={1}
                  yOffset={15}
               />
               <FloatingBadge 
                  icon={CheckCircle2} 
                  text="Transfer Complete" 
                  amount="$8,500.00" 
                  className="bottom-8 -left-12" 
                  delay={1.5}
                  yOffset={-15}
               />

               {/* Core Glow */}
               <div className="absolute z-0 w-[200px] h-[200px] bg-emerald-500/30 rounded-full blur-[80px] animate-pulse"></div>
            </div>

         </div>

         {/* STYLES & ANIMATIONS */}
         <style jsx>{`
            .mask-image-gradient {
               mask-image: linear-gradient(to top, black 20%, transparent 100%);
            }
            @keyframes grid-move {
               0% { background-position: 0 0; }
               100% { background-position: 0 100px; }
            }
            .animate-grid-move {
               animation: grid-move 20s linear infinite;
            }
            @keyframes gradient-x {
               0%, 100% { background-position: 0% 50%; }
               50% { background-position: 100% 50%; }
            }
            .animate-gradient-x {
               animation: gradient-x 3s ease infinite;
            }
            .animate-pulse-slow {
               animation: pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
            }
         `}</style>
    </section>
  );
};

export default Hero11;