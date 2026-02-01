import React from "react";
import { motion } from "framer-motion";
import { 
  Landmark, ArrowRight, Send, Twitter, Linkedin, 
  Github, Disc, ShieldCheck, Globe 
} from "lucide-react";

const SocialLink = ({ icon: Icon, href }) => (
  <a 
    href={href} 
    className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 hover:border-white/20 transition-all duration-300"
  >
    <Icon size={18} />
  </a>
);

const FooterLink = ({ text }) => (
  <li>
    <a href="#" className="group flex items-center gap-2 text-sm text-zinc-500 hover:text-emerald-400 transition-colors">
      <span className="w-1 h-1 rounded-full bg-zinc-700 group-hover:bg-emerald-400 transition-colors"></span>
      {text}
    </a>
  </li>
);

const Footer11 = () => {
  return (
    <footer className="relative bg-[#010205] overflow-hidden pt-20">
      
      {/* 1. GIANT CTA SECTION */}
      <div className="px-6 mb-20">
        <div className="max-w-7xl mx-auto relative">
           
           {/* Glow Effect */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

           <div className="relative z-10 bg-zinc-900/30 border border-white/10 backdrop-blur-xl rounded-[3rem] p-12 md:p-24 text-center overflow-hidden group">
              
              {/* Noise Overlay */}
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10"></div>
              
              <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.8 }}
              >
                 <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white mb-8 leading-[0.9]">
                    Wealth management <br/>
                    <span className="text-zinc-500">on autopilot.</span>
                 </h2>
                 <p className="text-xl text-zinc-400 mb-10 max-w-xl mx-auto">
                    Join 2 million+ investors today. No hidden fees, just pure growth.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-[#010205] text-lg font-bold rounded-full transition-all hover:scale-105 shadow-[0_0_40px_-10px_#10b981] flex items-center gap-2">
                       Open Account <ArrowRight size={20} />
                    </button>
                    <button className="px-10 py-5 bg-white/5 border border-white/10 text-white text-lg font-bold rounded-full hover:bg-white/10 transition-colors">
                       Contact Sales
                    </button>
                 </div>
              </motion.div>

              {/* Decorative Lines */}
              <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent"></div>
           </div>
        </div>
      </div>

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="border-t border-white/10 bg-[#02040a] relative z-20">
         <div className="max-w-7xl mx-auto px-6 pt-20 pb-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
               
               {/* Brand & Newsletter */}
               <div className="lg:col-span-5">
                  <div className="flex items-center gap-2 mb-6">
                     <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center text-black font-bold">
                        <Landmark size={18} />
                     </div>
                     <span className="text-xl font-bold text-white">Vault<span className="text-emerald-500">X</span></span>
                  </div>
                  <p className="text-zinc-400 text-sm mb-8 max-w-sm leading-relaxed">
                     We are building the financial operating system for the internet generation. 
                     Secure, fast, and borderless.
                  </p>
                  
                  {/* Newsletter Input */}
                  <div className="relative max-w-sm">
                     <input 
                        type="email" 
                        placeholder="Enter your email" 
                        className="w-full bg-zinc-900 border border-zinc-800 rounded-full py-3 pl-5 pr-12 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors"
                     />
                     <button className="absolute right-1.5 top-1.5 p-1.5 bg-emerald-500 rounded-full text-black hover:bg-emerald-400 transition-colors">
                        <ArrowRight size={16} />
                     </button>
                  </div>
               </div>

               {/* Links Grid */}
               <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-3 gap-8">
                  <div>
                     <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Product</h4>
                     <ul className="space-y-4">
                        <FooterLink text="Global Accounts" />
                        <FooterLink text="Virtual Cards" />
                        <FooterLink text="Instant Loans" />
                        <FooterLink text="Rewards" />
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Company</h4>
                     <ul className="space-y-4">
                        <FooterLink text="About Us" />
                        <FooterLink text="Careers" />
                        <FooterLink text="Press Kit" />
                        <FooterLink text="Contact" />
                     </ul>
                  </div>
                  <div>
                     <h4 className="font-bold text-white mb-6 text-sm uppercase tracking-wider">Resources</h4>
                     <ul className="space-y-4">
                        <FooterLink text="Community" />
                        <FooterLink text="Help Center" />
                        <FooterLink text="Status" />
                        <FooterLink text="API Docs" />
                     </ul>
                  </div>
               </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
               <div className="flex flex-col md:flex-row items-center gap-6 md:gap-8">
                  <span className="text-zinc-600 text-xs">© 2025 VaultX Inc.</span>
                  
                  {/* System Status Indicator */}
                  <div className="flex items-center gap-2 px-3 py-1 bg-zinc-900 rounded-full border border-white/5">
                     <span className="relative flex h-2 w-2">
                       <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                       <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                     </span>
                     <span className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Systems Normal</span>
                  </div>
               </div>

               <div className="flex gap-4">
                  <SocialLink icon={Twitter} href="#" />
                  <SocialLink icon={Github} href="#" />
                  <SocialLink icon={Linkedin} href="#" />
               </div>
            </div>

         </div>

         {/* MASSIVE BACKGROUND TEXT */}
         <div className="absolute bottom-0 left-0 right-0 pointer-events-none select-none overflow-hidden flex justify-center">
            <h1 className="text-[15vw] md:text-[20vw] font-black text-white/[0.02] tracking-tighter leading-none translate-y-[30%]">
               VAULT
            </h1>
         </div>
      </div>
    </footer>
  );
};

export default Footer11;