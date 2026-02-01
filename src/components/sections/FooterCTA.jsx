import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from "framer-motion";
import { ArrowRight, Send, Twitter, Github, Linkedin, Cpu } from "lucide-react";

// --- COMPONENT: Magnetic Button ---
const MagneticButton = ({ children, className = "" }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  function handleMouseMove({ clientX, clientY }) {
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    x.set((clientX - centerX) * 0.3); // Strength of pull
    y.set((clientY - centerY) * 0.3);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseX, y: mouseY }}
      className={`relative group ${className}`}
    >
      {children}
    </motion.button>
  );
};

// --- COMPONENT: Warp Background ---
const WarpBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* Central Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-600/20 blur-[100px] rounded-full mix-blend-screen animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-cyan-500/20 blur-[80px] rounded-full mix-blend-screen animate-pulse-slow delay-1000"></div>
        
        {/* Radial Grid Lines */}
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,transparent_0%,#030014_100%),repeating-conic-gradient(from_0deg,#fff_0deg,#fff_1deg,transparent_1deg,transparent_15deg)] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_70%)] animate-spin-super-slow"></div>
    </div>
  );
};

const FooterCTA = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ["start end", "end end"] });
  const yText = useTransform(scrollYProgress, [0, 1], [-100, 0]);

  return (
    <section ref={containerRef} className="bg-[#030014] text-white overflow-hidden relative">
      
      {/* --- PART 1: THE CTA (Call To Action) --- */}
      <div className="relative pt-32 pb-40 px-6 border-b border-white/5">
        <WarpBackground />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-purple-500/30 bg-purple-900/10 text-purple-300 text-xs font-mono mb-8"
           >
              <span className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></span>
              Deployment Ready
           </motion.div>

           <motion.h2 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 leading-tight"
           >
             Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">impossible.</span> <br/>
             Ship it today.
           </motion.h2>
           
           <motion.p 
             initial={{ opacity: 0 }}
             whileInView={{ opacity: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="text-lg text-slate-400 mb-12 max-w-2xl mx-auto"
           >
             Join 10,000+ developers building the next generation of AI applications on Nebula. Start your free trial, no credit card required.
           </motion.p>
           
           <div className="flex justify-center">
             <MagneticButton className="px-10 py-5 rounded-full bg-white text-black font-bold text-xl flex items-center gap-3 shadow-[0_0_50px_-10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_80px_-10px_rgba(168,85,247,0.5)] transition-shadow duration-500">
                Start Building Now <ArrowRight size={24} />
             </MagneticButton>
           </div>
        </div>
      </div>


      {/* --- PART 2: THE FOOTER --- */}
      <div className="pt-24  px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-24">
             {/* Brand Column */}
             <div className="md:col-span-4 space-y-6">
                <div className="flex items-center gap-2 font-bold text-2xl tracking-tight text-white">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center">
                    <Cpu size={18} className="text-white" />
                  </div>
                  NEBULA
                </div>
                <p className="text-slate-400 leading-relaxed pr-8">
                   The operating system for the intelligent web. We provide the infrastructure for autonomous agents and neural compute.
                </p>
                <div className="flex gap-4">
                   {[Twitter, Github, Linkedin].map((Icon, i) => (
                      <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/10 hover:scale-110 transition-all">
                         <Icon size={18} />
                      </a>
                   ))}
                </div>
             </div>

             {/* Links Columns */}
             <div className="md:col-span-2 md:col-start-6">
                <h4 className="font-bold text-white mb-6">Product</h4>
                <ul className="space-y-4 text-sm text-slate-400">
                   {["Features", "Integrations", "Pricing", "Changelog", "Docs"].map(link => (
                      <li key={link}><a href="#" className="hover:text-cyan-400 transition-colors">{link}</a></li>
                   ))}
                </ul>
             </div>

             <div className="md:col-span-2">
                <h4 className="font-bold text-white mb-6">Company</h4>
                <ul className="space-y-4 text-sm text-slate-400">
                   {["About", "Blog", "Careers", "Customers", "Brand"].map(link => (
                      <li key={link}><a href="#" className="hover:text-purple-400 transition-colors">{link}</a></li>
                   ))}
                </ul>
             </div>

             {/* Newsletter Column */}
             <div className="md:col-span-3">
                <h4 className="font-bold text-white mb-6">Subscribe</h4>
                <p className="text-slate-400 text-sm mb-4">
                   Get the latest updates on AI infrastructure.
                </p>
                <div className="flex gap-2 relative">
                   <input 
                      type="email" 
                      placeholder="Enter email" 
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-purple-500 transition-colors"
                   />
                   <button className="absolute right-1 top-1 bottom-1 px-3 bg-purple-600 rounded-md text-white hover:bg-purple-500 transition-colors">
                      <Send size={16} />
                   </button>
                </div>
             </div>
          </div>

          {/* Bottom Bar */}
          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-mono">
             <p>© 2025 Nebula Inc. All rights reserved.</p>
             <div className="flex gap-8">
                <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                <a href="#" className="hover:text-white transition-colors">Security</a>
                <div className="flex items-center gap-2">
                   <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                   System Operational
                </div>
             </div>
          </div>

        </div>
        
        {/* MASSIVE BRAND WATERMARK */}
        <div className="relative w-full overflow-hidden mt-20 opacity-20 pointer-events-none select-none">
           <motion.h1 
              style={{ y: yText }}
              className="text-[20vw] font-bold text-center leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white/10 to-transparent"
           >
              NEBULA
           </motion.h1>
        </div>

      </div>

      <style jsx>{`
         @keyframes spin-super-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
         }
         .animate-spin-super-slow {
            animation: spin-super-slow 60s linear infinite;
         }
         @keyframes pulse-slow {
             0%, 100% { opacity: 0.5; transform: translate(-50%, -50%) scale(1); }
             50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.1); }
         }
         .animate-pulse-slow {
             animation: pulse-slow 4s ease-in-out infinite;
         }
      `}</style>
    </section>
  );
};

export default FooterCTA;