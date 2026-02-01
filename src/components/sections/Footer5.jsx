import React from "react";
import { motion } from "framer-motion";
import { Twitch, Twitter, Youtube, Gamepad2, ArrowUpRight, ShieldAlert, Disc } from "lucide-react";

// --- SPONSORS MARQUEE ---
const sponsors = ["LOGITECH G", "RED BULL", "NVIDIA", "SECRET LAB", "INTEL", "CORSAIR", "ALIENWARE", "TWITCH"];

const SponsorTicker = () => {
  return (
    <div className="w-full bg-[#ff003c] py-4 overflow-hidden border-y-4 border-black relative z-20 transform -skew-y-1">
      <div className="flex whitespace-nowrap">
        <motion.div 
          animate={{ x: "-50%" }}
          transition={{ duration: 20, ease: "linear", repeat: Infinity }}
          className="flex gap-16 items-center"
        >
          {[...sponsors, ...sponsors, ...sponsors].map((sponsor, i) => (
            <div key={i} className="flex items-center gap-4 text-black font-black italic text-2xl tracking-tighter select-none">
               <ZapIcon /> {sponsor}
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

const ZapIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="transform skew-x-12">
        <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" />
    </svg>
);

// --- SOCIAL BUTTON ---
const SocialLink = ({ icon: Icon, label }) => (
    <a href="#" className="group flex items-center justify-between w-full p-4 bg-[#111] border border-zinc-800 hover:border-[#ff003c] hover:bg-[#ff003c] transition-all duration-300 transform skew-x-12">
        <div className="flex items-center gap-3 transform -skew-x-12">
            <Icon size={20} className="text-zinc-500 group-hover:text-black transition-colors" />
            <span className="font-bold uppercase text-zinc-400 group-hover:text-black tracking-wider">{label}</span>
        </div>
        <ArrowUpRight size={18} className="transform -skew-x-12 text-zinc-600 group-hover:text-black opacity-0 group-hover:opacity-100 transition-all" />
    </a>
);

const Footer5 = () => {
  return (
    <footer className="bg-[#050505] text-white pt-20 overflow-hidden relative">
      
      {/* 1. SPONSOR MARQUEE (Angled Strip) */}
      <SponsorTicker />

      {/* 2. MAIN FOOTER CONTENT */}
      <div className="max-w-[1600px] mx-auto px-6 py-24 relative z-10">
         <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24">
            
            {/* BRANDING (Left) */}
            <div className="lg:col-span-5 space-y-8">
                <div className="flex items-center gap-2 font-black text-4xl tracking-tighter italic uppercase">
                    <Gamepad2 size={40} className="text-[#ff003c]" />
                    <span>NEXUS<span className="text-[#ff003c]">.GG</span></span>
                </div>
                <p className="text-xl text-zinc-400 font-medium max-w-md leading-relaxed">
                    We are the architects of the new meta. Dominating global esports tournaments since 2025.
                </p>
                <div className="flex gap-4">
                    <div className="px-4 py-2 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        Servers Online
                    </div>
                    <div className="px-4 py-2 bg-zinc-900 border border-zinc-700 rounded text-xs font-bold uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                        <ShieldAlert size={14} className="text-yellow-500" />
                        VAC Secured
                    </div>
                </div>
            </div>

            {/* LINKS (Middle) */}
            <div className="lg:col-span-3">
                <h4 className="font-black italic uppercase text-2xl mb-8 text-white">Sitemap</h4>
                <ul className="space-y-4 font-bold uppercase tracking-wide text-zinc-500">
                    {["Team Roster", "Match Schedule", "Official Merch", "Partner Program", "Careers"].map(link => (
                        <li key={link}>
                            <a href="#" className="hover:text-[#ff003c] hover:pl-2 transition-all duration-200 block">
                                {link}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>

            {/* SOCIALS & DISCORD (Right) */}
            <div className="lg:col-span-4 space-y-4">
                <SocialLink icon={Twitch} label="Twitch" />
                <SocialLink icon={Twitter} label="Twitter / X" />
                <SocialLink icon={Youtube} label="YouTube" />
                
                {/* Massive Discord CTA */}
                <a href="#" className="group relative block w-full mt-8 p-8 bg-[#5865F2] hover:bg-[#4752C4] transition-colors transform skew-x-12 overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
                    <div className="transform -skew-x-12 flex flex-col items-center text-center relative z-10">
                        <Disc size={40} className="text-white mb-4 animate-spin-slow" />
                        <h3 className="text-3xl font-black italic uppercase tracking-tighter text-white">
                            Join The Server
                        </h3>
                        <p className="text-white/80 font-bold text-sm mt-1 uppercase tracking-widest">
                            25,000+ Members Online
                        </p>
                    </div>
                </a>
            </div>

         </div>
      </div>

      {/* 3. COPYRIGHT BAR */}
      <div className="border-t border-zinc-900 bg-black py-6">
         <div className="max-w-[1600px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs font-bold uppercase tracking-widest text-zinc-600">
            <p>&copy; 2025 NEXUS ESPORTS LTD.</p>
            <div className="flex gap-8 mt-4 md:mt-0">
                <a href="#" className="hover:text-white">Privacy Policy</a>
                <a href="#" className="hover:text-white">Terms of Service</a>
                <a href="#" className="hover:text-white">Cookie Settings</a>
            </div>
         </div>
      </div>

      {/* Background Graphic */}
      <div className="absolute bottom-0 right-0 pointer-events-none opacity-5 select-none">
          <h1 className="text-[15vw] font-black text-white italic leading-none translate-y-1/3">
              GGWP
          </h1>
      </div>

      <style jsx>{`
        @keyframes spin-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
            animation: spin-slow 10s linear infinite;
        }
      `}</style>
    </footer>
  );
};

export default Footer5;