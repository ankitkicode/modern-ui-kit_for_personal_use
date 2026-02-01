import React, { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { 
  Sliders, Volume2, Sun, Moon, Zap, Wifi, 
  Bluetooth, Power, RotateCcw, Thermometer,
  Check
} from "lucide-react";


// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Sliders size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

// --- 1. IOS STYLE TOGGLE (Spring) ---
const IosToggle = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div 
      onClick={() => setIsOn(!isOn)} 
      className={`w-14 h-8 rounded-full p-1 cursor-pointer transition-colors duration-300 ${isOn ? "bg-emerald-500" : "bg-zinc-700"}`}
    >
      <motion.div 
        className="w-6 h-6 bg-white rounded-full shadow-md"
        layout
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        animate={{ x: isOn ? 24 : 0 }}
      />
    </div>
  );
};

// --- 2. THEME SWITCHER (Day/Night) ---
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);
  return (
    <div 
      onClick={() => setIsDark(!isDark)} 
      className={`relative w-20 h-10 rounded-full border border-white/10 flex items-center px-1 cursor-pointer overflow-hidden ${isDark ? "bg-black" : "bg-sky-200"}`}
    >
       <motion.div 
          className={`w-8 h-8 rounded-full flex items-center justify-center relative z-10 ${isDark ? "bg-zinc-800" : "bg-white shadow-sm"}`}
          layout
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
          animate={{ x: isDark ? 40 : 0 }}
       >
          {isDark ? <Moon size={14} className="text-white" /> : <Sun size={14} className="text-amber-500" />}
       </motion.div>
       {/* Background Stars/Clouds simulation */}
       {!isDark && <CloudIcon className="absolute right-2 text-white/50" />}
       {isDark && <StarIcon className="absolute left-3 text-white/20" />}
    </div>
  );
};
const CloudIcon = ({ className }) => <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className={className}><path d="M17.5,19c-3.037,0-5.5-2.463-5.5-5.5c0-3.037,2.463-5.5,5.5-5.5c3.037,0,5.5,2.463,5.5,5.5C23,16.537,20.537,19,17.5,19z M6,19c-3.314,0-6-2.686-6-6s2.686-6,6-6c3.314,0,6,2.686,6,6S9.314,19,6,19z"/></svg>;
const StarIcon = ({ className }) => <div className={`w-1 h-1 bg-white rounded-full ${className}`}></div>;

// --- 3. DUAL RANGE SLIDER (Price) ---
const DualRangeSlider = () => {
   const [min, setMin] = useState(20);
   const [max, setMax] = useState(80);
   
   return (
      <div className="w-64">
         <div className="flex justify-between text-xs font-bold text-white mb-4">
            <span>${min}</span>
            <span>${max}</span>
         </div>
         <div className="relative h-2 bg-zinc-800 rounded-full">
            {/* Active Track */}
            <div 
               className="absolute top-0 h-full bg-emerald-500 rounded-full"
               style={{ left: `${min}%`, right: `${100 - max}%` }}
            ></div>
            
            {/* Handles (Simulated visual only for demo, normally requires complex drag logic) */}
            <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg border-2 border-zinc-900 cursor-grab active:cursor-grabbing" style={{ left: `${min}%`, transform: 'translate(-50%, -50%)' }}></div>
            <div className="absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white rounded-full shadow-lg border-2 border-zinc-900 cursor-grab active:cursor-grabbing" style={{ left: `${max}%`, transform: 'translate(-50%, -50%)' }}></div>
         </div>
      </div>
   );
};

// --- 4. VERTICAL EQUALIZER ---
const VerticalSlider = ({ height = 100 }) => {
   const [val, setVal] = useState(50);
   const constraintsRef = useRef(null);

   return (
      <div ref={constraintsRef} className="h-32 w-10 bg-zinc-900 rounded-full relative flex justify-center border border-white/10 overflow-hidden">
         <div 
            className="absolute bottom-0 w-full bg-indigo-500 rounded-b-full transition-all duration-75" 
            style={{ height: `${val}%` }}
         ></div>
         {/* Invisible Input for Interaction */}
         <input 
            type="range" min="0" max="100" value={val} 
            onChange={(e) => setVal(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ns-resize appearance-slider-vertical" 
            style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
         />
         <div className="absolute bottom-2 text-[10px] font-bold text-white pointer-events-none mix-blend-difference">{val}</div>
      </div>
   );
};

// --- 5. CIRCULAR THERMOSTAT KNOB ---
const CircularKnob = () => {
   const [temp, setTemp] = useState(72);
   const r = 50;
   const c = 2 * Math.PI * r;
   const offset = c - ((temp - 50) / 50) * c; // Scale 50-100

   return (
      <div className="relative w-32 h-32 flex items-center justify-center">
         {/* Track */}
         <svg className="w-full h-full -rotate-90">
            <circle cx="64" cy="64" r={r} stroke="#27272a" strokeWidth="8" fill="transparent" />
            <circle 
               cx="64" cy="64" r={r} 
               stroke="#f59e0b" strokeWidth="8" fill="transparent"
               strokeDasharray={c} strokeDashoffset={offset} strokeLinecap="round"
               className="transition-all duration-300"
            />
         </svg>
         <div className="absolute inset-0 flex flex-col items-center justify-center">
            <Thermometer size={16} className="text-zinc-500 mb-1" />
            <span className="text-2xl font-bold text-white">{temp}°</span>
         </div>
         <input 
            type="range" min="50" max="100" value={temp} 
            onChange={(e) => setTemp(e.target.value)}
            className="absolute inset-0 opacity-0 cursor-pointer"
         />
      </div>
   );
};

// --- 6. LIQUID DRAG SWITCH ---
const LiquidSwitch = () => {
   const [isOn, setIsOn] = useState(false);
   
   return (
      <div 
         onClick={() => setIsOn(!isOn)}
         className={`w-20 h-10 rounded-full flex items-center px-1 cursor-pointer transition-colors duration-500 ${isOn ? "bg-purple-600" : "bg-zinc-800"}`}
      >
         <motion.div 
            layout
            className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg"
            transition={{ type: "spring", stiffness: 600, damping: 30 }}
            style={{ 
               borderRadius: isOn ? "50%" : "30%", // Morph effect
               rotate: isOn ? 180 : 0
            }}
         >
            {isOn ? <Check size={14} className="text-purple-600" /> : <div className="w-2 h-2 bg-zinc-300 rounded-full" />}
         </motion.div>
      </div>
   );
};

// --- 7. CONTROL CENTER SLIDER (Thick) ---
const ControlSlider = ({ icon: Icon, activeColor }) => {
   const [val, setVal] = useState(60);
   
   return (
      <div className="relative w-16 h-40 bg-zinc-900 rounded-3xl overflow-hidden cursor-pointer border border-white/10 group">
         <div 
            className={`absolute bottom-0 w-full transition-all duration-100 ease-out group-active:scale-x-110 ${activeColor}`}
            style={{ height: `${val}%` }}
         ></div>
         <input 
            type="range" min="0" max="100" value={val} 
            onChange={(e) => setVal(e.target.value)}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ns-resize z-20"
            style={{ writingMode: 'vertical-lr', direction: 'rtl' }}
         />
         <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none mix-blend-difference text-white">
            <Icon size={24} />
         </div>
      </div>
   );
};

// --- 8. STEPPED SLIDER (Snap) ---
const SteppedSlider = () => {
   const [step, setStep] = useState(2);
   const steps = ["Poor", "Fair", "Good", "Great", "Super"];
   
   return (
      <div className="w-full max-w-xs">
         <div className="relative h-2 bg-zinc-800 rounded-full mb-8">
            <div 
               className="absolute top-0 left-0 h-full bg-blue-500 rounded-full transition-all duration-300"
               style={{ width: `${(step / (steps.length - 1)) * 100}%` }}
            ></div>
            {steps.map((s, i) => (
               <div 
                  key={i}
                  className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full border-2 transition-colors ${i <= step ? "bg-blue-500 border-blue-500" : "bg-zinc-900 border-zinc-600"}`}
                  style={{ left: `${(i / (steps.length - 1)) * 100}%` }}
               ></div>
            ))}
            {/* Tooltip */}
            <div 
               className="absolute -top-10 -translate-x-1/2 px-3 py-1 bg-blue-500 text-white text-xs font-bold rounded-lg transition-all duration-300 shadow-lg"
               style={{ left: `${(step / (steps.length - 1)) * 100}%` }}
            >
               {steps[step]}
               <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-blue-500 rotate-45"></div>
            </div>
         </div>
         <input 
            type="range" min="0" max="4" step="1" value={step} 
            onChange={(e) => setStep(Number(e.target.value))}
            className="w-full opacity-0 cursor-pointer absolute inset-0 -top-4 h-12"
         />
      </div>
   );
};

// --- 9. 3D POWER BUTTON ---
const PowerButton = () => {
   const [on, setOn] = useState(false);
   return (
      <button 
         onClick={() => setOn(!on)}
         className={`w-20 h-20 rounded-[2rem] flex items-center justify-center transition-all duration-300 shadow-2xl relative active:scale-95 ${
            on 
            ? "bg-gradient-to-br from-zinc-800 to-zinc-900 shadow-[inset_0_2px_4px_rgba(0,0,0,0.5),0_0_20px_rgba(16,185,129,0.2)] border border-emerald-500/30" 
            : "bg-gradient-to-br from-zinc-800 to-black shadow-[5px_5px_10px_rgba(0,0,0,0.5),-2px_-2px_5px_rgba(255,255,255,0.05)] border border-white/5"
         }`}
      >
         <Power size={32} className={`transition-colors duration-300 ${on ? "text-emerald-500 drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]" : "text-zinc-600"}`} />
         {on && <div className="absolute inset-0 bg-emerald-500/5 rounded-[2rem] animate-pulse"></div>}
      </button>
   );
};

// --- 10. DRAGGABLE KNOB (Horizontal) ---
const DragKnob = () => {
   const constraintsRef = useRef(null);
   const x = useMotionValue(0);
   const width = useTransform(x, [-75, 75], [10, 10]); 
   
   return (
      <div className="w-48 h-12 bg-zinc-900 rounded-full border border-white/10 flex items-center justify-center relative overflow-hidden">
         <motion.div ref={constraintsRef} className="absolute inset-0" />
         <motion.div 
            drag="x"
            dragConstraints={{ left: -75, right: 75 }}
            dragElastic={0.1}
            style={{ x }}
            className="w-10 h-10 bg-white rounded-full shadow-lg z-10 cursor-grab active:cursor-grabbing flex items-center justify-center text-black"
         >
            <Zap size={16} fill="black" />
         </motion.div>
         <div className="flex justify-between w-full px-4 text-[10px] font-bold text-zinc-600 uppercase">
            <span>Low</span>
            <span>High</span>
         </div>
      </div>
   );
};

// --- 11. CHECKBOX CARDS ---
const CheckboxCards = () => {
   const [selected, setSelected] = useState([1]);
   const toggle = (id) => setSelected(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);

   return (
      <div className="flex gap-2">
         {[1, 2, 3].map(i => (
            <div 
               key={i}
               onClick={() => toggle(i)}
               className={`w-12 h-12 rounded-xl border flex items-center justify-center cursor-pointer transition-all duration-200 ${
                  selected.includes(i) 
                  ? "bg-blue-600 border-blue-600 text-white scale-105" 
                  : "bg-zinc-900 border-white/10 text-zinc-500 hover:border-white/30"
               }`}
            >
               <Wifi size={20} />
            </div>
         ))}
      </div>
   );
};

// --- 12. SKEUOMORPHIC SWITCH ---
const SkeuoSwitch = () => {
   const [on, setOn] = useState(false);
   return (
      <div 
         onClick={() => setOn(!on)}
         className="w-24 h-12 rounded-full bg-zinc-800 shadow-[inset_0_4px_8px_rgba(0,0,0,0.6)] p-1 cursor-pointer border border-white/5 relative"
      >
         <motion.div 
            className={`w-10 h-10 rounded-full bg-gradient-to-b from-zinc-700 to-black border border-white/10 shadow-[0_2px_5px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all`}
            animate={{ x: on ? 48 : 0 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
         >
            <div className={`w-2 h-2 rounded-full ${on ? "bg-green-500 shadow-[0_0_5px_#22c55e]" : "bg-red-900"}`}></div>
         </motion.div>
      </div>
   );
};

// --- MAIN PAGE ---
const SlidersDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-orange-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Sliders <span className="text-zinc-600">& Toggles.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Interactive controls with physics-based animations. Knobs, switches, and equalizers.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
           <Section title="01 — iOS Toggle"><IosToggle /></Section>
           <Section title="02 — Theme Switcher"><ThemeToggle /></Section>
           <Section title="03 — Dual Range" className="lg:col-span-2"><DualRangeSlider /></Section>
           <Section title="04 — Vertical EQ"><div className="flex gap-4"><VerticalSlider /><VerticalSlider /><VerticalSlider /></div></Section>
           <Section title="05 — Circular Knob"><CircularKnob /></Section>
           <Section title="06 — Liquid Switch"><LiquidSwitch /></Section>
           <Section title="07 — Control Slider"><div className="flex gap-4"><ControlSlider icon={Sun} activeColor="bg-white" /><ControlSlider icon={Volume2} activeColor="bg-white" /></div></Section>
           <Section title="08 — Stepped Slider" className="lg:col-span-2"><SteppedSlider /></Section>
           <Section title="09 — 3D Power Button"><PowerButton /></Section>
           <Section title="10 — Drag Knob"><DragKnob /></Section>
           <Section title="11 — Checkbox Cards"><CheckboxCards /></Section>
           <Section title="12 — Skeuomorphic"><SkeuoSwitch /></Section>
        </div>
      </div>
    </div>
  );
};

export default SlidersDemo;