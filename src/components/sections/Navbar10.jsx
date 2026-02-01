import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Search, ArrowRight } from "lucide-react";

const navLinks = [
  { title: "Projects", href: "#" },
  { title: "Expertise", href: "#" },
  { title: "Studio", href: "#" },
  { title: "News", href: "#" },
  { title: "Contact", href: "#" },
];

const Navbar10 = () => {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // Smart Hide Logic
  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious();
    if (latest > previous && latest > 150 && !menuOpen) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <>
      {/* --- MAIN NAVBAR --- */}
      <motion.nav
        variants={{
          visible: { y: 0 },
          hidden: { y: "-100%" },
        }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
        className="fixed top-0 w-full z-[60] px-6 md:px-12 py-6 mix-blend-difference text-white"
      >
        <div className="flex justify-between items-center">
          
          {/* Left: Animated Menu Button */}
          <button 
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex items-center gap-4 group focus:outline-none"
          >
             <div className="flex flex-col gap-1.5 w-8">
                <motion.span 
                  animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? 6 : 0 }}
                  className="w-full h-[2px] bg-white block transition-transform origin-center"
                />
                <motion.span 
                  animate={{ opacity: menuOpen ? 0 : 1 }}
                  className="w-2/3 h-[2px] bg-white block transition-all group-hover:w-full"
                />
                <motion.span 
                  animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? -6 : 0 }}
                  className="w-full h-[2px] bg-white block transition-transform origin-center"
                />
             </div>
             <span className="text-xs font-mono uppercase tracking-[0.2em] hidden md:block">
                {menuOpen ? "Close" : "Menu"}
             </span>
          </button>

          {/* Center: Brand */}
          <div className="absolute left-1/2 -translate-x-1/2">
             <a href="#" className="text-2xl font-bold tracking-[0.5em] uppercase hover:opacity-80 transition-opacity">
                Arch.
             </a>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-8">
             <button className="hidden md:flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-neutral-300 transition-colors">
                Enquire <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
             </button>
             <Search size={20} className="cursor-pointer hover:scale-110 transition-transform" />
          </div>

        </div>
      </motion.nav>

      {/* --- FULL SCREEN OVERLAY MENU --- */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-50 bg-[#1a1a1a] text-[#F5F5F0] flex flex-col justify-center px-6 md:px-20"
          >
             <div className="grid grid-cols-1 lg:grid-cols-12 w-full max-w-[1600px] mx-auto h-full pt-32 pb-12">
                
                {/* Links Area */}
                <div className="lg:col-span-8 flex flex-col justify-center">
                   {navLinks.map((link, i) => (
                      <motion.a
                        key={link.title}
                        href={link.href}
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + (i * 0.1), duration: 0.5 }}
                        onClick={() => setMenuOpen(false)}
                        className="group flex items-center gap-4 text-5xl md:text-8xl font-serif italic mb-4 overflow-hidden"
                      >
                         <span className="text-xs font-sans font-normal opacity-50 group-hover:text-[#F5F5F0] transition-colors mt-2">
                            0{i + 1}
                         </span>
                         <span className="group-hover:translate-x-4 transition-transform duration-500 text-neutral-500 group-hover:text-white">
                            {link.title}
                         </span>
                      </motion.a>
                   ))}
                </div>

                {/* Info Area */}
                <div className="lg:col-span-4 flex flex-col justify-end mt-12 lg:mt-0 border-t lg:border-t-0 lg:border-l border-white/10 pt-8 lg:pl-12">
                   <div className="mb-12">
                      <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Office</h4>
                      <p className="text-xl font-light leading-relaxed">
                         12 Bahnhofstrasse<br/>
                         Zurich, 8001<br/>
                         Switzerland
                      </p>
                   </div>
                   <div>
                      <h4 className="text-xs uppercase tracking-widest text-neutral-500 mb-4">Get in touch</h4>
                      <a href="mailto:hello@arch.com" className="flex items-center gap-2 text-xl hover:underline underline-offset-4">
                         hello@arch.com <ArrowRight size={18} />
                      </a>
                   </div>
                </div>

             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar10;