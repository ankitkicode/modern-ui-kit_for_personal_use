import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Copy, Check } from "lucide-react";

// --- SUB-COMPONENT: Live Clock ---
const TimeDisplay = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { 
        hour: "2-digit", 
        minute: "2-digit", 
        hour12: true 
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 w-fit">
       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
       <span className="font-mono text-xs text-neutral-400">Bhopal, India</span>
       <span className="font-mono text-xs text-white ml-2">{time}</span>
    </div>
  );
};

// --- SUB-COMPONENT: Magnetic CTA Button ---
const MagneticButton = () => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const center = { x: left + width / 2, y: top + height / 2 };
    const distance = { x: clientX - center.x, y: clientY - center.y };
    
    // Magnetic pull strength
    x.set(distance.x * 0.35);
    y.set(distance.y * 0.35);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a 
      href="mailto:hello@alex.dev"
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: mouseX, y: mouseY }}
      className="relative group flex items-center justify-center w-40 h-40 md:w-56 md:h-56 rounded-full bg-white text-black cursor-pointer hover:scale-110 transition-transform duration-500"
    >
       <div className="relative z-10 flex flex-col items-center gap-1 overflow-hidden">
          <span className="text-sm font-bold uppercase tracking-widest group-hover:-translate-y-10 transition-transform duration-300">Get in touch</span>
          <div className="absolute top-full text-4xl group-hover:-translate-y-8 transition-transform duration-300">
             <ArrowUpRight size={48} />
          </div>
       </div>
    </motion.a>
  );
};

// --- SUB-COMPONENT: Social Link ---
const SocialLink = ({ label, href }) => (
  <a href={href} className="group flex items-center justify-between py-4 border-b border-white/10 hover:px-4 hover:bg-white/5 transition-all duration-300">
     <span className="text-xl md:text-2xl font-light text-neutral-300 group-hover:text-white transition-colors">{label}</span>
     <ArrowUpRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={20} />
  </a>
);

const Footer6 = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("hello@alex.dev");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="bg-[#050505] text-[#e1e1e1] relative overflow-hidden">
       
       {/* Top Section */}
       <div className="pt-32 px-6 md:px-20 pb-20">
          <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-end">
             
             {/* Left: Heading & Time */}
             <div>
                <TimeDisplay />
                <h2 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mt-12 mb-8 leading-[0.9]">
                   Let's work <br/> 
                   <span className="text-neutral-600">together.</span>
                </h2>
             </div>

             {/* Right: Magnetic Button */}
             <div className="flex justify-start lg:justify-end">
                <MagneticButton />
             </div>

          </div>
       </div>

       {/* Middle Section: Links & Info */}
       <div className="border-t border-white/10 bg-[#0a0a0a]">
          <div className="max-w-[1600px] mx-auto px-6 md:px-20 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16">
             
             {/* Contact Info */}
             <div className="lg:col-span-4 space-y-8">
                <button 
                   onClick={handleCopy}
                   className="group flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors w-full md:w-auto"
                >
                   <div className="p-2 bg-white text-black rounded-full">
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                   </div>
                   <div className="text-left">
                      <span className="block text-xs uppercase tracking-widest text-neutral-500">Email Me</span>
                      <span className="block text-lg font-medium text-white">hello@alex.dev</span>
                   </div>
                </button>

                <div className="space-y-1 text-neutral-400 font-light">
                   <p>Based in Bhopal, India</p>
                   <p>Available for Freelance</p>
                </div>
             </div>

             {/* Links Column 1 */}
             <div className="lg:col-span-4 flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6 block">Socials</span>
                <SocialLink label="LinkedIn" href="#" />
                <SocialLink label="Twitter / X" href="#" />
                <SocialLink label="Instagram" href="#" />
                <SocialLink label="GitHub" href="#" />
             </div>

             {/* Links Column 2 */}
             <div className="lg:col-span-4 flex flex-col">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-6 block">Sitemap</span>
                <SocialLink label="Home" href="#" />
                <SocialLink label="Work" href="#" />
                <SocialLink label="About" href="#" />
                <SocialLink label="Process" href="#" />
             </div>

          </div>
       </div>

       {/* Bottom Bar */}
       <div className="px-6 md:px-20 py-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-neutral-600 border-t border-white/5">
          <p>© 2025 Alex_Dev Portfolio. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
             <a href="#" className="hover:text-white transition-colors">Privacy</a>
             <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
       </div>

    </footer>
  );
};

export default Footer6;