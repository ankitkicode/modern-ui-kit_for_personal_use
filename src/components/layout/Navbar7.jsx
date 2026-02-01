import React, { useState } from "react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X, User } from "lucide-react";

const Navbar7 = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <>
      <motion.nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled || isMenuOpen ? "bg-white/80 backdrop-blur-md text-black py-4" : "bg-transparent text-white py-6"
        }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Left: Menu & Search */}
          <div className="flex items-center gap-6">
            <button 
                onClick={() => setIsMenuOpen(true)}
                className="flex items-center gap-2 group"
            >
                <Menu size={20} />
                <span className="hidden md:block text-xs uppercase tracking-widest font-medium group-hover:underline decoration-1 underline-offset-4">
                    Shop
                </span>
            </button>
            <button className="hidden md:block hover:opacity-60 transition-opacity">
                <Search size={20} />
            </button>
          </div>

          {/* Center: Brand Logo */}
          <div className="absolute left-1/2 -translate-x-1/2 text-center">
             <h1 className="font-serif text-2xl md:text-3xl tracking-widest font-bold uppercase cursor-pointer">
                Lumière
             </h1>
          </div>

          {/* Right: Account & Cart */}
          <div className="flex items-center gap-6">
             <button className="hidden md:block text-xs uppercase tracking-widest font-medium hover:underline decoration-1 underline-offset-4">
                Account
             </button>
             <button className="relative group">
                <ShoppingBag size={20} />
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#D4AF37]"></span>
                </span>
             </button>
          </div>

        </div>
      </motion.nav>

      {/* --- FULL SCREEN MEGA MENU --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-white text-black pt-32 px-6 md:px-12 pb-12 overflow-y-auto"
          >
             {/* Close Button */}
             <button 
                onClick={() => setIsMenuOpen(false)}
                className="absolute top-8 right-8 md:top-12 md:right-12 p-2 hover:rotate-90 transition-transform duration-300"
             >
                <X size={32} />
             </button>

             <div className="max-w-[1600px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
                
                {/* Links Column 1 */}
                <div className="md:col-span-3 space-y-2">
                   <h4 className="font-serif text-2xl italic mb-6 text-neutral-400">Collections</h4>
                   {["New Arrivals", "Best Sellers", "Summer '25", "The Atelier", "Accessories"].map(item => (
                      <a key={item} href="#" className="block text-4xl md:text-5xl font-light tracking-tight hover:italic hover:translate-x-4 transition-all duration-300">{item}</a>
                   ))}
                </div>

                {/* Links Column 2 */}
                <div className="md:col-span-3 space-y-4 md:mt-14">
                   <h4 className="font-mono text-xs uppercase tracking-widest text-neutral-400 mb-4">Categories</h4>
                   {["Dresses", "Outerwear", "Denim", "Shoes", "Jewelry", "Bags"].map(item => (
                      <a key={item} href="#" className="block text-lg hover:text-[#D4AF37] transition-colors">{item}</a>
                   ))}
                </div>

                {/* Featured Image */}
                <div className="md:col-span-6 h-[400px] md:h-full bg-neutral-100 rounded-lg overflow-hidden relative group">
                   <img 
                     src="https://images.unsplash.com/photo-1490481651871-32d2e76f89a2?q=80&w=2070&auto=format&fit=crop" 
                     alt="Campaign" 
                     className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                   />
                   <div className="absolute bottom-8 left-8 text-white">
                      <p className="font-mono text-xs uppercase tracking-widest mb-2">Campaign</p>
                      <h3 className="font-serif text-3xl italic">The Golden Hour</h3>
                   </div>
                </div>

             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar7;