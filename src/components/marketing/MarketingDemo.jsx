import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Megaphone, Check, X, Star, ChevronDown, Plus, Minus, 
  ArrowRight, Mail, Twitter, Linkedin, Github, Zap, Shield, 
  Globe, TrendingUp 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Megaphone size={14} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. PRICING CARDS (Toggle) ---
const PricingCards = () => {
  const [annual, setAnnual] = useState(true);

  return (
    <div className="w-full max-w-4xl">
       <div className="flex justify-center mb-8">
          <div className="bg-zinc-900 p-1 rounded-full flex relative">
             <motion.div 
               className="absolute top-1 bottom-1 bg-zinc-700 rounded-full shadow-sm"
               initial={false}
               animate={{ left: annual ? "50%" : "4px", right: annual ? "4px" : "50%" }}
               transition={{ type: "spring", stiffness: 500, damping: 30 }}
             />
             <button onClick={() => setAnnual(false)} className="relative z-10 px-6 py-2 text-sm font-medium text-white">Monthly</button>
             <button onClick={() => setAnnual(true)} className="relative z-10 px-6 py-2 text-sm font-medium text-white">Yearly</button>
          </div>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {["Starter", "Pro", "Enterprise"].map((plan, i) => (
             <div key={i} className={`p-6 rounded-2xl border ${i === 1 ? "bg-zinc-900 border-emerald-500/50 relative" : "bg-black border-white/10"}`}>
                {i === 1 && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-emerald-500 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">Popular</div>}
                
                <h4 className="text-lg font-bold text-white mb-2">{plan}</h4>
                <div className="flex items-end gap-1 mb-6">
                   <span className="text-4xl font-bold text-white">${i === 0 ? "0" : i === 1 ? (annual ? "29" : "39") : (annual ? "99" : "129")}</span>
                   <span className="text-zinc-500 text-sm mb-1">/mo</span>
                </div>
                
                <ul className="space-y-3 mb-8">
                   {[1, 2, 3, 4].map((feat) => (
                      <li key={feat} className="flex items-center gap-2 text-sm text-zinc-400">
                         <Check size={14} className={i === 1 ? "text-emerald-500" : "text-zinc-600"} /> 
                         Feature {feat} enabled
                      </li>
                   ))}
                </ul>

                <button className={`w-full py-3 rounded-xl font-bold text-sm transition-all ${
                   i === 1 
                   ? "bg-emerald-500 text-black hover:bg-emerald-400" 
                   : "bg-white/10 text-white hover:bg-white/20"
                }`}>
                   Choose {plan}
                </button>
             </div>
          ))}
       </div>
    </div>
  );
};

// --- 2. FAQ ACCORDION ---
const FaqAccordion = () => {
  const [open, setOpen] = useState(0);
  const items = [
    { q: "Can I cancel anytime?", a: "Yes, you can cancel your subscription at any time without any hidden fees." },
    { q: "Is there a free trial?", a: "Absolutely! We offer a 14-day free trial on all paid plans. No credit card required." },
    { q: "Do you offer support?", a: "We provide 24/7 live chat support and email assistance for all customers." },
  ];

  return (
    <div className="w-full max-w-md space-y-4">
       {items.map((item, i) => (
          <div key={i} className="border border-white/10 rounded-xl bg-zinc-900/50 overflow-hidden">
             <button 
               onClick={() => setOpen(open === i ? -1 : i)}
               className="w-full flex items-center justify-between p-4 text-left"
             >
                <span className="text-sm font-bold text-white">{item.q}</span>
                {open === i ? <Minus size={16} className="text-zinc-400" /> : <Plus size={16} className="text-zinc-400" />}
             </button>
             <AnimatePresence>
                {open === i && (
                   <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: "auto", opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                   >
                      <div className="p-4 pt-0 text-sm text-zinc-400 leading-relaxed border-t border-white/5 mt-2">
                         {item.a}
                      </div>
                   </motion.div>
                )}
             </AnimatePresence>
          </div>
       ))}
    </div>
  );
};

// --- 3. TESTIMONIAL CARD (Glass) ---
const TestimonialCard = () => {
  return (
    <div className="relative p-8 bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-3xl max-w-sm">
       {/* Quote Icon */}
       <div className="absolute -top-4 -left-4 w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-black">
          <Star size={20} fill="black" />
       </div>
       
       <p className="text-lg text-white font-medium mb-6 leading-relaxed">
          "This library saved us weeks of development time. The components are not just beautiful, they are rock solid."
       </p>
       
       <div className="flex items-center gap-4">
          <img src="https://i.pravatar.cc/100?img=12" alt="User" className="w-12 h-12 rounded-full border border-white/10" />
          <div>
             <h4 className="text-white font-bold text-sm">Sarah Jenkins</h4>
             <p className="text-zinc-500 text-xs">CTO at TechCorp</p>
          </div>
       </div>
    </div>
  );
};

// --- 4. TEAM MEMBER CARD ---
const TeamCard = () => {
  return (
    <div className="group relative w-64 h-80 rounded-2xl overflow-hidden bg-zinc-900 border border-white/10">
       <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60 z-10"></div>
       <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
       
       <div className="absolute bottom-0 left-0 right-0 p-6 z-20 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
          <h4 className="text-xl font-bold text-white">Alex Doe</h4>
          <p className="text-emerald-400 text-sm mb-4">Product Designer</p>
          
          <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
             <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur"><Twitter size={14} /></button>
             <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur"><Linkedin size={14} /></button>
             <button className="p-2 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur"><Github size={14} /></button>
          </div>
       </div>
    </div>
  );
};

// --- 5. LOGO CLOUD (Trust) ---
const LogoCloud = () => {
  const logos = ["Acme", "Soylent", "Globex", "Umbrella", "Initech", "Massive"];
  return (
    <div className="grid grid-cols-3 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
       {logos.map((logo, i) => (
          <div key={i} className="flex items-center justify-center gap-2 text-white font-bold text-xl">
             <div className="w-6 h-6 bg-zinc-700 rounded-full"></div> {logo}
          </div>
       ))}
    </div>
  );
};

// --- 6. STATS ROW ---
const StatsRow = () => {
  return (
    <div className="flex divide-x divide-white/10 border border-white/10 rounded-2xl bg-black overflow-hidden w-full max-w-2xl">
       {[
          { label: "Users", val: "2M+" },
          { label: "Revenue", val: "$50M" },
          { label: "Countries", val: "140" },
          { label: "Uptime", val: "99.9%" },
       ].map((stat, i) => (
          <div key={i} className="flex-1 p-6 text-center hover:bg-zinc-900 transition-colors cursor-default group">
             <h4 className="text-3xl font-bold text-white mb-1 group-hover:scale-110 transition-transform">{stat.val}</h4>
             <p className="text-xs text-zinc-500 uppercase tracking-widest">{stat.label}</p>
          </div>
       ))}
    </div>
  );
};

// --- 7. NEWSLETTER FORM (Minimal) ---
const Newsletter = () => {
  return (
    <div className="w-full max-w-md p-1 bg-zinc-900 border border-white/10 rounded-full flex focus-within:border-emerald-500/50 focus-within:ring-4 ring-emerald-500/10 transition-all">
       <div className="pl-4 flex items-center text-zinc-500">
          <Mail size={18} />
       </div>
       <input 
         type="email" 
         placeholder="Enter your email" 
         className="bg-transparent border-none outline-none text-white text-sm w-full px-4"
       />
       <button className="px-6 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-black text-sm font-bold rounded-full transition-colors">
          Subscribe
       </button>
    </div>
  );
};

// --- 8. FEATURE CHECKLIST (Comparison) ---
const ComparisonMatrix = () => {
  const features = ["Unlimited Projects", "Custom Domain", "24/7 Support", "Analytics", "SSO Integration"];
  return (
    <div className="w-full max-w-lg bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
       <div className="grid grid-cols-3 p-4 border-b border-white/10 bg-white/5 text-xs font-bold text-zinc-400 uppercase tracking-wider">
          <div className="text-left">Feature</div>
          <div className="text-center">Basic</div>
          <div className="text-center text-emerald-500">Pro</div>
       </div>
       {features.map((f, i) => (
          <div key={i} className="grid grid-cols-3 p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02]">
             <div className="text-sm text-zinc-300 font-medium">{f}</div>
             <div className="flex justify-center text-zinc-600">{i < 2 ? <Check size={16} className="text-white" /> : <X size={16} />}</div>
             <div className="flex justify-center"><div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-black"><Check size={12} strokeWidth={4} /></div></div>
          </div>
       ))}
    </div>
  );
};

// --- 9. ROADMAP TIMELINE ---
const Roadmap = () => {
  return (
    <div className="flex flex-col gap-8 relative pl-4 border-l border-zinc-800">
       {[
          { q: "Q1 2025", title: "Mobile App Beta", active: true },
          { q: "Q2 2025", title: "Advanced Analytics", active: false },
          { q: "Q3 2025", title: "Enterprise API", active: false },
       ].map((item, i) => (
          <div key={i} className="relative pl-6">
             <div className={`absolute -left-[21px] top-1 w-3 h-3 rounded-full border-2 border-[#0a0a0a] ${item.active ? "bg-emerald-500 animate-pulse" : "bg-zinc-700"}`}></div>
             <span className={`text-xs font-bold uppercase tracking-widest mb-1 block ${item.active ? "text-emerald-500" : "text-zinc-500"}`}>{item.q}</span>
             <h4 className={`text-lg font-bold ${item.active ? "text-white" : "text-zinc-400"}`}>{item.title}</h4>
          </div>
       ))}
    </div>
  );
};

// --- 10. BLOG CARD (Content) ---
const BlogCard = () => {
  return (
    <div className="w-80 bg-black border border-white/10 rounded-2xl overflow-hidden group cursor-pointer hover:border-white/30 transition-all">
       <div className="h-40 overflow-hidden relative">
          <div className="absolute top-4 left-4 bg-black/60 backdrop-blur px-2 py-1 rounded text-xs font-bold text-white uppercase z-10">Design</div>
          <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=400" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
       </div>
       <div className="p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-400 transition-colors">The Future of UI</h3>
          <p className="text-zinc-400 text-sm mb-4 line-clamp-2">How glassmorphism and neobrutalism are shaping the next decade of web design.</p>
          <div className="flex items-center gap-2 text-sm text-white font-medium group-hover:gap-3 transition-all">
             Read Article <ArrowRight size={14} />
          </div>
       </div>
    </div>
  );
};

// --- 11. FEATURE LIST (Icon Grid) ---
const FeatureList = () => {
   return (
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
         {[
            { icon: Zap, label: "Fast" },
            { icon: Shield, label: "Secure" },
            { icon: Globe, label: "Global" },
            { icon: TrendingUp, label: "Scalable" },
         ].map((f, i) => (
            <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-zinc-900/50 border border-white/5 hover:border-emerald-500/30 transition-colors">
               <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center text-emerald-500">
                  <f.icon size={16} />
               </div>
               <span className="text-white font-medium text-sm">{f.label}</span>
            </div>
         ))}
      </div>
   );
};

// --- MAIN PAGE ---
const MarketingDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-purple-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Marketing <span className="text-zinc-600">& Pricing.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             High-conversion components. Pricing tables, testimonials, and features.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Pricing Toggle" className="lg:col-span-3">
             <PricingCards />
          </Section>

          <Section title="02 — FAQ Accordion">
             <FaqAccordion />
          </Section>

          <Section title="03 — Testimonial Card">
             <TestimonialCard />
          </Section>

          <Section title="04 — Team Member">
             <TeamCard />
          </Section>

          <Section title="05 — Stats Row" className="lg:col-span-2">
             <StatsRow />
          </Section>

          <Section title="06 — Newsletter">
             <Newsletter />
          </Section>

          <Section title="07 — Feature Checklist">
             <ComparisonMatrix />
          </Section>

          <Section title="08 — Blog Card">
             <BlogCard />
          </Section>

          <Section title="09 — Roadmap">
             <Roadmap />
          </Section>

          <Section title="10 — Logo Cloud" className="lg:col-span-2">
             <LogoCloud />
          </Section>

          <Section title="11 — Feature Grid">
             <FeatureList />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default MarketingDemo;