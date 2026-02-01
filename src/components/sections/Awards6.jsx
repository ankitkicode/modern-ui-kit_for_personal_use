import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight, Trophy } from "lucide-react";

const awards = [
  { 
    id: 1,
    year: "2024", 
    award: "Site of the Day", 
    org: "Awwwards", 
    project: "Lumina",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
  },
  { 
    id: 2,
    year: "2024", 
    award: "Developer Award", 
    org: "Awwwards", 
    project: "Portfolio v1",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop"
  },
  { 
    id: 3,
    year: "2023", 
    award: "Best UI Design", 
    org: "CSS Design Awards", 
    project: "Chronos",
    img: "https://images.unsplash.com/photo-1634152962476-4b8a00e1915c?q=80&w=1976&auto=format&fit=crop"
  },
  { 
    id: 4,
    year: "2023", 
    award: "FWA of the Day", 
    org: "FWA", 
    project: "Apex",
    img: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop"
  },
  { 
    id: 5,
    year: "2022", 
    award: "Mobile Excellence", 
    org: "Google", 
    project: "Vortex",
    img: "https://images.unsplash.com/photo-1558655146-d09347e0b7a9?q=80&w=2070&auto=format&fit=crop"
  },
];

const AwardItem = ({ item, setHoveredItem, x, y }) => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      whileHover={{ opacity: 1, paddingLeft: "2rem" }}
      className="group relative flex flex-col md:flex-row md:items-center justify-between py-12 border-t border-white/10 cursor-none transition-all duration-500"
      onMouseEnter={() => setHoveredItem(item)}
      onMouseLeave={() => setHoveredItem(null)}
    >
      {/* Content */}
      <div className="flex items-baseline gap-8 md:gap-16 z-10 pointer-events-none">
         <span className="font-mono text-sm text-neutral-500 group-hover:text-[#00ff9d] transition-colors duration-300">
            {item.year}
         </span>
         <h3 className="text-3xl md:text-5xl font-bold text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-neutral-400 transition-all duration-300">
            {item.award}
         </h3>
      </div>
      
      <div className="flex items-center gap-12 mt-4 md:mt-0 z-10 pointer-events-none">
         <div className="text-right">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-1">Organization</p>
            <p className="text-lg text-neutral-300">{item.org}</p>
         </div>
         <div className="text-right hidden md:block">
            <p className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-1">Project</p>
            <p className="text-lg text-white flex items-center gap-2 justify-end">
               {item.project} <ArrowUpRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
         </div>
      </div>

    </motion.div>
  );
};

const Awards6 = () => {
  const [hoveredItem, setHoveredItem] = useState(null);
  const containerRef = useRef(null);

  // Mouse Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Smooth spring animation for the cursor image
  const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;
    const { left, top } = containerRef.current.getBoundingClientRect();
    // Position relative to the section + offset to center image on cursor
    x.set(clientX - left - 150); 
    y.set(clientY - top - 100);
  };

  return (
    <section 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="bg-[#111] text-[#e1e1e1] py-32 px-6 relative overflow-hidden cursor-default"
    >
      <div className="max-w-[1400px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-24">
           <div>
              <div className="flex items-center gap-2 text-neutral-500 text-xs font-bold uppercase tracking-widest mb-4">
                 <Trophy size={14} /> Hall of Fame
              </div>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tight">Recognition</h2>
           </div>
           <div className="hidden md:block text-right">
              <p className="text-neutral-500 text-sm">(2022 — Present)</p>
              <p className="text-neutral-500 text-sm">12 International Awards</p>
           </div>
        </div>

        {/* The List */}
        <div 
           className="border-b border-white/10 group/list"
           onMouseLeave={() => setHoveredItem(null)}
        >
           {awards.map((item) => (
              <div 
                key={item.id} 
                className="transition-opacity duration-300 hover:!opacity-100 group-hover/list:opacity-30"
              >
                 <AwardItem item={item} setHoveredItem={setHoveredItem} />
              </div>
           ))}
        </div>

      </div>

      {/* --- FLOATING CURSOR IMAGE --- */}
      <motion.div
        className="absolute top-0 left-0 w-[300px] h-[200px] rounded-2xl overflow-hidden pointer-events-none z-20 hidden md:block"
        style={{ x: mouseX, y: mouseY }}
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ 
           opacity: hoveredItem ? 1 : 0, 
           scale: hoveredItem ? 1 : 0.5,
           rotate: hoveredItem ? -5 : 0
        }}
        transition={{ duration: 0.3 }}
      >
         {hoveredItem && (
            <>
               <div className="absolute inset-0 bg-black/20 z-10"></div>
               <img 
                 src={hoveredItem.img} 
                 alt="Project Preview" 
                 className="w-full h-full object-cover"
               />
               {/* Floating Label */}
               <div className="absolute bottom-4 left-4 z-20 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20 text-xs font-bold uppercase tracking-widest text-white">
                  {hoveredItem.project}
               </div>
            </>
         )}
      </motion.div>

    </section>
  );
};

export default Awards6;