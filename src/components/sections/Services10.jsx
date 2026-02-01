import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    id: "01",
    title: "Architecture",
    desc: " holistic design approach. We oversee the entire process from concept schematics to the final construction details.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "02",
    title: "Interiors",
    desc: "Spaces that breathe. We curate materials, lighting, and flows that harmonize with the structural envelope.",
    img: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=2532&auto=format&fit=crop"
  },
  {
    id: "03",
    title: "Master Planning",
    desc: "Designing communities. We analyze urban context to create sustainable, connected, and resilient environments.",
    img: "https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2574&auto=format&fit=crop"
  },
  {
    id: "04",
    title: "Landscape",
    desc: "Nature as architecture. Designing outdoor spaces that respect local ecology and frame the built environment.",
    img: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=2574&auto=format&fit=crop"
  }
];

const ServiceCard = ({ service }) => {
  return (
    <div className="group relative h-[60vh] bg-[#F5F5F0] overflow-hidden cursor-pointer">
      
      {/* 1. SHUTTER IMAGE REVEAL */}
      <div className="absolute inset-0 z-0 translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[0.76,0,0.24,1]">
         <img 
            src={service.img} 
            alt={service.title} 
            className="w-full h-full object-cover brightness-[0.7]"
         />
      </div>

      {/* 2. CONTENT (Mix Blend for auto-contrast) */}
      <div className="relative z-10 h-full flex flex-col justify-between p-8 md:p-12 mix-blend-difference text-white">
         
         {/* Top Row */}
         <div className="flex justify-between items-start">
            <span className="text-sm font-mono tracking-widest opacity-60">
               ( {service.id} )
            </span>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
               <ArrowUpRight size={18} />
            </div>
         </div>

         {/* Bottom Row */}
         <div>
            <h3 className="text-4xl md:text-6xl font-serif italic mb-6 tracking-tight">
               {service.title}
            </h3>
            <p className="max-w-xs text-sm md:text-base leading-relaxed font-light opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 delay-100">
               {service.desc}
            </p>
         </div>

      </div>
    </div>
  );
};

const Services10 = () => {
  return (
    <section className="bg-[#1a1a1a] py-32 px-6 md:px-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 text-[#F5F5F0]">
         <h2 className="text-5xl md:text-7xl font-light tracking-tighter">
            Our <span className="font-serif italic text-neutral-400">Expertise</span>
         </h2>
         <p className="max-w-md text-sm text-neutral-500 uppercase tracking-widest mt-8 md:mt-0">
            Bridging the gap between art and engineering through four core disciplines.
         </p>
      </div>

      {/* GRID SYSTEM */}
      {/* gap-[1px] creates the borders because the background is dark (#1a1a1a) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-[1px] bg-[#1a1a1a] border border-white/10">
         {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
         ))}
      </div>

    </section>
  );
};

export default Services10;