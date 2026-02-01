import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

// --- SUB-COMPONENT: Animated Text Block ---
const TextBlock = ({ children }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="mb-20 last:mb-0"
    >
      {children}
    </motion.div>
  );
};

// --- SUB-COMPONENT: Hover List Item ---
const ServiceItem = ({ num, title }) => (
  <div className="group flex items-baseline justify-between border-b border-black/10 py-8 cursor-pointer">
    <div className="flex items-baseline gap-8">
        <span className="font-mono text-xs text-neutral-400">({num})</span>
        <h3 className="text-3xl md:text-5xl font-light group-hover:italic transition-all duration-300">
            {title}
        </h3>
    </div>
    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-x-[-20px] group-hover:translate-x-0">
        <ArrowRight size={24} className="stroke-[1px]" />
    </div>
  </div>
);

const Philosophy4 = () => {
  return (
    <section className="bg-white text-black py-32 border-t border-black/5">
      <div className="max-w-[1600px] mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* --- LEFT: Sticky Sidebar --- */}
        <div className="lg:col-span-4 relative">
           <div className="sticky top-32">
              <span className="block font-mono text-xs tracking-widest uppercase mb-4 text-neutral-400">
                 (002) — The Philosophy
              </span>
              <h2 className="text-6xl md:text-8xl font-serif italic leading-[0.9]">
                 Form <br/>
                 follows <br/>
                 feeling.
              </h2>
              <div className="mt-12 w-12 h-[1px] bg-black"></div>
           </div>
        </div>

        {/* --- RIGHT: Scrollable Content --- */}
        <div className="lg:col-span-8 lg:pl-20 pt-8 lg:pt-32">
           
           {/* Editorial Paragraphs */}
           <TextBlock>
              <p className="text-2xl md:text-4xl leading-[1.4] font-light text-neutral-800">
                 We reject the noise. In a world of chaos, we design <span className="italic font-serif">silence</span>. 
                 Our approach is reductive, stripping away the inessential to reveal the profound.
              </p>
           </TextBlock>

           <TextBlock>
              <p className="text-xl md:text-2xl leading-[1.6] font-light text-neutral-500 max-w-2xl">
                 Architecture is not just about shelter. It is about framing the sky, 
                 capturing the light, and orchestrating the movement of the human body through space. 
                 We build for the centuries, not the seasons.
              </p>
           </TextBlock>

           {/* Services List (Clean Lines) */}
           <div className="mt-32">
              <span className="block font-mono text-xs tracking-widest uppercase mb-8 text-neutral-400">
                 (Capabilities)
              </span>
              <div className="flex flex-col">
                 <ServiceItem num="01" title="Architecture" />
                 <ServiceItem num="02" title="Interior Design" />
                 <ServiceItem num="03" title="Art Direction" />
                 <ServiceItem num="04" title="Object Design" />
              </div>
           </div>

        </div>

      </div>
    </section>
  );
};

export default Philosophy4;