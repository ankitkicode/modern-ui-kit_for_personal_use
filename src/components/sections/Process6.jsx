import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We start by analyzing the landscape. Research, user personas, and strategic mapping to ensure we solve the right problems.",
    tags: ["Strategy", "Research"]
  },
  {
    num: "02",
    title: "Art Direction",
    desc: "Establishing the visual soul. We create moodboards, style frames, and a unique design language that cuts through the noise.",
    tags: ["Design", "Concept"]
  },
  {
    num: "03",
    title: "Development",
    desc: "Code that performs. We use React, Next.js, and WebGL to build experiences that are as fast as they are beautiful.",
    tags: ["Code", "WebGL"]
  },
  {
    num: "04",
    title: "Launch",
    desc: "The final push. Rigorous QA testing, SEO optimization, and a seamless deployment to the global edge network.",
    tags: ["Deploy", "Scale"]
  }
];

const ProcessCard = ({ step }) => {
  return (
    <div className="group relative h-[450px] w-[350px] md:w-[600px] bg-[#1a1a1a] border border-white/10 rounded-3xl p-8 flex flex-col justify-between overflow-hidden hover:border-white/30 transition-colors duration-500">
      
      {/* Background Gradient Blob */}
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/5 rounded-full blur-[80px] pointer-events-none group-hover:bg-purple-500/10 transition-colors duration-500"></div>

      {/* Top Number */}
      <div className="flex justify-between items-start">
         <span className="text-[8rem] leading-[0.8] font-bold text-transparent stroke-text opacity-30 select-none group-hover:opacity-50 transition-opacity">
            {step.num}
         </span>
         <div className="p-3 rounded-full border border-white/10 bg-white/5 group-hover:bg-white group-hover:text-black transition-colors duration-300">
            <ArrowRight size={20} />
         </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
         <h3 className="text-3xl font-bold text-white mb-4">{step.title}</h3>
         <p className="text-neutral-400 text-lg leading-relaxed mb-8">
            {step.desc}
         </p>
         
         <div className="flex gap-2">
            {step.tags.map((tag, i) => (
               <span key={i} className="text-xs font-mono uppercase tracking-widest px-3 py-1 rounded-full border border-white/10 text-neutral-500">
                  {tag}
               </span>
            ))}
         </div>
      </div>
    </div>
  );
};

const Process6 = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  // Map vertical scroll (0 to 1) to horizontal movement (0% to -75%)
  // We use -75% because we have 4 items roughly, we need to scroll enough to see the last one.
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-75%"]);

  return (
    <section ref={targetRef} className="relative h-[300vh] bg-[#111] text-[#e1e1e1]">
      
      {/* --- STICKY CONTAINER --- */}
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        
        {/* Background Title */}
        <div className="absolute top-10 left-10 z-20">
           <span className="text-neutral-500 text-xs font-bold uppercase tracking-widest mb-2 block">
              (The Process)
           </span>
           <h2 className="text-4xl md:text-5xl font-bold">How we build.</h2>
        </div>

        {/* Horizontal Track */}
        <motion.div style={{ x }} className="flex gap-10 pl-10 md:pl-[20vw] items-center">
          {steps.map((step, index) => (
            <ProcessCard key={index} step={step} />
          ))}
          
          {/* Final Call to Action Card in the scroll */}
          <div className="h-[450px] w-[300px] flex items-center justify-center border-l border-white/10 ml-10">
             <div className="text-center">
                <h3 className="text-3xl font-bold mb-4">Ready?</h3>
                <button className="px-8 py-3 bg-white text-black font-bold rounded-full hover:bg-neutral-200 transition-colors">
                   Start Project
                </button>
             </div>
          </div>
        </motion.div>

        {/* Progress Line at Bottom */}
        <div className="absolute bottom-10 left-10 right-10 h-[1px] bg-white/10 overflow-hidden">
           <motion.div 
              style={{ scaleX: scrollYProgress }} 
              className="h-full bg-white origin-left"
           />
        </div>

      </div>

      <style jsx>{`
         .stroke-text {
            -webkit-text-stroke: 2px rgba(255,255,255,0.1);
         }
      `}</style>
    </section>
  );
};

export default Process6;