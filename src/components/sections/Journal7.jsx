import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    id: 1,
    category: "Craftsmanship",
    date: "Oct 12, 2025",
    title: "The Art of Silk Weaving in Lyon",
    img: "https://images.unsplash.com/photo-1616486029423-aaa4789e7c95?q=80&w=2671&auto=format&fit=crop"
  },
  {
    id: 2,
    category: "Sustainability",
    date: "Sep 28, 2025",
    title: "Redefining Modern Luxury Materials",
    img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?q=80&w=2670&auto=format&fit=crop"
  },
  {
    id: 3,
    category: "Atelier",
    date: "Sep 15, 2025",
    title: "Behind the Scenes: The Winter Campaign",
    img: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=2574&auto=format&fit=crop"
  },
];

const Journal7 = () => {
  return (
    <section className="bg-white text-black py-32 px-6 md:px-12 border-t border-neutral-100">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Header */}
        <div className="mb-20 flex justify-between items-end">
           <h2 className="font-serif text-5xl md:text-7xl font-light">The Journal</h2>
           <a href="#" className="hidden md:block text-sm uppercase tracking-widest border-b border-black pb-1 hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
              View All Stories
           </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
           
           {/* --- LEFT: Featured Sticky Story --- */}
           <div className="relative">
              <div className="sticky top-32 group cursor-pointer">
                 <div className="overflow-hidden mb-8">
                    <img 
                      src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2670&auto=format&fit=crop" 
                      alt="Featured" 
                      className="w-full h-[600px] object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                 </div>
                 <div className="flex justify-between items-start">
                    <div>
                       <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-2 block">
                          Editor's Pick
                       </span>
                       <h3 className="font-serif text-4xl md:text-5xl italic leading-tight mb-4 group-hover:text-[#D4AF37] transition-colors">
                          A Decade of Elegance:<br/> The Anniversary Show
                       </h3>
                       <p className="text-neutral-500 max-w-md leading-relaxed">
                          Reflecting on ten years of uncompromising style, from our humble beginnings in Paris to the global stage.
                       </p>
                    </div>
                    <ArrowUpRight size={32} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                 </div>
              </div>
           </div>

           {/* --- RIGHT: Recent Articles List --- */}
           <div className="flex flex-col gap-16 lg:pt-32">
              {articles.map((article) => (
                 <div key={article.id} className="group cursor-pointer flex flex-col md:flex-row gap-8 items-center border-b border-neutral-100 pb-16 last:border-0">
                    <div className="w-full md:w-1/2 overflow-hidden">
                       <img 
                         src={article.img} 
                         alt={article.title} 
                         className="w-full h-[300px] object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                       />
                    </div>
                    <div className="w-full md:w-1/2">
                       <div className="flex items-center gap-4 mb-4 text-xs font-mono uppercase tracking-widest text-neutral-400">
                          <span>{article.category}</span>
                          <div className="w-8 h-[1px] bg-neutral-300"></div>
                          <span>{article.date}</span>
                       </div>
                       <h4 className="font-serif text-3xl leading-tight mb-6 group-hover:text-[#D4AF37] transition-colors">
                          {article.title}
                       </h4>
                       <span className="text-sm border-b border-neutral-200 pb-1 group-hover:border-[#D4AF37] transition-colors">
                          Read Story
                       </span>
                    </div>
                 </div>
              ))}
           </div>

        </div>

      </div>
    </section>
  );
};

export default Journal7;