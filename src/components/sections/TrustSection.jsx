import React from "react";
import { motion } from "framer-motion";
import { Star, Quote, CheckCircle2, Building2 } from "lucide-react";

const companies = [
  "Coinbase", "Stripe", "Linear", "Mercury", "OpenAI", "Vercel", "Shopify"
];

const reviews = [
  { 
    name: "Alex Rivera", 
    role: "Founder @ Nexus", 
    text: "The API integrations are seamless. VaultX saved my startup 20+ hours of manual reconciliation every week. It's magic.",
    img: "https://i.pravatar.cc/150?u=a042581f4e29026024d"
  },
  { 
    name: "Sarah Jenkins", 
    role: "Angel Investor", 
    text: "Finally, a banking interface that matches the quality of the software I invest in. The Metal Card is a conversation starter.",
    img: "https://i.pravatar.cc/150?u=a042581f4e29026704d"
  },
  { 
    name: "David Kim", 
    role: "Freelance Dev", 
    text: "Zero fees on international transfers changed my business margins overnight. I can't imagine going back to traditional banks.",
    img: "https://i.pravatar.cc/150?u=a04258114e29026302d"
  },
];

const TrustSection = () => {
  return (
    <section className="py-32 px-6 relative overflow-hidden bg-[#02040a]">
       
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px] opacity-20 pointer-events-none"></div>

       <div className="max-w-7xl mx-auto relative z-10">
          
          {/* 1. HEADER & STATS */}
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
             <div>
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
                   Trusted by the <br/>
                   <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                      modern economy.
                   </span>
                </h2>
                <div className="flex items-center gap-4 text-zinc-400">
                   <div className="flex gap-1">
                      {[...Array(5)].map((_, i) => (
                         <Star key={i} size={18} className="fill-emerald-500 text-emerald-500" />
                      ))}
                   </div>
                   <span className="text-sm font-medium border-l border-zinc-800 pl-4">
                      4.9/5 Average Rating
                   </span>
                </div>
             </div>
             
             <div className="text-right hidden md:block">
                <p className="text-2xl font-bold text-white font-mono">$50B+</p>
                <p className="text-zinc-500 text-xs uppercase tracking-widest">Transaction Volume</p>
             </div>
          </div>

          {/* 2. INFINITE LOGO MARQUEE */}
          <div className="w-full overflow-hidden mb-24 mask-image-gradient border-y border-white/5 py-8 bg-white/[0.01]">
             <div className="flex w-[200%] animate-marquee">
                {[...companies, ...companies, ...companies].map((company, i) => (
                   <div key={i} className="flex-1 flex justify-center items-center min-w-[150px] opacity-40 hover:opacity-100 transition-opacity cursor-default">
                      <span className="text-xl font-bold font-mono text-white flex items-center gap-2">
                         <Building2 size={18} /> {company}
                      </span>
                   </div>
                ))}
             </div>
          </div>

          {/* 3. TESTIMONIAL CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
             {reviews.map((review, i) => (
                <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 30 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1, duration: 0.5 }}
                   className="relative bg-zinc-900/40 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-zinc-900/60 hover:border-emerald-500/30 transition-all duration-300 group"
                >
                   {/* Quote Icon BG */}
                   <div className="absolute top-6 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                      <Quote size={64} className="text-emerald-500 fill-emerald-500" />
                   </div>

                   {/* User Profile */}
                   <div className="flex items-center gap-4 mb-6">
                      <div className="relative">
                         <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
                            <img src={review.img} alt={review.name} className="w-full h-full object-cover" />
                         </div>
                         <div className="absolute -bottom-1 -right-1 bg-[#02040a] rounded-full p-0.5">
                            <CheckCircle2 size={16} className="text-emerald-500 fill-black" />
                         </div>
                      </div>
                      <div>
                         <h4 className="text-white font-bold text-sm">{review.name}</h4>
                         <p className="text-zinc-500 text-xs">{review.role}</p>
                      </div>
                   </div>

                   {/* Review Text */}
                   <p className="text-zinc-300 leading-relaxed relative z-10">
                      "{review.text}"
                   </p>

                   {/* Bottom Gradient Line */}
                   <div className="absolute bottom-0 left-8 right-8 h-[1px] bg-gradient-to-r from-transparent via-emerald-500/20 to-transparent group-hover:via-emerald-500/50 transition-all"></div>
                </motion.div>
             ))}
          </div>

       </div>

       <style jsx>{`
          .mask-image-gradient {
             mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent);
          }
          @keyframes marquee {
             0% { transform: translateX(0%); }
             100% { transform: translateX(-50%); }
          }
          .animate-marquee {
             animation: marquee 30s linear infinite;
          }
       `}</style>
    </section>
  );
};

export default TrustSection;