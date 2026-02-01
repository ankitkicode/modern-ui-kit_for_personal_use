import React from "react";
import { ArrowRight, Zap, Github, Twitter, Linkedin } from "lucide-react";

const Footer8 = () => {
  return (
    <footer className="bg-[#050505] text-white pt-32 relative overflow-hidden border-t border-white/10">
      
      {/* Giant Background Text */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[20vw] font-black text-white/5 leading-none select-none pointer-events-none">
         PULSE
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 pb-20">
         
         {/* CTA Section */}
         <div className="text-center mb-32">
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
               Ready to ship?
            </h2>
            <p className="text-xl text-zinc-400 mb-10">Start your 14-day free trial today.</p>
            <button className="px-10 py-5 bg-pink-500 rounded-full font-bold text-lg hover:bg-pink-600 transition-all shadow-[0_0_40px_-10px_#ec4899] hover:shadow-[0_0_60px_-10px_#ec4899] flex items-center gap-3 mx-auto">
               Get Started Now <ArrowRight />
            </button>
         </div>

         {/* Footer Links */}
         <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-20 border-t border-white/10 pt-16">
            <div className="col-span-2 md:col-span-1">
               <div className="flex items-center gap-2 font-bold text-white mb-6">
                  <div className="w-8 h-8 bg-pink-600 rounded-lg flex items-center justify-center">
                     <Zap size={18} fill="currentColor" />
                  </div>
                  Pulse.
               </div>
               <p className="text-sm text-zinc-500 mb-6">
                  The operating system for modern creative teams.
               </p>
               <div className="flex gap-4">
                  <Github className="text-zinc-500 hover:text-white cursor-pointer transition-colors" size={20} />
                  <Twitter className="text-zinc-500 hover:text-white cursor-pointer transition-colors" size={20} />
                  <Linkedin className="text-zinc-500 hover:text-white cursor-pointer transition-colors" size={20} />
               </div>
            </div>
            
            <div>
               <h4 className="font-bold text-white mb-6">Product</h4>
               <ul className="space-y-4 text-sm text-zinc-500">
                  <li className="hover:text-pink-400 cursor-pointer">Features</li>
                  <li className="hover:text-pink-400 cursor-pointer">Integrations</li>
                  <li className="hover:text-pink-400 cursor-pointer">Changelog</li>
                  <li className="hover:text-pink-400 cursor-pointer">Docs</li>
               </ul>
            </div>

            <div>
               <h4 className="font-bold text-white mb-6">Company</h4>
               <ul className="space-y-4 text-sm text-zinc-500">
                  <li className="hover:text-pink-400 cursor-pointer">About Us</li>
                  <li className="hover:text-pink-400 cursor-pointer">Careers</li>
                  <li className="hover:text-pink-400 cursor-pointer">Blog</li>
                  <li className="hover:text-pink-400 cursor-pointer">Contact</li>
               </ul>
            </div>

            <div>
               <h4 className="font-bold text-white mb-6">Legal</h4>
               <ul className="space-y-4 text-sm text-zinc-500">
                  <li className="hover:text-pink-400 cursor-pointer">Privacy Policy</li>
                  <li className="hover:text-pink-400 cursor-pointer">Terms of Service</li>
                  <li className="hover:text-pink-400 cursor-pointer">Cookie Policy</li>
               </ul>
            </div>
         </div>

         <div className="text-center text-xs text-zinc-700 font-mono uppercase tracking-widest">
            © 2025 Pulse Inc. All rights reserved.
         </div>

      </div>
    </footer>
  );
};

export default Footer8;