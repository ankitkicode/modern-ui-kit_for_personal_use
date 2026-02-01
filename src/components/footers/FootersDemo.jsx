import React from "react";
import { motion } from "framer-motion";
import { 
  Anchor, ArrowRight, Twitter, Github, Linkedin, 
  Instagram, Mail, Send, Heart, Globe, Command, 
  Apple, Play, Smartphone, MapPin, Phone, Layers, 
  Copyright, Youtube, Facebook
} from "lucide-react";

// --- HELPERS ---
const FooterWrapper = ({ title, children, className = "" }) => (
  <div className={`w-full border border-white/10 rounded-[2rem] overflow-hidden bg-black relative flex flex-col ${className}`}>
    <div className="absolute top-4 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2 z-20">
      <Anchor size={12} /> {title}
    </div>
    {children}
  </div>
);

// --- 1. THE AGENCY FOOTER (Massive Type) ---
const AgencyFooter = () => {
  return (
    <footer className="bg-black pt-24 pb-10 px-8 relative overflow-hidden">
       <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
       <div className="flex flex-col items-center text-center">
          <p className="text-zinc-500 mb-4">Ready to start your project?</p>
          <motion.h1 
             className="text-6xl md:text-9xl font-black text-white tracking-tighter mb-8 cursor-pointer hover:text-emerald-400 transition-colors"
             whileHover={{ scale: 1.02 }}
             transition={{ type: "spring", stiffness: 300 }}
          >
             LET'S TALK.
          </motion.h1>
          <button className="px-8 py-4 bg-white text-black rounded-full font-bold text-lg hover:bg-zinc-200 transition-colors flex items-center gap-2">
             <Mail size={20} /> Get in touch
          </button>
       </div>
       <div className="mt-24 flex flex-col md:flex-row justify-between items-end gap-8 border-t border-white/10 pt-10">
          <div className="flex gap-6">
             <a href="#" className="text-zinc-400 hover:text-white transition-colors">Instagram</a>
             <a href="#" className="text-zinc-400 hover:text-white transition-colors">Twitter</a>
             <a href="#" className="text-zinc-400 hover:text-white transition-colors">LinkedIn</a>
          </div>
          <div className="text-zinc-600 text-sm">© 2025 Vault Agency.</div>
       </div>
    </footer>
  );
};

// --- 2. SAAS MEGA FOOTER (Columns) ---
const SaasFooter = () => {
  return (
    <footer className="bg-zinc-950 pt-16 pb-8 px-8 border-t border-white/5">
       <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-2">
             <div className="flex items-center gap-2 mb-4 text-white font-bold text-xl">
                <Command className="text-blue-500" /> Vault.UI
             </div>
             <p className="text-zinc-400 text-sm mb-6 max-w-xs">The ultimate design system for modern web applications.</p>
             <div className="flex gap-4">
                <button className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"><Twitter size={18} /></button>
                <button className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"><Github size={18} /></button>
             </div>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Product</h4>
             <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-blue-400">Features</a></li>
                <li><a href="#" className="hover:text-blue-400">Pricing</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Resources</h4>
             <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-blue-400">Docs</a></li>
                <li><a href="#" className="hover:text-blue-400">API</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Company</h4>
             <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-blue-400">About</a></li>
                <li><a href="#" className="hover:text-blue-400">Careers</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-bold mb-4">Legal</h4>
             <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-blue-400">Privacy</a></li>
             </ul>
          </div>
       </div>
       <div className="border-t border-white/5 pt-8 flex justify-between items-center">
          <p className="text-zinc-600 text-sm">© 2025 Vault Inc.</p>
       </div>
    </footer>
  );
};

// --- 3. NEWSLETTER FOCUSED ---
const NewsletterFooter = () => {
  return (
    <footer className="bg-[#050505] py-20 px-8">
       <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Join the revolution.</h2>
          <p className="text-zinc-400 mb-10 max-w-lg mx-auto">Get updates sent straight to your inbox.</p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto mb-12">
             <input type="email" placeholder="Enter your email" className="flex-1 bg-zinc-900 border border-white/10 rounded-xl px-4 py-3 text-white outline-none focus:border-white/30" />
             <button className="bg-white text-black font-bold px-6 py-3 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2">Subscribe <Send size={16} /></button>
          </div>
          <div className="flex justify-center gap-8 text-sm font-medium text-zinc-500">
             <a href="#" className="hover:text-white">Twitter</a>
             <a href="#" className="hover:text-white">Instagram</a>
          </div>
       </div>
    </footer>
  );
};

// --- 4. MINIMAL BAR ---
const MinimalFooter = () => {
  return (
    <footer className="bg-zinc-900 border-t border-white/5 py-6 px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
       <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-white rounded-lg"></div>
          <span className="text-white font-bold">Mono.</span>
       </div>
       <div className="flex gap-6 text-sm text-zinc-400">
          <a href="#" className="hover:text-white">Work</a>
          <a href="#" className="hover:text-white">Studio</a>
          <a href="#" className="hover:text-white">Contact</a>
       </div>
       <p className="text-zinc-600 text-xs">Designed in 2025</p>
    </footer>
  );
};

// --- 5. CTA CARD STYLE ---
const CardFooter = () => {
   return (
      <div className="p-8 bg-[#0a0a0a]">
         <div className="w-full bg-gradient-to-br from-indigo-600 to-purple-700 rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-[80px]"></div>
            <div className="relative z-10">
               <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Boost your workflow.</h2>
               <div className="flex justify-center gap-4">
                  <button className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-full hover:bg-indigo-50">Get Started</button>
               </div>
            </div>
         </div>
         <div className="mt-12 flex justify-between items-center text-zinc-500 text-sm px-4">
            <p>© 2025 Workflow.</p>
            <div className="flex gap-4"><a href="#" className="hover:text-white">Privacy</a></div>
         </div>
      </div>
   );
};

// --- 6. SPLIT SCREEN (Editorial) ---
const SplitFooter = () => {
   return (
      <footer className="flex flex-col md:flex-row min-h-[400px]">
         <div className="md:w-1/2 bg-zinc-900 p-12 flex flex-col justify-between border-r border-white/5">
            <div>
               <div className="w-12 h-12 bg-white rounded-full mb-6"></div>
               <h2 className="text-4xl font-bold text-white max-w-sm leading-tight">Designing for the future of web.</h2>
            </div>
            <div className="mt-12">
               <p className="text-zinc-500 text-sm">San Francisco, CA</p>
               <p className="text-zinc-500 text-sm">hello@vault.ui</p>
            </div>
         </div>
         <div className="md:w-1/2 bg-black p-12 flex flex-col justify-between">
            <div className="grid grid-cols-2 gap-8">
               <div>
                  <h4 className="text-white font-bold mb-6">Explore</h4>
                  <ul className="space-y-4 text-zinc-400">
                     <li><a href="#" className="hover:text-white hover:pl-2 transition-all">Work</a></li>
                     <li><a href="#" className="hover:text-white hover:pl-2 transition-all">Services</a></li>
                     <li><a href="#" className="hover:text-white hover:pl-2 transition-all">Studio</a></li>
                     <li><a href="#" className="hover:text-white hover:pl-2 transition-all">Contact</a></li>
                  </ul>
               </div>
               <div>
                  <h4 className="text-white font-bold mb-6">Socials</h4>
                  <ul className="space-y-4 text-zinc-400">
                     <li><a href="#" className="hover:text-white">Instagram</a></li>
                     <li><a href="#" className="hover:text-white">Twitter</a></li>
                     <li><a href="#" className="hover:text-white">LinkedIn</a></li>
                  </ul>
               </div>
            </div>
            <div className="mt-12 flex justify-between items-end border-t border-white/10 pt-6">
               <span className="text-zinc-600 text-xs">Privacy Policy</span>
               <span className="text-zinc-600 text-xs">© 2025</span>
            </div>
         </div>
      </footer>
   );
};

// --- 7. APP DOWNLOAD (Mobile Focus) ---
const AppFooter = () => {
   return (
      <footer className="bg-zinc-950 py-16 px-8 border-t border-white/5">
         <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="text-center md:text-left">
               <h2 className="text-3xl font-bold text-white mb-4">Experience Vault on Mobile</h2>
               <p className="text-zinc-400 mb-8 max-w-md">Download our app to manage your projects on the go. Available on iOS and Android.</p>
               <div className="flex gap-4 justify-center md:justify-start">
                  <button className="flex items-center gap-3 bg-white text-black px-5 py-2.5 rounded-xl hover:bg-zinc-200 transition-colors">
                     <Apple size={24} />
                     <div className="text-left leading-none">
                        <span className="text-[10px] uppercase font-bold block mb-0.5">Download on the</span>
                        <span className="text-sm font-bold">App Store</span>
                     </div>
                  </button>
                  <button className="flex items-center gap-3 bg-zinc-800 text-white border border-white/10 px-5 py-2.5 rounded-xl hover:bg-zinc-700 transition-colors">
                     <Play size={24} fill="currentColor" />
                     <div className="text-left leading-none">
                        <span className="text-[10px] uppercase font-bold block mb-0.5">Get it on</span>
                        <span className="text-sm font-bold">Google Play</span>
                     </div>
                  </button>
               </div>
            </div>
            
            <div className="relative">
               <div className="w-48 h-48 bg-white p-2 rounded-2xl rotate-3">
                  <div className="w-full h-full border-2 border-dashed border-zinc-300 rounded-xl flex flex-col items-center justify-center text-black">
                     <Smartphone size={40} className="mb-2 text-zinc-400" />
                     <span className="text-xs font-bold uppercase tracking-widest">Scan Code</span>
                  </div>
               </div>
               <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-emerald-500 rounded-full flex items-center justify-center text-black font-bold animate-bounce">
                  Free
               </div>
            </div>
         </div>
      </footer>
   );
};

// --- 8. DETAILED DIRECTORY (SEO) ---
const DirectoryFooter = () => {
   return (
      <footer className="bg-black pt-16 pb-8 px-8 border-t border-white/10">
         <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">
            {[1, 2, 3, 4, 5].map((col) => (
               <div key={col}>
                  <h4 className="text-white font-bold mb-4">Category {col}</h4>
                  <ul className="space-y-2 text-sm text-zinc-500">
                     {[1,2,3,4].map(link => (
                        <li key={link}><a href="#" className="hover:text-zinc-300 hover:underline">Resource Link {link}</a></li>
                     ))}
                  </ul>
               </div>
            ))}
         </div>
         <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 gap-4">
            <div className="flex items-center gap-2">
               <Globe size={16} className="text-zinc-400" />
               <select className="bg-transparent text-zinc-400 text-sm outline-none cursor-pointer">
                  <option>English (US)</option>
                  <option>Español</option>
                  <option>Français</option>
               </select>
            </div>
            <div className="flex gap-6 text-zinc-500">
               <Facebook size={20} className="hover:text-white cursor-pointer" />
               <Twitter size={20} className="hover:text-white cursor-pointer" />
               <Youtube size={20} className="hover:text-white cursor-pointer" />
               <Linkedin size={20} className="hover:text-white cursor-pointer" />
            </div>
         </div>
      </footer>
   );
};

// --- 9. CENTERED STACK ---
const CenteredStack = () => {
   return (
      <footer className="bg-zinc-900 py-16 flex flex-col items-center text-center px-4">
         <div className="w-12 h-12 bg-white rounded-xl mb-6"></div>
         <h3 className="text-2xl font-bold text-white mb-8">Design. Build. Ship.</h3>
         <nav className="flex flex-wrap justify-center gap-8 text-zinc-400 font-medium mb-10">
            <a href="#" className="hover:text-white">Home</a>
            <a href="#" className="hover:text-white">About</a>
            <a href="#" className="hover:text-white">Services</a>
            <a href="#" className="hover:text-white">Work</a>
            <a href="#" className="hover:text-white">Blog</a>
            <a href="#" className="hover:text-white">Contact</a>
         </nav>
         <div className="flex gap-4 mb-10">
            {[Twitter, Instagram, Github].map((Icon, i) => (
               <a key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all">
                  <Icon size={18} />
               </a>
            ))}
         </div>
         <p className="text-zinc-600 text-xs">© 2025 Vault Inc. All rights reserved.</p>
      </footer>
   );
};

// --- 10. FLOATING DOCK FOOTER ---
const DockFooter = () => {
   return (
      <div className="h-64 bg-gradient-to-b from-zinc-900 to-black relative flex flex-col justify-end pb-8 items-center overflow-hidden">
         {/* Background Grid */}
         <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
         
         <div className="relative z-10 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 px-6 py-3 bg-zinc-800/80 backdrop-blur-md rounded-full border border-white/10 shadow-2xl">
               <button className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"><Layers size={20} /></button>
               <div className="w-px h-6 bg-white/10 mx-1"></div>
               <button className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"><Twitter size={20} /></button>
               <button className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"><Github size={20} /></button>
               <button className="p-2 hover:bg-white/10 rounded-full text-zinc-400 hover:text-white transition-colors"><Mail size={20} /></button>
            </div>
            <p className="text-zinc-500 text-[10px] tracking-widest uppercase flex items-center gap-1">
               <Copyright size={10} /> 2025 Vault Systems
            </p>
         </div>
      </div>
   );
};

// --- MAIN DEMO PAGE ---
const FootersDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-slate-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Footers <span className="text-zinc-600">& Bottoms.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">From massive agency footers to clean SaaS grids. The perfect way to end a page.</p>
        </div>

        <div className="flex flex-col gap-12">
          <FooterWrapper title="01 — The Agency (Massive Type)"><AgencyFooter /></FooterWrapper>
          <FooterWrapper title="02 — SaaS Grid (Data Dense)"><SaasFooter /></FooterWrapper>
          <FooterWrapper title="03 — Newsletter Focused"><NewsletterFooter /></FooterWrapper>
          <FooterWrapper title="04 — CTA Card Style"><CardFooter /></FooterWrapper>
          <FooterWrapper title="05 — Minimal Bar"><MinimalFooter /></FooterWrapper>
          <FooterWrapper title="06 — Split Screen (Editorial)"><SplitFooter /></FooterWrapper>
          <FooterWrapper title="07 — App Download (Mobile)"><AppFooter /></FooterWrapper>
          <FooterWrapper title="08 — Detailed Directory (SEO)"><DirectoryFooter /></FooterWrapper>
          <FooterWrapper title="09 — Centered Stack"><CenteredStack /></FooterWrapper>
          <FooterWrapper title="10 — Floating Dock"><DockFooter /></FooterWrapper>
        </div>
      </div>
    </div>
  );
};

export default FootersDemo;