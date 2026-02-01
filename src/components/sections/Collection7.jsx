import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Plus } from "lucide-react";

// --- DATA ---
const products = [
  {
    id: 1,
    name: "Silk Evening Gown",
    price: "$1,200",
    cat: "Dresses",
    img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=2583&auto=format&fit=crop",
    height: "h-[600px]", // Tall
  },
  {
    id: 2,
    name: "Structured Blazer",
    price: "$850",
    cat: "Outerwear",
    img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=2574&auto=format&fit=crop",
    height: "h-[400px]", // Short
  },
  {
    id: 3,
    name: "Pleated Midi Skirt",
    price: "$450",
    cat: "Bottoms",
    img: "https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?q=80&w=2664&auto=format&fit=crop",
    height: "h-[500px]", // Medium
  },
  {
    id: 4,
    name: "Cashmere Turtleneck",
    price: "$550",
    cat: "Knitwear",
    img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=2678&auto=format&fit=crop",
    height: "h-[550px]", // Tall
  },
  {
    id: 5,
    name: "Leather Tote",
    price: "$1,800",
    cat: "Accessories",
    img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=2670&auto=format&fit=crop",
    height: "h-[450px]", // Medium
  },
  {
    id: 6,
    name: "Velvet Loafers",
    price: "$620",
    cat: "Shoes",
    img: "https://images.unsplash.com/photo-1531310197838-ccb0d71415f3?q=80&w=2574&auto=format&fit=crop",
    height: "h-[400px]", // Short
  },
];

// --- PRODUCT CARD ---
const ProductCard = ({ item }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`relative group ${item.height} w-full mb-12 cursor-pointer`}
    >
      <div className="w-full h-full overflow-hidden bg-[#f4f4f4]">
         <img 
           src={item.img} 
           alt={item.name} 
           className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
         />
         
         {/* Hover Overlay */}
         <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
         
         {/* Quick Add Button */}
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-1/2 translate-y-4">
            <button className="bg-white text-black px-6 py-3 uppercase text-xs tracking-widest hover:bg-[#D4AF37] hover:text-white transition-colors flex items-center gap-2">
               <Plus size={14} /> Quick Add
            </button>
         </div>
      </div>

      {/* Info Below */}
      <div className="mt-4 flex justify-between items-start px-1">
         <div>
            <h3 className="font-serif text-lg text-black italic">{item.name}</h3>
            <p className="text-xs uppercase tracking-widest text-neutral-500 mt-1">{item.cat}</p>
         </div>
         <span className="font-mono text-sm text-black">{item.price}</span>
      </div>
    </motion.div>
  );
};

// --- MAIN SECTION ---
const Collection7 = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Parallax Columns (Move at different speeds)
  const yColumn1 = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const yColumn2 = useTransform(scrollYProgress, [0, 1], [0, -200]); // Moves faster
  const yColumn3 = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <section ref={containerRef} className="bg-white text-black py-32 px-6 md:px-12 overflow-hidden">
      
      {/* Header */}
      <div className="max-w-[1800px] mx-auto mb-20 text-center">
         <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 mb-4 block">
            Autumn / Winter 2025
         </span>
         <h2 className="font-serif text-5xl md:text-7xl font-light italic">
            The Atelier Collection
         </h2>
      </div>

      {/* MASONRY GRID (3 Columns) */}
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
         
         {/* Column 1 */}
         <motion.div style={{ y: yColumn1 }} className="flex flex-col">
            <ProductCard item={products[0]} />
            <ProductCard item={products[3]} />
         </motion.div>

         {/* Column 2 (Offset start) */}
         <motion.div style={{ y: yColumn2 }} className="flex flex-col md:pt-20">
            <ProductCard item={products[1]} />
            <ProductCard item={products[4]} />
         </motion.div>

         {/* Column 3 */}
         <motion.div style={{ y: yColumn3 }} className="flex flex-col md:pt-40">
            <ProductCard item={products[2]} />
            <ProductCard item={products[5]} />
         </motion.div>

      </div>

      {/* Bottom Link */}
      <div className="text-center mt-20">
         <a href="#" className="inline-block border-b border-black pb-1 text-sm uppercase tracking-widest hover:text-[#D4AF37] hover:border-[#D4AF37] transition-colors">
            View All Products
         </a>
      </div>

    </section>
  );
};

export default Collection7;