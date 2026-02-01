import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const members = [
  {
    id: "01",
    name: "Elena Fischer",
    role: "Principal Architect",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1964&auto=format&fit=crop",
  },
  {
    id: "02",
    name: "Hiroshi Tanaka",
    role: "Interior Director",
    image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1887&auto=format&fit=crop",
  },
  {
    id: "03",
    name: "Sarah Jenkins",
    role: "Head of Product",
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop",
  },
  {
    id: "04",
    name: "David Rossi",
    role: "Urban Planner",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1887&auto=format&fit=crop",
  },
];

const Team4 = () => {
  const [activeId, setActiveId] = useState(members[0].id);

  return (
    <section className="bg-white text-black py-32 px-8">
      <div className="max-w-[1600px] mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* --- LEFT: The List --- */}
          <div>
            <span className="block font-mono text-xs tracking-widest uppercase mb-12 text-neutral-400">
               (The Leadership)
            </span>
            
            <div className="flex flex-col">
              {members.map((member) => (
                <div 
                  key={member.id}
                  onMouseEnter={() => setActiveId(member.id)}
                  className="group relative border-t border-black/10 py-10 cursor-pointer transition-all duration-500 hover:pl-8"
                >
                  <div className="flex justify-between items-baseline relative z-10">
                    <h3 className={`text-4xl md:text-6xl font-light tracking-tight transition-colors duration-500 ${activeId === member.id ? "text-black" : "text-neutral-300"}`}>
                      {member.name}
                    </h3>
                    <span className="font-mono text-xs uppercase tracking-widest text-neutral-400">
                      {member.role}
                    </span>
                  </div>
                </div>
              ))}
              <div className="border-t border-black/10"></div>
            </div>
          </div>

          {/* --- RIGHT: The Image Reveal --- */}
          <div className="relative h-[600px] w-full hidden lg:block overflow-hidden bg-neutral-100">
             <AnimatePresence mode="wait">
                {members.map((member) => (
                   activeId === member.id && (
                     <motion.div
                       key={member.id}
                       initial={{ opacity: 0, scale: 1.1 }}
                       animate={{ opacity: 1, scale: 1 }}
                       exit={{ opacity: 0 }}
                       transition={{ duration: 0.6, ease: "circOut" }}
                       className="absolute inset-0 w-full h-full"
                     >
                        <img 
                          src={member.image} 
                          alt={member.name} 
                          className="w-full h-full object-cover grayscale"
                        />
                        {/* Overlay Text */}
                        <div className="absolute bottom-8 left-8 bg-white px-4 py-2">
                           <span className="font-mono text-xs uppercase tracking-widest">{member.id} — {member.role}</span>
                        </div>
                     </motion.div>
                   )
                ))}
             </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Team4;