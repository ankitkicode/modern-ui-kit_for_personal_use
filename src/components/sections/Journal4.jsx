import React, { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    id: 1,
    date: "Oct 2025",
    title: "The Death of UI Design",
    category: "Opinion",
    img: "https://images.unsplash.com/photo-1558655146-d09347e0b7a9?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    date: "Sep 2025",
    title: "Sustainable Brutalism",
    category: "Architecture",
    img: "https://images.unsplash.com/photo-1518005052351-4e86fa2271a4?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 3,
    date: "Aug 2025",
    title: "Silence as a Feature",
    category: "Philosophy",
    img: "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?q=80&w=2068&auto=format&fit=crop"
  },
  {
    id: 4,
    date: "Jul 2025",
    title: "Digital Spaces in VR",
    category: "Technology",
    img: "https://images.unsplash.com/photo-1614713568397-b30b779d0ff1?q=80&w=2070&auto=format&fit=crop"
  }
];

const JournalItem = ({ article, setHoveredImg, x, y }) => {
  return (
    <div 
      onMouseEnter={() => setHoveredImg(article.img)}
      onMouseLeave={() => setHoveredImg(null)}
      className="group flex flex-col md:flex-row md:items-center justify-between border-t border-black/10 py-8 md:py-12 cursor-pointer hover:px-4 transition-all duration-500"
    >
      <div className="flex items-baseline gap-12 w-full md:w-1/2">
         <span className="font-mono text-xs text-neutral-400 w-20">{article.date}</span>
         <h3 className="text-2xl md:text-4xl font-light group-hover:italic transition-all">{article.title}</h3>
      </div>
      
      <div className="flex items-center justify-between md:justify-end gap-12 w-full md:w-1/2 mt-4 md:mt-0">
         <span className="font-mono text-xs uppercase tracking-widest border border-black/10 px-3 py-1 rounded-full">
            {article.category}
         </span>
         <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <ArrowUpRight size={20} />
         </div>
      </div>
    </div>
  );
};

const Journal4 = () => {
  const [hoveredImg, setHoveredImg] = useState(null);
  const ref = useRef(null);

  // Mouse Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  function handleMouseMove(e) {
    const { clientX, clientY } = e;
    // Offset slightly so cursor isn't directly on top
    x.set(clientX - 200); 
    y.set(clientY - 150); 
  }

  return (
    <section 
      ref={ref} 
      onMouseMove={handleMouseMove} 
      className="bg-white text-black py-32 px-8 relative overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="flex justify-between items-end mb-20">
           <h2 className="text-5xl md:text-7xl font-light tracking-tighter">Journal</h2>
           <a href="#" className="hidden md:block text-xs font-mono uppercase tracking-widest border-b border-black pb-1 hover:opacity-50 transition-opacity">View All Posts</a>
        </div>

        <div className="border-b border-black/10">
           {articles.map((article) => (
              <JournalItem key={article.id} article={article} setHoveredImg={setHoveredImg} />
           ))}
        </div>
      </div>

      {/* FLOATING IMAGE PORTAL */}
      <motion.div
        style={{ x: mouseX, y: mouseY, left: 0, top: 0 }}
        className="pointer-events-none fixed z-50 w-[400px] h-[300px] rounded-lg overflow-hidden hidden md:block"
        animate={{ 
           opacity: hoveredImg ? 1 : 0,
           scale: hoveredImg ? 1 : 0.8
        }}
        transition={{ duration: 0.3 }}
      >
         {hoveredImg && (
            <img src={hoveredImg} alt="Preview" className="w-full h-full object-cover" />
         )}
      </motion.div>

    </section>
  );
};

export default Journal4;