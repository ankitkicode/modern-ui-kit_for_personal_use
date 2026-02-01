import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Type, Search, Command, Eye, EyeOff, UploadCloud, 
  X, ChevronDown, Check, CreditCard, Calendar, 
  Lock, Mail, ArrowRight, Minus, Plus 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Type size={14} /> {title}
    </h3>
    <div className="w-full flex flex-col items-center justify-center relative gap-6">
      {children}
    </div>
  </div>
);

// --- 1. FLOATING LABEL INPUT ---
const FloatingInput = () => {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState("");

  return (
    <div className="relative w-full max-w-sm">
      <input 
        type="text" 
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="peer w-full bg-zinc-900/50 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all"
      />
      <label 
        className={`absolute left-4 transition-all pointer-events-none text-zinc-500 ${
          focused || value ? "top-2 text-[10px] text-blue-400 font-bold uppercase tracking-wider" : "top-4 text-sm"
        }`}
      >
        Email Address
      </label>
    </div>
  );
};

// --- 2. SPOTLIGHT SEARCH (CMDK) ---
const SpotlightSearch = () => {
  return (
    <div className="relative w-full max-w-sm group">
       <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search size={18} className="text-zinc-500 group-focus-within:text-white transition-colors" />
       </div>
       <input 
         type="text" 
         placeholder="Search..." 
         className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3 pl-10 pr-12 text-sm text-white placeholder:text-zinc-600 outline-none focus:border-white/30 transition-all shadow-inner"
       />
       <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none">
          <kbd className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 border border-white/10 rounded text-[10px] font-mono text-zinc-500 bg-zinc-900">
             <Command size={10} /> K
          </kbd>
       </div>
    </div>
  );
};

// --- 3. OTP VERIFICATION INPUT ---
const OTPInput = () => {
  return (
    <div className="flex gap-3">
       {[1, 2, 3, 4].map((_, i) => (
          <input 
             key={i}
             type="text" 
             maxLength={1}
             className="w-14 h-16 rounded-xl bg-zinc-900 border border-white/10 text-center text-2xl font-bold text-white outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all caret-emerald-500"
          />
       ))}
    </div>
  );
};

// --- 4. PASSWORD STRENGTH ---
const PasswordInput = () => {
  const [pass, setPass] = useState("");
  const [visible, setVisible] = useState(false);
  
  const strength = Math.min(pass.length * 10, 100);
  const color = strength < 30 ? "bg-red-500" : strength < 70 ? "bg-yellow-500" : "bg-emerald-500";

  return (
    <div className="w-full max-w-sm space-y-2">
       <div className="relative">
          <input 
             type={visible ? "text" : "password"}
             value={pass}
             onChange={(e) => setPass(e.target.value)}
             placeholder="Password"
             className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 px-4 text-white outline-none focus:border-purple-500 transition-colors"
          />
          <button onClick={() => setVisible(!visible)} className="absolute right-4 top-3.5 text-zinc-500 hover:text-white">
             {visible ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
       </div>
       {/* Strength Bar */}
       <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
          <motion.div 
             className={`h-full ${color}`} 
             animate={{ width: `${strength}%` }}
          />
       </div>
       <div className="flex justify-between text-[10px] text-zinc-500 uppercase font-bold tracking-wider">
          <span>Weak</span>
          <span>Strong</span>
       </div>
    </div>
  );
};

// --- 5. DRAG & DROP UPLOAD ---
const FileUpload = () => {
  return (
    <div className="w-full max-w-sm h-32 border-2 border-dashed border-white/10 rounded-2xl flex flex-col items-center justify-center cursor-pointer hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group">
       <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center mb-3 group-hover:scale-110 transition-transform border border-white/5">
          <UploadCloud size={20} className="text-zinc-400 group-hover:text-blue-400" />
       </div>
       <p className="text-sm text-zinc-300 font-medium">Click to upload</p>
       <p className="text-xs text-zinc-600">SVG, PNG, JPG (max 2mb)</p>
    </div>
  );
};

// --- 6. TAG INPUT ---
const TagInput = () => {
   const [tags, setTags] = useState(["Design", "React"]);
   const [input, setInput] = useState("");

   const handleKeyDown = (e) => {
      if(e.key === 'Enter' && input) {
         setTags([...tags, input]);
         setInput("");
      }
   };

   return (
      <div className="w-full max-w-sm bg-zinc-900 border border-white/10 rounded-xl p-2 flex flex-wrap gap-2 focus-within:border-white/30 transition-colors">
         {tags.map((tag, i) => (
            <span key={i} className="px-2 py-1 bg-white/10 rounded-lg text-xs font-medium text-white flex items-center gap-1">
               {tag}
               <X size={12} className="cursor-pointer hover:text-red-400" onClick={() => setTags(tags.filter((_, index) => index !== i))} />
            </span>
         ))}
         <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Add tag..." 
            className="bg-transparent outline-none text-sm text-white flex-1 min-w-[80px] px-1 py-1"
         />
      </div>
   );
};

// --- 7. CUSTOM SELECT (Dropdown) ---
const CustomSelect = () => {
   const [isOpen, setIsOpen] = useState(false);
   const [selected, setSelected] = useState("Select Plan");
   
   return (
      <div className="relative w-full max-w-sm">
         <button 
            onClick={() => setIsOpen(!isOpen)}
            className="w-full flex items-center justify-between bg-zinc-900 border border-white/10 px-4 py-3 rounded-xl text-sm text-white hover:border-white/30 transition-all"
         >
            {selected}
            <ChevronDown size={16} className={`transition-transform ${isOpen ? "rotate-180" : ""}`} />
         </button>
         
         <AnimatePresence>
            {isOpen && (
               <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-[#111] border border-white/10 rounded-xl overflow-hidden shadow-2xl z-20"
               >
                  {["Hobby", "Pro", "Enterprise"].map((opt) => (
                     <div 
                        key={opt}
                        onClick={() => { setSelected(opt); setIsOpen(false); }}
                        className="px-4 py-2.5 text-sm text-zinc-400 hover:text-white hover:bg-white/5 cursor-pointer flex justify-between items-center"
                     >
                        {opt}
                        {selected === opt && <Check size={14} className="text-emerald-500" />}
                     </div>
                  ))}
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
};

// --- 8. MULTI-STEP FORM ---
const MultiStepForm = () => {
   const [step, setStep] = useState(1);
   return (
      <div className="w-full max-w-sm">
         {/* Steps Indicator */}
         <div className="flex gap-2 mb-6">
            {[1, 2, 3].map(i => (
               <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${step >= i ? "bg-emerald-500" : "bg-zinc-800"}`} />
            ))}
         </div>

         <div className="h-32">
            <AnimatePresence mode="wait">
               {step === 1 && (
                  <motion.div key="1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                     <h4 className="text-white font-bold mb-4">Account Type</h4>
                     <div className="flex gap-4">
                        <div className="flex-1 p-3 border border-emerald-500 bg-emerald-500/10 rounded-xl text-center text-sm font-bold text-emerald-500 cursor-pointer">Personal</div>
                        <div className="flex-1 p-3 border border-white/10 bg-zinc-900 rounded-xl text-center text-sm text-zinc-500 cursor-pointer hover:bg-zinc-800">Team</div>
                     </div>
                  </motion.div>
               )}
               {step === 2 && (
                  <motion.div key="2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                     <h4 className="text-white font-bold mb-4">Workspace URL</h4>
                     <div className="flex bg-zinc-900 border border-white/10 rounded-xl overflow-hidden">
                        <span className="bg-white/5 px-3 py-3 text-zinc-500 text-sm border-r border-white/5">vault.x/</span>
                        <input type="text" placeholder="name" className="bg-transparent w-full outline-none px-3 text-white text-sm" />
                     </div>
                  </motion.div>
               )}
               {step === 3 && (
                  <motion.div key="3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                     <h4 className="text-white font-bold mb-4">Review</h4>
                     <p className="text-zinc-400 text-sm mb-4">Setup complete. Ready to deploy?</p>
                     <button className="w-full py-2 bg-emerald-500 text-black font-bold rounded-xl">Launch</button>
                  </motion.div>
               )}
            </AnimatePresence>
         </div>

         <div className="flex justify-between mt-4">
            <button onClick={() => setStep(Math.max(1, step-1))} className="text-xs text-zinc-500 hover:text-white" disabled={step===1}>Back</button>
            <button onClick={() => setStep(Math.min(3, step+1))} className="px-4 py-1.5 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200">
               {step === 3 ? "Finish" : "Next"}
            </button>
         </div>
      </div>
   );
};

// --- 9. CREDIT CARD INPUT ---
const PaymentInput = () => {
   return (
      <div className="w-full max-w-sm space-y-3">
         <div className="relative">
            <input type="text" placeholder="Card number" className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white outline-none focus:border-blue-500 transition-colors" />
            <CreditCard className="absolute left-4 top-3.5 text-zinc-500" size={18} />
         </div>
         <div className="flex gap-3">
            <div className="relative flex-1">
               <input type="text" placeholder="MM/YY" className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white outline-none focus:border-blue-500 transition-colors" />
               <Calendar className="absolute left-4 top-3.5 text-zinc-500" size={16} />
            </div>
            <div className="relative flex-1">
               <input type="text" placeholder="CVC" className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white outline-none focus:border-blue-500 transition-colors" />
               <Lock className="absolute left-4 top-3.5 text-zinc-500" size={16} />
            </div>
         </div>
      </div>
   );
};

// --- 10. IOS SWITCHES & CHECKBOXES ---
const Toggles = () => {
   const [isOn, setIsOn] = useState(true);
   return (
      <div className="flex items-center gap-8">
         {/* Switch */}
         <div 
            onClick={() => setIsOn(!isOn)}
            className={`w-12 h-7 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isOn ? "bg-emerald-500" : "bg-zinc-700"}`}
         >
            <motion.div 
               layout 
               className="bg-white w-5 h-5 rounded-full shadow-md"
               transition={{ type: "spring", stiffness: 500, damping: 30 }}
            />
         </div>

         {/* Checkbox */}
         <label className="flex items-center gap-3 cursor-pointer group">
            <div className="w-5 h-5 border-2 border-zinc-600 rounded bg-transparent flex items-center justify-center transition-colors group-hover:border-emerald-500 peer-checked:bg-emerald-500 peer-checked:border-emerald-500">
               <Check size={12} className="text-black opacity-0 group-hover:opacity-50" /> 
               {/* Simulating check state visually for demo */}
            </div>
            <span className="text-sm text-zinc-400 group-hover:text-white">Remember me</span>
         </label>
      </div>
   );
};

// --- 11. RANGE SLIDER ---
const RangeSlider = () => {
   const [val, setVal] = useState(40);
   return (
      <div className="w-full max-w-sm">
         <div className="flex justify-between mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
            <span>Budget</span>
            <span className="text-white">${val}k</span>
         </div>
         <input 
            type="range" min="0" max="100" value={val} onChange={(e) => setVal(e.target.value)}
            className="w-full h-1 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
         />
      </div>
   );
};

// --- 12. QUANTITY STEPPER ---
const QuantityStepper = () => {
   const [count, setCount] = useState(1);
   return (
      <div className="flex items-center bg-zinc-900 border border-white/10 rounded-xl p-1">
         <button onClick={() => setCount(Math.max(0, count-1))} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Minus size={14} />
         </button>
         <span className="w-10 text-center text-sm font-mono font-bold text-white">{count}</span>
         <button onClick={() => setCount(count+1)} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
            <Plus size={14} />
         </button>
      </div>
   );
};

// --- MAIN PAGE ---
const FormsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-orange-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Forms <span className="text-zinc-600">& Inputs.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             High-fidelity input components. Validation, masks, and interactive states included.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Floating Label">
             <FloatingInput />
          </Section>

          <Section title="02 — Spotlight Search">
             <SpotlightSearch />
          </Section>

          <Section title="03 — OTP Verification">
             <OTPInput />
          </Section>

          <Section title="04 — Password Strength">
             <PasswordInput />
          </Section>

          <Section title="05 — File Upload">
             <FileUpload />
          </Section>

          <Section title="06 — Tag Input">
             <TagInput />
          </Section>

          <Section title="07 — Custom Select">
             <CustomSelect />
          </Section>

          <Section title="08 — Multi-Step Form" className="row-span-2">
             <MultiStepForm />
          </Section>

          <Section title="09 — Payment Input">
             <PaymentInput />
          </Section>

          <Section title="10 — Toggles & Checks">
             <Toggles />
          </Section>

          <Section title="11 — Range Slider">
             <RangeSlider />
          </Section>

          <Section title="12 — Quantity Stepper">
             <QuantityStepper />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default FormsDemo;