import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Discovery & Immersion",
    content: "We begin by inhabiting your world. We analyze the site, the culture, and the constraints to uncover the hidden potential of the project.",
  },
  {
    num: "02",
    title: "Radical Concept",
    content: "We reject the obvious. Our design phase involves iterative prototyping and material exploration to find a form that feels inevitable.",
  },
  {
    num: "03",
    title: "Technical Precision",
    content: "Beauty requires structure. We produce detailed schematics and collaborate with engineers to ensure the vision survives reality.",
  },
  {
    num: "04",
    title: "Execution & Oversight",
    content: "We remain involved until the final stone is laid. Our obsession with detail ensures the built environment matches the imagined one.",
  },
];

const Process4 = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#f4f4f4] py-32 px-8">
      <div className="max-w-[1200px] mx-auto">
        
        <div className="flex flex-col md:flex-row justify-between items-start mb-20">
           <h2 className="text-5xl md:text-7xl font-light tracking-tighter mb-8 md:mb-0">
              Methodology
           </h2>
           <p className="max-w-md text-neutral-500 font-light leading-relaxed">
              Our process is linear but flexible. We believe in strict discipline allowing for moments of creative accident.
           </p>
        </div>

        {/* --- ACCORDION --- */}
        <div className="border-t border-black/10">
           {steps.map((step, index) => {
             const isOpen = openIndex === index;
             
             return (
               <div 
                 key={index} 
                 onClick={() => setOpenIndex(isOpen ? null : index)}
                 className="border-b border-black/10 cursor-pointer group"
               >
                 <div className="py-8 flex justify-between items-center">
                    <div className="flex items-baseline gap-8 md:gap-16">
                       <span className="font-mono text-xs text-neutral-400">({step.num})</span>
                       <h3 className={`text-2xl md:text-4xl font-light transition-colors duration-300 ${isOpen ? "text-black italic" : "text-neutral-600 group-hover:text-black"}`}>
                          {step.title}
                       </h3>
                    </div>
                    <div className="text-neutral-400 group-hover:text-black transition-colors">
                       {isOpen ? <Minus size={20} /> : <Plus size={20} />}
                    </div>
                 </div>

                 <AnimatePresence>
                    {isOpen && (
                       <motion.div
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: "auto", opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                         className="overflow-hidden"
                       >
                          <div className="pl-0 md:pl-[calc(2rem+32px)] pb-10 max-w-2xl">
                             <p className="text-lg text-neutral-500 font-light leading-relaxed">
                                {step.content}
                             </p>
                          </div>
                       </motion.div>
                    )}
                 </AnimatePresence>
               </div>
             );
           })}
        </div>

      </div>
    </section>
  );
};

export default Process4;