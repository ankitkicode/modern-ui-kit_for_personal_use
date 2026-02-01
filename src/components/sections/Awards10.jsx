import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const awards = [
  { year: "2024", award: "Pritzker Architecture Prize", project: "Kyoto Residence" },
  { year: "2023", award: "RIBA International Prize", project: "Berlin Loft" },
  { year: "2023", award: "AIA Design Award", project: "Palm Springs Villa" },
  { year: "2022", award: "Dezeen Awards - Interior", project: "Oslo Glass House" },
  { year: "2021", award: "World Architecture Festival", project: "Vancouver Retreat" },
  { year: "2020", award: "Japan Architect Gold", project: "Tokyo Micro-Housing" },
];

const RotatingBadge = () => (
  <div className="relative w-32 h-32 md:w-48 md:h-48 flex items-center justify-center">
    <motion.div 
      animate={{ rotate: 360 }}
      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
      className="absolute inset-0 w-full h-full"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full fill-[#F5F5F0]">
        <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
        <text className="text-[10px] uppercase font-bold tracking-[0.25em]">
          <textPath href="#circlePath" startOffset="0%">
            Excellence • Innovation • Design • Architecture •
          </textPath>
        </text>
      </svg>
    </motion.div>
    <Star size={32} className="text-[#F5F5F0]" />
  </div>
);

const AwardItem = ({ item, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group relative flex flex-col md:flex-row md:items-center justify-between py-10 border-t border-white/10 cursor-pointer overflow-hidden"
    >
      {/* Hover Background Flash */}
      <div className="absolute inset-0 bg-white/[0.03] translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out"></div>

      <div className="relative z-10 flex items-baseline gap-8 md:gap-16 transition-transform duration-500 group-hover:translate-x-4">
         <span className="font-mono text-sm text-neutral-500 group-hover:text-[#F5F5F0] transition-colors">
            {item.year}
         </span>
         <h3 className="text-2xl md:text-4xl font-serif italic text-[#F5F5F0]/80 group-hover:text-[#F5F5F0] transition-colors">
            {item.award}
         </h3>
      </div>

      <div className="relative z-10 flex items-center gap-6 mt-4 md:mt-0 transition-transform duration-500 group-hover:-translate-x-4">
         <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 group-hover:text-[#F5F5F0] transition-colors">
            {item.project}
         </span>
         <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
            <ArrowRight size={14} />
         </div>
      </div>
    </motion.div>
  );
};

const Awards10 = () => {
  return (
    <section className="bg-[#1a1a1a] text-[#F5F5F0] py-32 px-8 md:px-20 relative overflow-hidden">
      
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] pointer-events-none"></div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
         
         {/* LEFT: Title & Badge */}
         <div className="lg:col-span-4 flex flex-col justify-between">
            <div>
               <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-8 block">
                  (005) — Accolades
               </span>
               <h2 className="text-5xl md:text-7xl font-light tracking-tighter mb-8">
                  Global <br/> <span className="font-serif italic">Recognition</span>
               </h2>
               <p className="text-neutral-400 font-light max-w-xs leading-relaxed text-sm">
                  Our commitment to pushing the boundaries of spatial design has been honored by the world's most prestigious institutions.
               </p>
            </div>
            
            <div className="hidden lg:block mt-20">
               <RotatingBadge />
            </div>
         </div>

         {/* RIGHT: List */}
         <div className="lg:col-span-8 pt-12">
            <div className="flex flex-col">
               {awards.map((item, i) => (
                  <AwardItem key={i} item={item} index={i} />
               ))}
               <div className="border-t border-white/10"></div>
            </div>
         </div>

      </div>
    </section>
  );
};

export default Awards10;