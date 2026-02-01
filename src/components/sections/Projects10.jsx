import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    id: "01",
    name: "The Glass House",
    location: "Oslo, Norway",
    year: "2024",
    img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "02",
    name: "Desert Villa",
    location: "Palm Springs, USA",
    year: "2023",
    img: "https://images.unsplash.com/photo-1600596542815-2495db98dada?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "03",
    name: "Urban Loft",
    location: "Berlin, Germany",
    year: "2023",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop"
  },
  {
    id: "04",
    name: "Forest Retreat",
    location: "Vancouver, Canada",
    year: "2022",
    img: "https://images.unsplash.com/photo-1600093463592-8e36ae95ef56?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: "05",
    name: "Coastal Pavilion",
    location: "Sydney, Australia",
    year: "2021",
    img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2653&auto=format&fit=crop"
  }
];

const ProjectCard = ({ project }) => {
  return (
    <div className="group relative w-[80vw] md:w-[600px] h-[70vh] flex-shrink-0 bg-[#e5e5e5] overflow-hidden cursor-pointer">
      
      {/* Image with Scale Hover */}
      <motion.div 
         className="w-full h-full"
         whileHover={{ scale: 1.05 }}
         transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
         <img 
           src={project.img} 
           alt={project.name} 
           className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
         />
      </motion.div>

      {/* Overlay Content */}
      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors duration-500"></div>
      
      {/* Bottom Info Panel */}
      <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 flex flex-col justify-end text-white mix-blend-difference">
         
         <div className="overflow-hidden mb-2">
            <motion.div
               initial={{ y: "100%" }}
               whileInView={{ y: 0 }}
               transition={{ duration: 0.6, delay: 0.2 }}
               className="flex justify-between items-end border-b border-white/50 pb-4 mb-4"
            >
               <span className="font-mono text-sm tracking-widest">{project.id}</span>
               <span className="font-mono text-xs">{project.year}</span>
            </motion.div>
         </div>

         <div className="flex justify-between items-start">
            <div>
               <h3 className="text-4xl md:text-5xl font-serif italic mb-2 tracking-tight">{project.name}</h3>
               <p className="text-xs font-mono uppercase tracking-widest opacity-80">{project.location}</p>
            </div>
            <div className="w-12 h-12 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-300">
               <ArrowUpRight size={20} />
            </div>
         </div>

      </div>
    </div>
  );
};

const Projects10 = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Transform vertical scroll to horizontal movement
  // -60% ensures we see the last card (adjust based on number of items)
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]); 

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#F5F5F0]">
      
      {/* STICKY CONTAINER */}
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
         
         {/* Fixed Header Layer */}
         <div className="absolute top-10 md:top-8 left-8 md:left-20 z-20  text-black">
            <span className="text-xs font-mono uppercase tracking-widest block mb-2">
               (Selected Works)
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tighter">
               Spatial Narratives
            </h2>
         </div>

         {/* HORIZONTAL TRACK */}
         <motion.div style={{ x }} className="flex gap-8 md:gap-20 pl-8 md:pl-20 items-center">
            {projects.map((project) => (
               <ProjectCard key={project.id} project={project} />
            ))}
            
            {/* "View All" CTA at the end of scroll */}
            <div className="w-[400px] h-[70vh] flex items-center justify-center flex-shrink-0 border-l border-black/10">
               <a href="#" className="group flex flex-col items-center gap-4 text-[#1a1a1a]">
                  <span className="text-6xl md:text-8xl font-serif italic group-hover:opacity-50 transition-opacity">Index</span>
                  <span className="text-xs font-mono uppercase tracking-widest border-b border-black pb-1">View Full Archive</span>
               </a>
            </div>
         </motion.div>

         {/* Progress Bar */}
         <div className="absolute bottom-10 left-8 right-8 md:left-20 md:right-20 h-[1px] bg-black/10">
            <motion.div 
               style={{ scaleX: scrollYProgress }}
               className="h-full bg-black origin-left"
            />
         </div>

      </div>
    </section>
  );
};

export default Projects10;