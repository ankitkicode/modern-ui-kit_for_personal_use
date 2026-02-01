import React from "react";
import { ArrowRight, Instagram, Facebook, Twitter } from "lucide-react";

const Footer7 = () => {
  return (
    <footer className="bg-[#111] text-white pt-32 pb-12 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto">
        
        {/* Top: Newsletter & Brand */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32 border-b border-white/10 pb-20">
           <div>
              <h2 className="font-serif text-6xl md:text-8xl mb-8 tracking-tight">Lumière</h2>
              <p className="text-neutral-400 max-w-sm leading-relaxed">
                 Redefining modern luxury through sustainable craftsmanship and timeless design.
              </p>
           </div>

           <div className="flex flex-col justify-end">
              <span className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">
                 Newsletter
              </span>
              <div className="relative group">
                 <input 
                   type="email" 
                   placeholder="Enter your email address" 
                   className="w-full bg-transparent border-b border-white/20 py-6 text-xl md:text-2xl font-serif text-white placeholder:text-neutral-600 focus:outline-none focus:border-white transition-colors"
                 />
                 <button className="absolute right-0 top-1/2 -translate-y-1/2 text-neutral-500 group-hover:text-white transition-colors">
                    <span className="hidden md:inline mr-4 text-xs uppercase tracking-widest">Subscribe</span>
                    <ArrowRight className="inline" />
                 </button>
              </div>
           </div>
        </div>

        {/* Middle: Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
           <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">Shop</h4>
              <ul className="space-y-4 font-serif text-lg text-neutral-300">
                 <li><a href="#" className="hover:text-white hover:italic transition-all">New Arrivals</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Ready to Wear</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Accessories</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Gift Cards</a></li>
              </ul>
           </div>
           <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">Atelier</h4>
              <ul className="space-y-4 font-serif text-lg text-neutral-300">
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Our Story</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Sustainability</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Careers</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Press</a></li>
              </ul>
           </div>
           <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">Client Services</h4>
              <ul className="space-y-4 font-serif text-lg text-neutral-300">
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Contact Us</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Shipping & Returns</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">Size Guide</a></li>
                 <li><a href="#" className="hover:text-white hover:italic transition-all">FAQ</a></li>
              </ul>
           </div>
           <div>
              <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-500 mb-6">Follow Us</h4>
              <div className="flex gap-6 text-neutral-400">
                 <a href="#" className="hover:text-white transition-colors"><Instagram /></a>
                 <a href="#" className="hover:text-white transition-colors"><Facebook /></a>
                 <a href="#" className="hover:text-white transition-colors"><Twitter /></a>
              </div>
           </div>
        </div>

        {/* Bottom: Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-neutral-600 font-mono">
           <p>© 2025 Lumière Paris. All Rights Reserved.</p>
           <div className="flex gap-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
           </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer7;