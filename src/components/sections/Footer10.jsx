import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowUp, ArrowRight, Mail } from "lucide-react";

// --- SUB-COMPONENT: Live Clock ---
const SwissClock = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      // Set to Zurich Time
      const options = { timeZone: 'Europe/Zurich', hour: '2-digit', minute: '2-digit' };
      setTime(now.toLocaleTimeString('en-US', options));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest opacity-60">
       <div className="w-2 h-2 bg-[#F5F5F0] rounded-full animate-pulse"></div>
       Zürich, CH — {time}
    </div>
  );
};

const Footer10 = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#1a1a1a] text-[#F5F5F0] pt-20 border-t border-white/10 flex flex-col justify-between min-h-screen">
       
       {/* 1. TOP UTILITY BAR */}
       <div className="px-6 md:px-20 flex justify-between items-center mb-20">
          <SwissClock />
          <button 
             onClick={scrollToTop}
             className="group flex items-center gap-2 text-xs font-mono uppercase tracking-widest hover:text-white transition-colors"
          >
             Back to Top 
             <div className="w-8 h-8 border border-white/20 rounded-full flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">
                <ArrowUp size={14} />
             </div>
          </button>
       </div>

       {/* 2. MAIN CONTENT GRID */}
       <div className="px-6 md:px-20 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 mb-32">
          
          {/* Brand Statement */}
          <div className="lg:col-span-5">
             <h2 className="text-3xl font-light leading-relaxed mb-8 text-neutral-400">
                <span className="text-white">ARCH.</span> is a multidisciplinary studio focused on the intersection of light, space, and human interaction.
             </h2>
             <div className="flex gap-4">
                <input 
                   type="email" 
                   placeholder="Subscribe to our newsletter" 
                   className="bg-transparent border-b border-white/20 py-2 w-full max-w-xs focus:outline-none focus:border-white transition-colors placeholder:text-neutral-600 text-sm font-mono"
                />
                <button className="text-xs uppercase tracking-widest hover:opacity-70">
                   Submit
                </button>
             </div>
          </div>

          {/* Links Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-12 text-sm font-mono uppercase tracking-widest text-neutral-500">
             
             <div className="flex flex-col gap-4">
                <span className="text-white border-b border-white/10 pb-4 mb-2">Sitemap</span>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Projects</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Studio</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Expertise</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">News</a>
             </div>

             <div className="flex flex-col gap-4">
                <span className="text-white border-b border-white/10 pb-4 mb-2">Socials</span>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Instagram</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">LinkedIn</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Behance</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Pinterest</a>
             </div>

             <div className="flex flex-col gap-4">
                <span className="text-white border-b border-white/10 pb-4 mb-2">Legal</span>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Privacy</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Cookies</a>
                <a href="#" className="hover:text-white hover:translate-x-2 transition-all">Terms</a>
             </div>

          </div>
       </div>

       {/* 3. MASSIVE CTA (The "Big Link") */}
       <a href="#" className="group relative w-full border-t border-white/10 overflow-hidden cursor-pointer">
          <div className="absolute inset-0 bg-[#F5F5F0] translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.76,0,0.24,1]"></div>
          
          <div className="relative z-10 px-6 md:px-20 py-16 md:py-24 flex justify-between items-end">
             <div>
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 group-hover:text-black mb-4 block transition-colors">
                   Have an idea?
                </span>
                <h1 className="text-[10vw] leading-[0.8] font-serif italic group-hover:text-black transition-colors duration-500">
                   Start Project
                </h1>
             </div>
             
             <div className="w-24 h-24 rounded-full border border-white/20 group-hover:border-black/20 flex items-center justify-center transition-colors duration-500">
                <ArrowRight size={32} className="group-hover:text-black group-hover:-rotate-45 transition-transform duration-500" />
             </div>
          </div>
       </a>

       {/* 4. BOTTOM COPYRIGHT */}
       <div className="bg-[#111] px-6 md:px-20 py-4 flex justify-between items-center text-[10px] font-mono uppercase tracking-widest text-white/20">
          <span>© 2025 ARCH. Architecture Studio.</span>
          <span>All Rights Reserved.</span>
       </div>

    </footer>
  );
};

export default Footer10;