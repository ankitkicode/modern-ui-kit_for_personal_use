import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Check, ChevronRight, X, Info, 
  MapPin, Bell, Settings, User, ArrowUp, 
  Target, Gift, PartyPopper, ArrowRight, Star,
  Shield, Lock, FileText, UploadCloud, Command,
  Zap, Layout
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Sparkles size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

// --- 1. PULSING HOTSPOTS ---
const HotspotInterface = () => {
  const [active, setActive] = useState(null);
  const spots = [
    { id: 1, x: "20%", y: "30%", title: "Analytics", desc: "View your realtime data here." },
    { id: 2, x: "80%", y: "20%", title: "Profile", desc: "Manage your account settings." },
    { id: 3, x: "50%", y: "70%", title: "Deploy", desc: "Push your project to production." },
  ];

  return (
    <div className="relative w-full max-w-md h-64 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden group">
       <div className="absolute inset-0 p-6 opacity-30 pointer-events-none">
          <div className="flex justify-between mb-8"><div className="w-8 h-8 bg-white/20 rounded-full"></div><div className="w-8 h-8 bg-white/20 rounded-full"></div></div>
          <div className="w-full h-32 bg-white/10 rounded-xl mb-4"></div>
          <div className="grid grid-cols-2 gap-4"><div className="h-20 bg-white/10 rounded-xl"></div><div className="h-20 bg-white/10 rounded-xl"></div></div>
       </div>
       {spots.map((spot) => (
          <div key={spot.id} className="absolute" style={{ top: spot.y, left: spot.x }}>
             <button onClick={() => setActive(active === spot.id ? null : spot.id)} className="relative w-6 h-6 flex items-center justify-center">
                <span className="absolute inset-0 bg-cyan-500 rounded-full animate-ping opacity-75"></span>
                <span className="relative z-10 w-3 h-3 bg-cyan-500 rounded-full shadow-[0_0_10px_cyan]"></span>
             </button>
             <AnimatePresence>
                {active === spot.id && (
                   <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="absolute top-8 left-1/2 -translate-x-1/2 w-48 bg-black/90 backdrop-blur border border-white/10 p-3 rounded-xl z-20 shadow-2xl">
                      <h4 className="text-white font-bold text-sm mb-1">{spot.title}</h4>
                      <p className="text-zinc-400 text-xs">{spot.desc}</p>
                      <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-black/90 border-t border-l border-white/10 rotate-45"></div>
                   </motion.div>
                )}
             </AnimatePresence>
          </div>
       ))}
    </div>
  );
};

// --- 2. TOUR CARD ---
const TourCard = () => {
  const [step, setStep] = useState(1);
  return (
    <div className="w-72 bg-[#0a0a0a] border border-white/10 rounded-2xl p-5 shadow-2xl relative">
       <div className="flex justify-between items-start mb-4">
          <div className="w-10 h-10 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center"><Info size={20} /></div>
          <button className="text-zinc-500 hover:text-white"><X size={16} /></button>
       </div>
       <h3 className="text-white font-bold text-lg mb-2">{step === 1 ? "Welcome aboard!" : step === 2 ? "Customization" : "Ready to launch"}</h3>
       <p className="text-zinc-400 text-sm mb-6 min-h-[40px]">{step === 1 ? "Let's show you around the new dashboard layout." : step === 2 ? "You can tweak your workspace to fit your needs." : "Hit the deploy button when you are done editing."}</p>
       <div className="flex items-center justify-between">
          <span className="text-xs text-zinc-600 font-mono">Step {step} of 3</span>
          <div className="flex gap-2">
             {step > 1 && <button onClick={() => setStep(step-1)} className="text-sm text-zinc-400 hover:text-white px-2">Back</button>}
             <button onClick={() => setStep(step < 3 ? step+1 : 1)} className="bg-white text-black text-sm font-bold px-4 py-1.5 rounded-lg hover:bg-zinc-200">{step === 3 ? "Finish" : "Next"}</button>
          </div>
       </div>
    </div>
  );
};

// --- 3. GAMIFIED CHECKLIST ---
const SetupChecklist = () => {
  const [items, setItems] = useState([{ id: 1, label: "Create Account", done: true }, { id: 2, label: "Verify Email", done: true }, { id: 3, label: "Add Profile Picture", done: false }, { id: 4, label: "First Project", done: false }]);
  const toggle = (id) => setItems(items.map(i => i.id === id ? { ...i, done: !i.done } : i));
  const progress = Math.round((items.filter(i => i.done).length / items.length) * 100);

  return (
    <div className="w-full max-w-sm bg-zinc-900 border border-white/10 rounded-2xl p-6">
       <div className="flex justify-between items-center mb-4"><h3 className="text-white font-bold">Getting Started</h3><span className="text-xs font-mono text-cyan-500 bg-cyan-500/10 px-2 py-0.5 rounded">{progress}%</span></div>
       <div className="w-full h-1.5 bg-zinc-800 rounded-full mb-6 overflow-hidden"><motion.div className="h-full bg-cyan-500" initial={{ width: 0 }} animate={{ width: `${progress}%` }} /></div>
       <div className="space-y-3">
          {items.map((item) => (
             <div key={item.id} onClick={() => toggle(item.id)} className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${item.done ? "bg-cyan-500/5 border-cyan-500/20" : "bg-zinc-800/50 border-white/5 hover:border-white/20"}`}>
                <div className={`w-5 h-5 rounded-full flex items-center justify-center border ${item.done ? "bg-cyan-500 border-cyan-500" : "border-zinc-500"}`}>{item.done && <Check size={12} className="text-black" />}</div>
                <span className={`text-sm ${item.done ? "text-zinc-500 line-through" : "text-white"}`}>{item.label}</span>
             </div>
          ))}
       </div>
    </div>
  );
};

// --- 4. COACH MARK ---
const CoachMark = () => {
   return (
      <div className="relative w-full h-48 bg-zinc-900 rounded-2xl border border-white/10 overflow-hidden flex items-center justify-center">
         <button className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg relative z-20">Action Button</button>
         <div className="absolute inset-0 bg-black/80 z-10">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-16 rounded-xl shadow-[0_0_0_9999px_rgba(0,0,0,0.8)] border-2 border-white/20 animate-pulse"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-12 text-center w-full">
               <ArrowUp size={24} className="mx-auto mb-2 text-white animate-bounce" />
               <p className="text-white font-bold text-sm">Click here to start</p>
            </div>
         </div>
      </div>
   );
};

// --- 5. WELCOME MODAL ---
const WelcomeModal = () => {
   const [open, setOpen] = useState(true);
   if(!open) return <button onClick={() => setOpen(true)} className="px-4 py-2 bg-zinc-800 text-white text-xs rounded-lg">Reset Modal</button>;
   return (
      <div className="w-80 text-center bg-[#0a0a0a] border border-white/10 rounded-2xl p-8 relative">
         <div className="w-20 h-20 bg-gradient-to-tr from-purple-500 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center text-3xl">👋</div>
         <h2 className="text-2xl font-bold text-white mb-2">Welcome, Alex!</h2>
         <p className="text-zinc-400 text-sm mb-6">We're thrilled to have you here. Let's get your workspace set up.</p>
         <button onClick={() => setOpen(false)} className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-zinc-200 transition-colors">Let's Go</button>
         <button onClick={() => setOpen(false)} className="mt-4 text-xs text-zinc-500 hover:text-white">Skip for now</button>
      </div>
   );
};

// --- 6. COMPLETION CELEBRATION ---
const CompletionCard = () => {
   return (
      <div className="w-full max-w-sm bg-gradient-to-b from-zinc-800 to-black border border-white/10 rounded-2xl p-6 text-center relative overflow-hidden">
         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 to-blue-500"></div>
         <div className="w-16 h-16 bg-cyan-500/10 rounded-full flex items-center justify-center mx-auto mb-4"><PartyPopper size={32} className="text-cyan-500" /></div>
         <h3 className="text-xl font-bold text-white mb-2">All Set!</h3>
         <p className="text-zinc-400 text-sm mb-6">You earned the "Early Adopter" badge.</p>
         <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-3 flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-full flex items-center justify-center"><Star size={18} className="text-yellow-500 fill-yellow-500" /></div>
            <div className="text-left"><p className="text-white text-sm font-bold">Early Adopter</p><p className="text-zinc-500 text-xs">Badge unlocked</p></div>
         </div>
         <button className="w-full py-2 bg-cyan-500 text-black font-bold rounded-lg text-sm">Go to Dashboard</button>
      </div>
   );
};

// --- 7. FLOATING ASSISTANT ---
const FloatingAssistant = () => {
   const [open, setOpen] = useState(true);
   return (
      <div className="relative h-64 w-full flex items-end justify-center">
         <AnimatePresence>
            {open && (
               <motion.div initial={{ opacity: 0, y: 10, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="absolute bottom-16 w-64 bg-white text-black p-4 rounded-2xl rounded-br-none shadow-2xl mb-2">
                  <div className="flex justify-between items-start mb-2"><h5 className="font-bold text-sm">Need help?</h5><button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-black"><X size={14} /></button></div>
                  <p className="text-sm text-zinc-600 mb-3">Check out our guide on how to invite team members.</p>
                  <button className="w-full py-2 bg-black text-white text-xs font-bold rounded-lg">Read Guide</button>
               </motion.div>
            )}
         </AnimatePresence>
         <button onClick={() => setOpen(!open)} className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-lg hover:bg-blue-500 transition-colors z-10"><span className="text-2xl">👋</span></button>
      </div>
   );
};

// --- 8. EMPTY STATE GUIDE ---
const EmptyState = () => {
   return (
      <div className="w-full h-48 border-2 border-dashed border-zinc-800 rounded-2xl flex flex-col items-center justify-center bg-zinc-900/20 hover:bg-zinc-900/50 transition-colors group cursor-pointer">
         <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform"><PlusIcon /></div>
         <h4 className="text-white font-bold text-sm">No projects found</h4>
         <p className="text-zinc-500 text-xs mb-4">Create your first project to get started</p>
         <div className="flex items-center gap-2 text-cyan-500 text-xs font-bold">Create Project <ArrowRight size={12} /></div>
      </div>
   );
};
const PlusIcon = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-zinc-400"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>);

// --- 9. HORIZONTAL STEPPER ---
const HorizontalStepper = () => {
   const [step, setStep] = useState(2);
   const steps = ["Account", "Profile", "Plan", "Billing"];
   
   return (
      <div className="w-full max-w-lg">
         <div className="flex justify-between relative mb-8">
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-zinc-800 -z-10"></div>
            <div className="absolute top-1/2 left-0 h-0.5 bg-cyan-500 -z-10 transition-all duration-300" style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}></div>
            
            {steps.map((s, i) => {
               const isActive = i + 1 <= step;
               const isCurrent = i + 1 === step;
               return (
                  <div key={i} className="flex flex-col items-center gap-2 cursor-pointer" onClick={() => setStep(i+1)}>
                     <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all ${isActive ? "bg-cyan-500 border-cyan-500 text-black" : "bg-black border-zinc-700 text-zinc-500"}`}>
                        {isActive ? <Check size={14} /> : i + 1}
                     </div>
                     <span className={`text-xs font-medium ${isCurrent ? "text-white" : "text-zinc-500"}`}>{s}</span>
                  </div>
               );
            })}
         </div>
      </div>
   );
};

// --- 10. ROLE SELECTION CARD ---
const RoleSelection = () => {
   const [selected, setSelected] = useState("dev");
   return (
      <div className="flex gap-4 w-full">
         {[
            { id: "dev", label: "Developer", icon: Lock, desc: "Building the backend." },
            { id: "des", label: "Designer", icon: Layout, desc: "Crafting the UI." }
         ].map((role) => (
            <div 
               key={role.id}
               onClick={() => setSelected(role.id)}
               className={`flex-1 p-4 rounded-xl border cursor-pointer transition-all ${
                  selected === role.id 
                  ? "bg-zinc-800 border-cyan-500 ring-1 ring-cyan-500" 
                  : "bg-zinc-900 border-white/10 hover:bg-zinc-800"
               }`}
            >
               <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${selected === role.id ? "bg-cyan-500 text-black" : "bg-zinc-800 text-zinc-400"}`}>
                  <role.icon size={20} />
               </div>
               <h4 className="text-white font-bold text-sm">{role.label}</h4>
               <p className="text-zinc-500 text-xs mt-1">{role.desc}</p>
            </div>
         ))}
      </div>
   );
};

// --- 11. LEVEL UP XP BAR ---
const LevelUp = () => {
   return (
      <div className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 flex items-center gap-4">
         <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-black font-black text-xl shadow-lg border-2 border-white/20">
            5
         </div>
         <div className="flex-1">
            <div className="flex justify-between text-xs font-bold mb-1">
               <span className="text-white">Level 5</span>
               <span className="text-zinc-500">2,400 / 3,000 XP</span>
            </div>
            <div className="w-full h-2 bg-black rounded-full overflow-hidden border border-white/5">
               <div className="h-full bg-yellow-500 w-[80%] shadow-[0_0_10px_#eab308]"></div>
            </div>
         </div>
      </div>
   );
};

// --- 12. PAYWALL GATE (Soft Lock) ---
const PaywallGate = () => {
   return (
      <div className="relative w-full h-40 bg-zinc-900 border border-white/10 rounded-xl overflow-hidden p-4">
         {/* Blurred Content */}
         <div className="filter blur-sm select-none opacity-50 space-y-2">
            <div className="h-4 bg-zinc-700 w-3/4 rounded"></div>
            <div className="h-4 bg-zinc-700 w-full rounded"></div>
            <div className="h-4 bg-zinc-700 w-5/6 rounded"></div>
            <div className="h-4 bg-zinc-700 w-1/2 rounded"></div>
         </div>
         
         {/* Lock Overlay */}
         <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/40 backdrop-blur-sm z-10">
            <div className="p-3 bg-zinc-800 rounded-full mb-3 text-white border border-white/10">
               <Lock size={20} />
            </div>
            <button className="bg-white text-black text-xs font-bold px-4 py-2 rounded-lg hover:bg-zinc-200">
               Upgrade to Unlock
            </button>
         </div>
      </div>
   );
};

// --- 13. DATA IMPORT PROGRESS ---
const DataImport = () => {
   return (
      <div className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4">
         <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-500/20 text-blue-400 rounded-lg flex items-center justify-center animate-pulse">
               <UploadCloud size={20} />
            </div>
            <div>
               <h4 className="text-white text-sm font-bold">Importing Contacts...</h4>
               <p className="text-zinc-500 text-xs">Processing file 3 of 5</p>
            </div>
         </div>
         <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
            <motion.div 
               className="h-full bg-blue-500"
               animate={{ width: ["0%", "60%", "100%"] }}
               transition={{ duration: 3, ease: "easeInOut", repeat: Infinity }}
            />
         </div>
      </div>
   );
};

// --- 14. KEYBOARD SHORTCUT HINT ---
const ShortcutHint = () => {
   return (
      <div className="flex items-center gap-3 text-zinc-400 text-sm bg-black border border-white/10 px-4 py-2 rounded-lg w-fit">
         <SearchIcon />
         <span>Quick Search</span>
         <div className="flex gap-1 ml-4">
            <kbd className="bg-zinc-800 border border-white/20 rounded px-1.5 py-0.5 text-xs font-mono text-white">⌘</kbd>
            <kbd className="bg-zinc-800 border border-white/20 rounded px-1.5 py-0.5 text-xs font-mono text-white">K</kbd>
         </div>
      </div>
   );
};
const SearchIcon = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>);

// --- 15. FEATURE BANNER ---
const FeatureBanner = () => {
   const [visible, setVisible] = useState(true);
   if (!visible) return <button onClick={() => setVisible(true)} className="text-xs text-zinc-500">Show Banner</button>;
   
   return (
      <div className="w-full bg-gradient-to-r from-indigo-900 to-purple-900 border border-white/10 rounded-xl p-3 flex items-center justify-between shadow-lg">
         <div className="flex items-center gap-3">
            <div className="bg-white text-black text-[10px] font-bold px-2 py-0.5 rounded uppercase">New</div>
            <p className="text-white text-xs font-medium">Dark mode is finally here!</p>
         </div>
         <div className="flex items-center gap-3">
            <button className="text-xs text-white underline">Try it</button>
            <button onClick={() => setVisible(false)} className="text-white/50 hover:text-white"><X size={14} /></button>
         </div>
      </div>
   );
};

// --- 16. TOOLTIP HINT ---
const TooltipHint = () => {
   return (
      <div className="group relative flex items-center gap-2 cursor-help w-fit">
         <span className="text-zinc-400 text-sm">Complexity Score</span>
         <Info size={14} className="text-zinc-600" />
         
         <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-black border border-white/10 p-2 rounded-lg text-xs text-zinc-300 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-center shadow-xl">
            Calculated based on code lines and cyclomatic complexity.
            <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-black"></div>
         </div>
      </div>
   );
};

// --- 17. PULSE RING (Attention) ---
const PulseRing = () => {
   return (
      <div className="relative w-12 h-12 flex items-center justify-center">
         <div className="absolute inset-0 bg-red-500 rounded-full opacity-20 animate-ping"></div>
         <div className="absolute inset-2 bg-red-500 rounded-full opacity-40 animate-pulse"></div>
         <div className="relative z-10 bg-red-600 w-6 h-6 rounded-full flex items-center justify-center text-white">
            <Bell size={12} fill="currentColor" />
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const OnboardingDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-cyan-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Onboarding <span className="text-zinc-600">& Tours.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Guides, tooltips, and checklists to activate new users.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Pulsing Hotspots" className="lg:col-span-2"><HotspotInterface /></Section>
           <Section title="02 — Feature Tour Card"><TourCard /></Section>
           <Section title="03 — Gamified Checklist"><SetupChecklist /></Section>
           <Section title="04 — Welcome Modal"><WelcomeModal /></Section>
           <Section title="05 — Coach Mark (Spotlight)"><CoachMark /></Section>
           <Section title="06 — Completion Award"><CompletionCard /></Section>
           <Section title="07 — Floating Assistant"><FloatingAssistant /></Section>
           <Section title="08 — Empty State Guide"><EmptyState /></Section>
           
           {/* NEW ADDITIONS */}
           <Section title="09 — Horizontal Stepper" className="lg:col-span-2"><HorizontalStepper /></Section>
           <Section title="10 — Role Selection"><RoleSelection /></Section>
           <Section title="11 — Level Up XP"><LevelUp /></Section>
           <Section title="12 — Paywall Gate"><PaywallGate /></Section>
           <Section title="13 — Data Import"><DataImport /></Section>
           <Section title="14 — Shortcut Hint"><ShortcutHint /></Section>
           <Section title="15 — Feature Banner" className="lg:col-span-2"><FeatureBanner /></Section>
           <Section title="16 — Tooltip Hint"><TooltipHint /></Section>
           <Section title="17 — Attention Pulse"><PulseRing /></Section>
        </div>
      </div>
    </div>
  );
};

export default OnboardingDemo;