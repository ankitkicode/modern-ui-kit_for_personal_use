import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Star, Quote, CheckCircle } from "lucide-react";

// --- DUMMY DATA ---
const reviews = [
  {
    name: "Alex Rivera",
    role: "CTO, FinTech Global",
    text: "Nebula's latency is non-existent. We migrated our entire core banking infrastructure in 3 days.",
    tech: "Node.js",
  },
  {
    name: "Sarah Jenkin",
    role: "Lead Engineer, Vercel",
    text: "The developer experience is unmatched. It feels like the tool reads my mind.",
    tech: "Next.js",
  },
  {
    name: "Marcus Chen",
    role: "Founder, AI Labs",
    text: "We scaled to 1M users and the costs stayed flat. The serverless architecture is pure magic.",
    tech: "Python",
  },
  {
    name: "Elena G.",
    role: "DevOps, Amazon",
    text: "Security compliance out of the box saved us 6 months of legal work. Incredible.",
    tech: "Go",
  },
  {
    name: "David Smith",
    role: "Product, Linear",
    text: "The UI kit alone is worth the price. Beautiful, accessible, and fast.",
    tech: "React",
  },
  {
    name: "Faiza K.",
    role: "Data Scientist",
    text: "Training models on Nebula is 10x faster than traditional clouds. The GPU access is instant.",
    tech: "PyTorch",
  },
];

// --- COMPONENTS ---

const ReviewCard = ({ review }) => (
  <div className="w-full bg-[#0f0728]/40 border border-white/5 p-6 rounded-2xl backdrop-blur-sm hover:border-purple-500/30 hover:bg-[#0f0728]/80 transition-all duration-300 group cursor-default shadow-lg">
    <div className="flex justify-between items-start mb-4">
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={12} className="text-yellow-500 fill-yellow-500" />
        ))}
      </div>
      <Quote size={16} className="text-purple-500/50" />
    </div>
    
    <p className="text-slate-300 text-sm leading-relaxed mb-6 group-hover:text-white transition-colors">
      "{review.text}"
    </p>
    
    <div className="flex items-center gap-3">
      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-purple-500 to-cyan-500 flex items-center justify-center text-[10px] font-bold text-white shadow-inner">
        {review.name.charAt(0)}
      </div>
      <div>
        <h4 className="text-white text-xs font-bold">{review.name}</h4>
        <p className="text-slate-500 text-[10px] uppercase tracking-wide">{review.role}</p>
      </div>
      <div className="ml-auto text-[10px] font-mono text-cyan-400 bg-cyan-900/20 px-2 py-1 rounded border border-cyan-500/20">
        {review.tech}
      </div>
    </div>
  </div>
);

// Column Component for Infinite Scroll
const MarqueeColumn = ({ reviews, duration, reverse = false }) => {
  return (
    <div className="flex flex-col gap-6 relative overflow-hidden h-[800px]">
      <motion.div
        initial={{ y: reverse ? "-50%" : "0%" }}
        animate={{ y: reverse ? "0%" : "-50%" }}
        transition={{
          duration: duration,
          ease: "linear",
          repeat: Infinity,
        }}
        className="flex flex-col gap-6"
      >
        {/* Duplicate list twice to ensure seamless loop */}
        {[...reviews, ...reviews, ...reviews].map((review, i) => (
          <ReviewCard key={i} review={review} />
        ))}
      </motion.div>
    </div>
  );
};

// --- MAIN SECTION ---

const Testimonials2 = () => {
  const containerRef = useRef(null);
  
  // Scroll Hooks for Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"], // Trigger when section enters/leaves viewport
  });

  // Parallax Values
  const yBg = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]); // Background Text Moves Slower
  const opacityHeader = useTransform(scrollYProgress, [0, 0.2], [0, 1]); // Header Fades in
  const yHeader = useTransform(scrollYProgress, [0, 0.2], [50, 0]); // Header Slides up

  return (
    <section ref={containerRef} className="relative py-32 bg-[#030014] overflow-hidden">
      
      {/* 1. SCROLL PARALLAX BACKGROUND TEXT */}
      <motion.div 
        style={{ y: yBg }} // Apply Parallax Y
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0"
      >
         <h1 className="text-[15vw] font-bold text-white/[0.02] tracking-tighter leading-none">
            COMMUNITY
         </h1>
      </motion.div>

      {/* Lighting Effects */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-[#030014] to-transparent z-10"></div>
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#030014] to-transparent z-10"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 2. SCROLL REVEAL HEADER */}
        <motion.div 
            style={{ opacity: opacityHeader, y: yHeader }}
            className="text-start mb-20"
        >
           <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, type: "spring" }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-green-500/30 bg-green-900/10 text-green-400 text-xs font-mono mb-4"
           >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              10,000+ Active Nodes
           </motion.div>
           
           <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-4">
             Trusted by the <br />
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
               Open Source Elite.
             </span>
           </h2>
        </motion.div>

        {/* 3. SCROLL REVEAL GRID (Scale + Fade Up) */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 50 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px] overflow-hidden mask-gradient"
        >
           {/* Column 1: Slow, Down */}
           <MarqueeColumn reviews={reviews.slice(0, 3)} duration={40} />
           
           {/* Column 2: Fast, Up (With Offset Animation) */}
           <motion.div 
             initial={{ y: 100, opacity: 0 }}
             whileInView={{ y: 0, opacity: 1 }}
             transition={{ delay: 0.2, duration: 0.8 }}
             viewport={{ once: true }}
             className="hidden md:block pt-12"
           >
              <MarqueeColumn reviews={reviews.slice(2, 5)} duration={30} reverse />
           </motion.div>

           {/* Column 3: Medium, Down */}
           <motion.div 
              initial={{ y: 100, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              viewport={{ once: true }}
              className="hidden md:block"
           >
              <MarqueeColumn reviews={reviews.slice(3, 6)} duration={45} />
           </motion.div>
        </motion.div>
        
        {/* 4. SCROLL REVEAL METRICS (Staggered Children) */}
        <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={{
                hidden: { opacity: 0 },
                visible: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
            className="flex flex-wrap justify-center gap-8 mt-12 border-t border-white/5 pt-12"
        >
            {[
                { label: "Uptime", val: "99.99%" },
                { label: "Requests/sec", val: "2.4M+" },
                { label: "Countries", val: "150+" }
            ].map((stat, i) => (
                <motion.div 
                    key={i} 
                    variants={{
                        hidden: { opacity: 0, y: 20 },
                        visible: { opacity: 1, y: 0 }
                    }}
                    className="text-center px-8 border-r last:border-0 border-white/10"
                >
                    <div className="text-2xl md:text-3xl font-bold text-white mb-1">{stat.val}</div>
                    <div className="text-slate-500 text-sm uppercase tracking-widest">{stat.label}</div>
                </motion.div>
            ))}
        </motion.div>

      </div>

      <style jsx>{`
        /* CSS Mask to fade top and bottom of the grid */
        .mask-gradient {
            mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
            -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </section>
  );
};

export default Testimonials2;