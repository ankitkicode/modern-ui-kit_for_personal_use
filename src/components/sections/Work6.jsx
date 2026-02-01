import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// --- DATA (From your snippet) ---
const projects = [
  {
    id: "01",
    title: "Clif.ai",
    category: "AI · EdTech",
    desc: "AI-powered career guidance platform with personalized learning paths, OpenAI integrations, and real-time analytics for learners and institutions.",
    stack: ["Next.js", "Node.js", "OpenAI"],
    color: "#141414", // Card Background Color
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
    link: "https://clif.ai/"
  },
  {
    id: "02",
    title: "Yogshala.ai",
    category: "Wellness · AI",
    desc: "An AI-driven wellness platform delivering personalized yoga routines and habit suggestions, with progress tracking and guided session flows.",
    stack: ["React.js", "Node.js", "AI Models"],
    color: "#1A1A1A",
    img: "https://images.unsplash.com/photo-1544367563-12123d895e29?q=80&w=2070&auto=format&fit=crop", // Yoga image replacement
    link: "https://yogshala.ai/"
  },
  {
    id: "03",
    title: "Nexodev Agency",
    category: "Agency",
    desc: "Modern responsive site built for an agency—improved engagement by 30% and included backend APIs for contact and lead automation.",
    stack: ["React", "Node.js", "Lead Auto"],
    color: "#202020",
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop", // Agency image replacement
    link: "https://nexodev.agency/"
  }
];

// --- CARD COMPONENT ---
const Card = ({ i, project, progress, range, targetScale }) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  // Scale animation: Card shrinks slightly as it hits the top
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0">
      <motion.div 
        style={{ scale, top: `calc(-5vh + ${i * 25}px)` }} 
        className="relative flex flex-col w-[90vw] h-[700px] rounded-[32px] overflow-hidden origin-top border border-white/10 shadow-2xl"
      >
        <div className="grid md:grid-cols-2 h-full w-full" style={{ backgroundColor: project.color }}>
            
            {/* Left: Content */}
            <div className="p-8 md:p-16 flex flex-col justify-between h-full">
                <div>
                    <span className="font-mono text-xs uppercase tracking-widest text-white/50 mb-6 block">
                       {project.id} / {project.category}
                    </span>
                    <h3 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-tight">
                       {project.title}
                    </h3>
                    <p className="text-white/60 text-lg leading-relaxed max-w-sm">
                       {project.desc}
                    </p>
                </div>

                <div className="flex flex-wrap gap-3 mt-8">
                    {project.stack.map((tech, index) => (
                        <span key={index} className="px-4 py-2 rounded-full border border-white/10 text-white/70 text-sm">
                           {tech}
                        </span>
                    ))}
                </div>
            </div>

            {/* Right: Image */}
            <div className="relative h-full w-full overflow-hidden group cursor-pointer">
                <a href={project.link} target="_blank" rel="noreferrer" className="block h-full w-full">
                    <motion.div 
                       className="w-full h-full"
                       whileHover={{ scale: 1.05 }}
                       transition={{ duration: 0.5 }}
                    >
                       <img 
                         src={project.img} 
                         alt={project.title} 
                         className="absolute inset-0 w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700"
                       />
                    </motion.div>
                    
                    {/* Hover Button Overlay */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/20">
                        <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-black">
                            <ArrowUpRight size={24} />
                        </div>
                    </div>
                </a>
            </div>

        </div>
      </motion.div>
    </div>
  );
};

// --- MAIN SECTION ---
const Work6 = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={container} className="bg-[#0a0a0a] text-white relative px-6 md:px-16 pb-32">
      
      {/* Header */}
      <div className="pt-32 mb-12 flex justify-between items-end max-w-[1200px] mx-auto">
         <h2 className="text-5xl md:text-7xl font-semibold tracking-tight">
            Selected <br/>
            <span className="text-white/50">Work (03)</span>
         </h2>
         <div className="text-right text-sm opacity-50 hidden md:block font-mono uppercase tracking-widest">
            Scroll to Explore <br/> ↓
         </div>
      </div>

      {/* Stacking Cards Loop */}
      <div className="flex flex-col items-center">
        {projects.map((project, i) => {
          // Calculate scale for stacking effect
          const targetScale = 1 - ( (projects.length - i) * 0.05);
          return (
            <Card 
              key={i} 
              i={i} 
              project={project} 
              progress={scrollYProgress} 
              range={[i * 0.25, 1]} 
              targetScale={targetScale} 
            />
          );
        })}
      </div>

    </section>
  );
};

export default Work6;