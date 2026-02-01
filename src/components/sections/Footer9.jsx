import React from "react";
import { Twitter, Instagram, Github, ArrowUp, Send } from "lucide-react";

const Footer9 = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t-4 border-black text-black">
      
      {/* 1. TOP SECTION: Newsletter & Branding */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        
        {/* Brand Block */}
        <div className="lg:col-span-5 p-12 border-b-4 lg:border-b-0 lg:border-r-4 border-black bg-[#FFDE59] relative overflow-hidden">
           {/* Decorative shape */}
           <div className="absolute -top-10 -right-10 w-40 h-40 bg-white rounded-full border-4 border-black"></div>
           
           <h2 className="text-6xl font-black italic tracking-tighter mb-6 relative z-10">RETROPOP.</h2>
           <p className="font-bold text-xl mb-8 max-w-sm relative z-10">
              Join 50,000+ creators shipping products faster than ever before.
           </p>
           
           {/* Newsletter Form */}
           <div className="relative z-10 flex flex-col gap-4">
              <input 
                type="email" 
                placeholder="YOUR@EMAIL.COM" 
                className="w-full p-4 border-4 border-black text-xl font-bold placeholder:text-black/30 focus:outline-none focus:shadow-[4px_4px_0px_0px_#000] transition-shadow"
              />
              <button className="w-full bg-black text-white border-4 border-black p-4 text-xl font-black uppercase tracking-widest hover:bg-white hover:text-black hover:shadow-[4px_4px_0px_0px_#000] transition-all flex items-center justify-center gap-2">
                 Subscribe <Send size={24} strokeWidth={3} />
              </button>
           </div>
        </div>

        {/* Links Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3">
           
           {/* Column 1 */}
           <div className="p-12 border-b-4 sm:border-b-0 sm:border-r-4 border-black hover:bg-[#CBF3F0] transition-colors duration-300">
              <h4 className="font-black uppercase text-xl mb-6">Product</h4>
              <ul className="space-y-4 font-bold">
                 {["Features", "Pricing", "Integrations", "Changelog", "Docs"].map(link => (
                    <li key={link}><a href="#" className="hover:underline decoration-4 underline-offset-4 decoration-black">{link}</a></li>
                 ))}
              </ul>
           </div>

           {/* Column 2 */}
           <div className="p-12 border-b-4 sm:border-b-0 sm:border-r-4 border-black hover:bg-[#FF914D] transition-colors duration-300">
              <h4 className="font-black uppercase text-xl mb-6">Company</h4>
              <ul className="space-y-4 font-bold">
                 {["About", "Careers", "Blog", "Merch", "Contact"].map(link => (
                    <li key={link}><a href="#" className="hover:underline decoration-4 underline-offset-4 decoration-black">{link}</a></li>
                 ))}
              </ul>
           </div>

           {/* Column 3: Socials & Utility */}
           <div className="p-12 flex flex-col justify-between hover:bg-[#7F56D9] hover:text-white transition-colors duration-300 group">
              <div>
                 <h4 className="font-black uppercase text-xl mb-6">Socials</h4>
                 <div className="flex gap-4">
                    {[Twitter, Instagram, Github].map((Icon, i) => (
                       <a key={i} href="#" className="w-12 h-12 border-4 border-black bg-white text-black flex items-center justify-center shadow-[4px_4px_0px_0px_#000] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
                          <Icon size={24} strokeWidth={3} />
                       </a>
                    ))}
                 </div>
              </div>
              
              <button 
                 onClick={scrollToTop}
                 className="mt-12 w-full bg-white text-black border-4 border-black p-4 font-black uppercase flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_#000] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
              >
                 Back to Top <ArrowUp size={24} strokeWidth={4} />
              </button>
           </div>

        </div>
      </div>

      {/* 2. BOTTOM BAR */}
      <div className="bg-black text-white p-6 flex flex-col md:flex-row justify-between items-center font-mono text-sm uppercase tracking-widest">
         <p>© 2025 Retropop Inc.</p>
         <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-[#FFDE59]">Privacy Policy</a>
            <a href="#" className="hover:text-[#FFDE59]">Terms of Service</a>
         </div>
      </div>

    </footer>
  );
};

export default Footer9;