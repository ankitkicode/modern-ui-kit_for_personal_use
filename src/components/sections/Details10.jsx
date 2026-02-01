import React, { useRef } from "react";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Plus } from "lucide-react";

// --- SUB-COMPONENT: Highlighted Paragraph ---
const HighlightText = ({ children }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { margin: "-50% 0px -50% 0px" }); // Active when in center

  return (
    <motion.p
      ref={ref}
      animate={{ opacity: isInView ? 1 : 0.2, y: isInView ? 0 : 20 }}
      transition={{ duration: 0.8 }}
      className="text-2xl md:text-4xl font-light leading-tight mb-20 transition-colors"
    >
      {children}
    </motion.p>
  );
};

// --- SUB-COMPONENT: Animated Stat ---
const StatItem = ({ num, label, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay }}
    className="border-l border-black/10 pl-8 relative group"
  >
    <div className="absolute top-0 left-0 w-[1px] h-0 bg-black group-hover:h-full transition-all duration-700"></div>
    <span className="block text-6xl md:text-8xl font-serif mb-2">{num}</span>
    <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 group-hover:text-black transition-colors">{label}</span>
  </motion.div>
);

const Details10 = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const scaleImage = useTransform(scrollYProgress, [0, 1], [1.2, 1]);

  return (
    <section ref={containerRef} className="bg-[#F5F5F0] text-[#1a1a1a] py-32 relative border-b border-black/10">
      
      {/* Decorative Grid Lines */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute left-8 md:left-20 top-0 bottom-0 w-[1px] bg-black/5"></div>
         <div className="absolute right-8 md:right-20 top-0 bottom-0 w-[1px] bg-black/5"></div>
      </div>

      <div className="max-w-[1600px] mx-auto px-8 md:px-20 grid grid-cols-1 lg:grid-cols-12 gap-20">
         
         {/* --- LEFT: STICKY SIDEBAR --- */}
         <div className="lg:col-span-4 relative">
            <div className="sticky top-32">
               <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-8 block">
                  (002) — The Philosophy
               </span>
               <h2 className="text-5xl md:text-6xl font-serif italic leading-tight mb-12">
                  Timeless <br/> Structure.
               </h2>
               
               {/* Decorative Crosshair */}
               <div className="w-12 h-12 border border-black/10 flex items-center justify-center rounded-full animate-spin-slow">
                  <Plus size={16} className="text-neutral-400" />
               </div>
            </div>
         </div>

         {/* --- RIGHT: SCROLLABLE CONTENT --- */}
         <div className="lg:col-span-8 pt-20 lg:pt-32">
            
            {/* Scroll Highlight Text */}
            <div className="max-w-3xl">
               <HighlightText>
                  We believe architecture is not just about shelter, but about framing life itself.
               </HighlightText>
               <HighlightText>
                  Our approach synthesizes structure, light, and ecology to create spaces that breathe.
               </HighlightText>
               <HighlightText>
                  We reject the temporary. We build for the centuries, creating forms that stand resilient against time.
               </HighlightText>
            </div>

            {/* Parallax Image Break */}
            <div className="my-32 relative h-[500px] md:h-[700px] w-full overflow-hidden">
               <motion.div style={{ scale: scaleImage }} className="w-full h-full">
                  <img 
                    src="https://images.unsplash.com/photo-1598928506311-c55ded91a20c?q=80&w=2670&auto=format&fit=crop" 
                    alt="Detail" 
                    className="w-full h-full object-cover grayscale brightness-90 hover:grayscale-0 transition-all duration-1000"
                  />
               </motion.div>
               
               {/* Image Overlay Data */}
               <div className="absolute bottom-8 left-8 bg-white/90 backdrop-blur px-4 py-2 text-xs font-mono uppercase tracking-widest">
                  Material: Raw Concrete
               </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pt-20 border-t border-black/10">
               <StatItem num="45" label="Projects Built" delay={0} />
               <StatItem num="12" label="Global Awards" delay={0.2} />
               <StatItem num="03" label="Continents" delay={0.4} />
            </div>

         </div>

      </div>

      <style jsx>{`
         .animate-spin-slow {
            animation: spin 10s linear infinite;
         }
         @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
         }
      `}</style>
    </section>
  );
};

export default Details10;