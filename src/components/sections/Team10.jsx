import React, { useState } from "react";
import { motion } from "framer-motion";
import { Plus, ArrowUpRight } from "lucide-react";

const team = [
  {
    id: "01",
    name: "Hiroshi Tanaka",
    role: "Principal Architect",
    bio: "Focusing on the silence between spaces. Hiroshi brings 20 years of minimalism to the studio.",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop"
  },
  {
    id: "02",
    name: "Elena Fischer",
    role: "Interior Director",
    bio: "Curating light and texture. Elena ensures the interior narrative matches the structural envelope.",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop"
  },
  {
    id: "03",
    name: "David Rossi",
    role: "Landscape Architect",
    bio: "Blurring the line between built and grown. David integrates ecology into every plan.",
    img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop"
  },
  {
    id: "04",
    name: "Sarah Jenkins",
    role: "Project Manager",
    bio: "The bridge between vision and reality. Sarah orchestrates the complex dance of construction.",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop"
  }
];

const Team10 = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section className="bg-[#F5F5F0] text-[#1a1a1a] py-32 border-b border-black/10 overflow-hidden">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
           <div>
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 block mb-4">
                 (004) — The Architects
              </span>
              <h2 className="text-5xl md:text-7xl font-serif italic leading-none">
                 Studio <br/> Minds.
              </h2>
           </div>
           <div className="hidden md:flex gap-2">
              <button className="w-12 h-12 border border-black/10 flex items-center justify-center hover:bg-[#1a1a1a] hover:text-white transition-colors">
                 <ArrowUpRight size={18} />
              </button>
           </div>
        </div>

        {/* --- EXPANDING ACCORDION --- */}
        <div className="flex flex-col md:flex-row h-[800px] md:h-[600px] w-full border-t border-black/10">
           
           {team.map((member, index) => {
              const isActive = activeIndex === index;
              
              return (
                 <motion.div
                    key={member.id}
                    onMouseEnter={() => setActiveIndex(index)}
                    className="relative border-b md:border-b-0 md:border-r border-black/10 overflow-hidden cursor-pointer group"
                    initial={false}
                    animate={{ 
                       flex: isActive ? 3 : 1,
                       filter: isActive ? "grayscale(0%)" : "grayscale(100%)"
                    }}
                    transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                 >
                    
                    {/* Background Image */}
                    <div className="absolute inset-0">
                       <img 
                         src={member.img} 
                         alt={member.name} 
                         className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-500 scale-105"
                       />
                       {/* Gradient Overlay */}
                       <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent transition-opacity duration-500 ${isActive ? "opacity-80" : "opacity-40"}`}></div>
                    </div>

                    {/* Content Layer */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                       
                       {/* Top: ID & Icon */}
                       <div className="flex justify-between items-start">
                          <span className="font-mono text-xs opacity-70">
                             {member.id}
                          </span>
                          <div className={`w-8 h-8 rounded-full border border-white/30 flex items-center justify-center transition-all duration-300 ${isActive ? "rotate-45 bg-white text-black" : "rotate-0"}`}>
                             <Plus size={14} />
                          </div>
                       </div>

                       {/* Bottom: Info */}
                       <div className="relative overflow-hidden">
                          {/* Active State (Full Info) */}
                          <motion.div
                             initial={{ opacity: 0, y: 20 }}
                             animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                             transition={{ duration: 0.4, delay: isActive ? 0.2 : 0 }}
                             className="hidden md:block"
                          >
                             <h3 className="text-4xl font-serif italic mb-2">{member.name}</h3>
                             <p className="text-xs uppercase tracking-widest opacity-70 mb-4">{member.role}</p>
                             <p className="text-sm font-light leading-relaxed max-w-xs text-white/80">
                                {member.bio}
                             </p>
                          </motion.div>

                          {/* Inactive State (Vertical Text - Desktop Only) */}
                          {!isActive && (
                             <div className="hidden md:flex absolute bottom-0 left-0 origin-bottom-left -rotate-90 translate-x-8 items-center gap-4 whitespace-nowrap opacity-70">
                                <span className="text-2xl font-serif italic">{member.name}</span>
                                <div className="w-8 h-[1px] bg-white/50"></div>
                                <span className="text-xs uppercase tracking-widest">{member.role}</span>
                             </div>
                          )}

                          {/* Mobile View (Always Visible) */}
                          <div className="md:hidden">
                             <h3 className="text-2xl font-serif italic">{member.name}</h3>
                             <p className="text-xs uppercase tracking-widest opacity-70">{member.role}</p>
                          </div>
                       </div>

                    </div>

                 </motion.div>
              );
           })}

        </div>

      </div>
    </section>
  );
};

export default Team10;