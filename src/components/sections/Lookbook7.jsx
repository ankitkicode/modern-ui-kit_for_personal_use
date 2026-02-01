import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- DATA ---
const looks = [
  {
    id: 1,
    title: "Urban Silhouette",
    desc: "Sharp tailoring meets fluid fabrics. The new city uniform.",
    img: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?q=80&w=2574&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Midnight Velvet",
    desc: "Rich textures for the evening. Opulence in monochrome.",
    img: "https://images.unsplash.com/photo-1620799139507-2a76f79a2f4d?q=80&w=2572&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "The Modern Drape",
    desc: "Effortless elegance. Sculptural forms that move with you.",
    img: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 4,
    title: "Accessories Focus",
    desc: "The final touch. Handcrafted leather and statement gold.",
    img: "https://images.unsplash.com/photo-1601924928357-22d3b74085b2?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 5,
    title: "Summer Breeze",
    desc: "Lightweight linens for the perfect getaway.",
    img: "https://images.unsplash.com/photo-1596870230751-ebdfce98ec42?q=80&w=2588&auto=format&fit=crop"
  }
];

// --- LOOK CARD ---
const LookCard = ({ look, i, containerRef }) => {
  const cardRef = useRef(null);

  // Track THIS card's position inside the horizontal scroll container
  const { scrollXProgress } = useScroll({
    container: containerRef,
    target: cardRef,
    axis: "x",
    offset: ["start end", "end start"]
  });

  // Parallax Values
  // Image moves slightly opposite to scroll direction
  const xImage = useTransform(scrollXProgress, [0, 1], ["20%", "-20%"]);
  // Text moves slightly with scroll
  const xText = useTransform(scrollXProgress, [0, 1], ["-50%", "50%"]);
  // Opacity fade in/out
  const opacity = useTransform(scrollXProgress, [0.1, 0.5, 0.9], [0, 1, 0]);

  return (
    <div ref={cardRef} className="relative h-full min-w-[85vw] md:min-w-[45vw] flex-shrink-0 px-4 md:px-8 snap-center flex flex-col justify-center group">
      
      {/* --- Image Frame --- */}
      <div className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden bg-[#e5e5e5]">
         <motion.div 
            style={{ x: xImage }}
            className="w-[140%] h-full relative -left-[20%]" // Wider than container for parallax
         >
            <img 
              src={look.img} 
              alt={look.title} 
              className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
            />
         </motion.div>
         
         {/* Flash Overlay */}
         <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"></div>
      </div>

      {/* --- Editorial Content --- */}
      <div className="mt-8 relative overflow-hidden">
         <motion.div style={{ opacity, x: xText }} className="transition-colors duration-300">
            <div className="flex items-center gap-4 mb-2">
                <span className="text-xs font-mono uppercase tracking-widest text-neutral-400">
                    No. 0{i + 1}
                </span>
                <div className="h-[1px] w-12 bg-neutral-300"></div>
            </div>
            
            <h3 className="font-serif text-4xl md:text-5xl italic text-black mb-3">
               {look.title}
            </h3>
            
            <p className="text-neutral-500 text-sm max-w-xs leading-relaxed font-medium">
               {look.desc}
            </p>
         </motion.div>
      </div>

    </div>
  );
};

// --- MAIN SECTION ---
const Lookbook7 = () => {
  const containerRef = useRef(null);
  const { scrollXProgress } = useScroll({ container: containerRef });

  return (
    <section className="bg-white text-black py-20 md:py-32 overflow-hidden border-t border-neutral-100">
      
      {/* Header */}
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end">
         <div className="mb-8 md:mb-0">
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4 block">
               Campaign
            </span>
            <h2 className="font-serif text-5xl md:text-7xl font-light">
               Seasonal <span className="italic text-neutral-400">Edit</span>
            </h2>
         </div>
         
         {/* Drag Indicator */}
         <div className="flex items-center gap-4">
            <span className="text-[10px] uppercase tracking-widest text-neutral-400">
                Drag to Explore
            </span>
            <div className="w-32 h-[1px] bg-neutral-200">
                <motion.div 
                    style={{ scaleX: scrollXProgress }}
                    className="h-full bg-black origin-left"
                />
            </div>
         </div>
      </div>

      {/* HORIZONTAL SCROLL CONTAINER */}
      <motion.div 
         ref={containerRef}
         className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth pb-12 hide-scrollbar cursor-grab active:cursor-grabbing pl-6 md:pl-[10vw]"
      >
         {looks.map((look, i) => (
            <LookCard key={look.id} look={look} i={i} containerRef={containerRef} />
         ))}
         
         {/* End CTA Card */}
         <div className="min-w-[85vw] md:min-w-[45vw] flex-shrink-0 px-4 md:px-8 snap-center flex items-center justify-center">
            <div className="text-center group cursor-pointer">
                <div className="w-24 h-24 rounded-full border border-black/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-black group-hover:text-white transition-all duration-500">
                    <ArrowRight size={32} />
                </div>
                <h3 className="font-serif text-3xl italic">View Full Lookbook</h3>
            </div>
         </div>
      </motion.div>

      <style jsx>{`
         .hide-scrollbar::-webkit-scrollbar {
            display: none;
         }
         .hide-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
         }
      `}</style>
    </section>
  );
};

export default Lookbook7;