import React, { useState , useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Layers, Layout, ChevronDown, Plus, Minus, 
  Settings, User, Bell, CreditCard, Shield, 
  Zap, Globe, Monitor, Moon, Sun,
  GripVertical, Code, Terminal, Image, Eye, 
  MousePointer2, MoveHorizontal
} from "lucide-react";


// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4">{title}</h3>
    <div className="flex flex-col gap-12">
      {children}
    </div>
  </div>
);

// --- COMPONENT: IOS SEGMENTED CONTROL ---
const SegmentedControl = () => {
  const [active, setActive] = useState("Daily");
  const options = ["Daily", "Weekly", "Monthly", "Yearly"];

  return (
    <div className="p-1 rounded-lg bg-zinc-900 border border-zinc-800 inline-flex">
      {options.map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={`relative px-6 py-2 text-sm font-medium transition-colors ${
            active === tab ? "text-white" : "text-zinc-500 hover:text-zinc-300"
          }`}
        >
          {active === tab && (
            <motion.div
              layoutId="segment-pill"
              className="absolute inset-0 bg-zinc-700 rounded-md shadow-sm"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10">{tab}</span>
        </button>
      ))}
    </div>
  );
};

// --- COMPONENT: UNDERLINE TABS ---
const UnderlineTabs = () => {
  const [active, setActive] = useState("Account");
  const tabs = [
    { name: "Account", icon: User },
    { name: "Notifications", icon: Bell },
    { name: "Billing", icon: CreditCard },
    { name: "Security", icon: Shield },
  ];

  return (
    <div className="border-b border-white/10 w-full">
      <div className="flex gap-8">
        {tabs.map((tab) => (
          <button
            key={tab.name}
            onClick={() => setActive(tab.name)}
            className={`relative pb-4 flex items-center gap-2 text-sm transition-all ${
              active === tab.name ? "text-white" : "text-zinc-500 hover:text-zinc-300"
            }`}
          >
            <tab.icon size={16} />
            {tab.name}
            {active === tab.name && (
              <motion.div
                layoutId="underline-bar"
                className="absolute bottom-0 left-0 w-full h-[2px] bg-blue-500"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

// --- COMPONENT: VERTICAL PILL NAV ---
const VerticalNav = () => {
  const [active, setActive] = useState("General");
  const items = ["General", "Team", "Projects", "Integrations", "API"];

  return (
    <div className="flex flex-col gap-1 w-48">
      {items.map((item) => (
        <button
          key={item}
          onClick={() => setActive(item)}
          className={`relative px-4 py-2 text-left text-sm transition-colors rounded-lg ${
            active === item ? "text-black" : "text-zinc-400 hover:text-white"
          }`}
        >
          {active === item && (
            <motion.div
              layoutId="vertical-pill"
              className="absolute inset-0 bg-white rounded-lg"
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            />
          )}
          <span className="relative z-10 font-medium">{item}</span>
        </button>
      ))}
    </div>
  );
};

// --- COMPONENT: GLASS ACCORDION ---
const AccordionItem = ({ title, content, isOpen, onClick }) => {
  return (
    <div className="border-b border-white/10 last:border-0">
      <button 
        onClick={onClick}
        className="w-full py-4 flex justify-between items-center text-left hover:text-white transition-colors text-zinc-400"
      >
        <span className="text-lg font-medium">{title}</span>
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="pb-6 text-zinc-500 leading-relaxed text-sm">
              {content}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const AccordionDemo = () => {
  const [openIndex, setOpenIndex] = useState(0);
  const items = [
    { title: "Is this accessible?", content: "Yes. It adheres to the WAI-ARIA design pattern." },
    { title: "Can I use this in production?", content: "Absolutely. All components are built with Tailwind and Framer Motion for maximum performance." },
    { title: "What about dark mode?", content: "The entire library is built with dark mode as the default priority." },
  ];

  return (
    <div className="w-full bg-zinc-900/30 rounded-2xl border border-white/5 px-6">
      {items.map((item, i) => (
        <AccordionItem 
          key={i} 
          title={item.title} 
          content={item.content} 
          isOpen={openIndex === i} 
          onClick={() => setOpenIndex(openIndex === i ? null : i)} 
        />
      ))}
    </div>
  );
};

// --- COMPONENT: BRUTALIST TOGGLE ---
const BrutalistToggle = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div 
      onClick={() => setIsOn(!isOn)}
      className={`w-20 h-10 border-4 border-black relative cursor-pointer transition-colors ${isOn ? "bg-[#4ade80]" : "bg-white"}`}
    >
      <motion.div 
        className="w-full h-full absolute inset-0 flex items-center px-1"
        initial={false}
        animate={{ justifyContent: isOn ? "flex-end" : "flex-start" }}
      >
        <motion.div 
          layout
          className="w-6 h-6 bg-black border-2 border-white shadow-[2px_2px_0px_#000]"
        />
      </motion.div>
    </div>
  );
};

// --- COMPONENT: 3D FLIP TAB ---
const FlipTabs = () => {
  const [active, setActive] = useState("Code");
  return (
    <div className="flex gap-4 perspective-1000">
      {["Design", "Code", "Ship"].map((tab) => (
        <button
          key={tab}
          onClick={() => setActive(tab)}
          className={`relative px-6 py-3 font-bold uppercase tracking-widest text-sm transition-all transform hover:-translate-y-1 ${
            active === tab 
            ? "bg-white text-black shadow-[4px_4px_0px_#222]" 
            : "bg-black text-white border border-zinc-800 hover:border-white"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

// --- COMPONENT: FOCUS GRID (Dim Others) ---
const FocusGrid = () => {
  const [hovered, setHovered] = useState(null);
  const items = [1, 2, 3, 4, 5, 6];

  return (
    <div 
      className="grid grid-cols-3 gap-4"
      onMouseLeave={() => setHovered(null)}
    >
      {items.map((id) => (
        <div
          key={id}
          onMouseEnter={() => setHovered(id)}
          className={`h-24 rounded-xl border border-white/10 bg-zinc-900 flex items-center justify-center transition-all duration-300 cursor-pointer ${
            hovered !== null && hovered !== id ? "blur-sm scale-95 opacity-50" : "scale-100 opacity-100"
          }`}
        >
          <span className="text-zinc-500 font-mono">Box {id}</span>
        </div>
      ))}
    </div>
  );
};

// --- COMPONENT: BEFORE / AFTER SLIDER ---
const ComparisonSlider = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const isDragging = useRef(false);

  const handleMouseMove = (e) => {
    if (!isDragging.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  };

  return (
    <div 
      className="w-full h-64 rounded-xl relative overflow-hidden select-none cursor-ew-resize border border-white/10"
      onMouseMove={handleMouseMove}
      onMouseDown={() => (isDragging.current = true)}
      onMouseUp={() => (isDragging.current = false)}
      onMouseLeave={() => (isDragging.current = false)}
    >
      {/* Layer 1 (Underneath - Dark Mode) */}
      <div className="absolute inset-0 bg-[#111] flex items-center justify-center">
         <div className="text-center">
            <h3 className="text-4xl font-bold text-zinc-800">DARK</h3>
            <p className="text-zinc-800">The hidden layer</p>
         </div>
         {/* Grid Pattern */}
         <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
      </div>

      {/* Layer 2 (Top - Light Mode) - Clipped */}
      <div 
        className="absolute inset-0 bg-white flex items-center justify-center overflow-hidden"
        style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
      >
         <div className="text-center">
            <h3 className="text-4xl font-bold text-zinc-200">LIGHT</h3>
            <p className="text-zinc-300">The visible layer</p>
         </div>
         <div className="absolute inset-0 bg-[radial-gradient(#ccc_1px,transparent_1px)] [background-size:16px_16px] opacity-20"></div>
      </div>

      {/* Slider Handle */}
      <div 
        className="absolute top-0 bottom-0 w-1 bg-blue-500 z-10"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white shadow-lg">
           <MoveHorizontal size={14} />
        </div>
      </div>
    </div>
  );
};

// --- COMPONENT: RESIZABLE PANEL (Simulation) ---
const ResizablePanel = () => {
  return (
    <div className="flex h-48 w-full border border-zinc-800 rounded-lg overflow-hidden bg-[#0a0a0a]">
       {/* Sidebar */}
       <div className="w-1/3 border-r border-zinc-800 p-4 flex flex-col gap-3">
          <div className="h-2 w-12 bg-zinc-800 rounded-full mb-4"></div>
          {[1,2,3].map(i => (
             <div key={i} className="h-8 w-full bg-zinc-900/50 rounded flex items-center px-2 gap-2">
                <div className="w-4 h-4 bg-zinc-800 rounded"></div>
                <div className="w-16 h-2 bg-zinc-800 rounded"></div>
             </div>
          ))}
       </div>
       
       {/* Drag Handle (Visual Only) */}
       <div className="w-1 bg-black hover:bg-blue-500 cursor-col-resize flex items-center justify-center relative group transition-colors">
          <div className="absolute w-4 h-8 bg-zinc-800 rounded z-10 flex items-center justify-center group-hover:bg-blue-600 transition-colors">
             <GripVertical size={10} className="text-zinc-500 group-hover:text-white" />
          </div>
       </div>

       {/* Main Content */}
       <div className="flex-1 p-4 bg-[#050505] relative overflow-hidden">
          <div className="absolute top-0 right-0 p-32 bg-blue-500/5 blur-3xl rounded-full"></div>
          <div className="space-y-3">
             <div className="w-3/4 h-4 bg-zinc-800 rounded"></div>
             <div className="w-1/2 h-4 bg-zinc-800 rounded"></div>
             <div className="w-2/3 h-4 bg-zinc-800 rounded"></div>
          </div>
       </div>
    </div>
  );
};

// --- MAIN PAGE ---
const LayoutsDemo = () => {

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-green-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Interactive <span className="text-zinc-600">Layouts.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Tabs, Accordions, and Toggles powered by Framer Motion layout animations.
           </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* 1. TABS COLLECTION */}
          <div className="space-y-12">
             
             <Section title="01 — Sliding Segments (iOS Style)">
                <SegmentedControl />
                <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5 text-center text-zinc-500 text-sm">
                   Uses <code>layoutId</code> for the sliding background pill.
                </div>
             </Section>

             <Section title="02 — Underline Navigation">
                <UnderlineTabs />
                <div className="h-20"></div> {/* Spacer */}
             </Section>

             <Section title="03 — Sidebar Navigation (Vertical)">
                <div className="flex gap-12">
                   <VerticalNav />
                   <div className="flex-1 bg-zinc-900/30 rounded-xl border border-white/5 flex items-center justify-center text-zinc-600 text-xs font-mono">
                      Content Panel
                   </div>
                </div>
             </Section>

          </div>

          {/* 2. ACCORDIONS & TOGGLES */}
          <div className="space-y-12">
             
             <Section title="04 — Smooth Accordion (FAQ)">
                <AccordionDemo />
             </Section>

             <Section title="05 — Toggle Switches">
                <div className="flex flex-wrap gap-12 items-center">
                   
                   {/* Standard iOS Toggle */}
                   <div className="flex flex-col items-center gap-4">
                      <span className="text-xs text-zinc-500 uppercase">iOS Style</span>
                      <ToggleSwitch />
                   </div>

                   {/* Brutalist Toggle */}
                   <div className="flex flex-col items-center gap-4">
                      <span className="text-xs text-zinc-500 uppercase">Brutalist</span>
                      <BrutalistToggle />
                   </div>

                   {/* Icon Toggle */}
                   <div className="flex flex-col items-center gap-4">
                      <span className="text-xs text-zinc-500 uppercase">Theme Mode</span>
                      <IconToggle />
                   </div>

                </div>
             </Section>

             <Section title="06 — Experimental Layouts">
                <div className="flex flex-col gap-8">
                   <div className="text-xs text-zinc-500 uppercase">3D Flip Tabs</div>
                   <FlipTabs />
                </div>
             </Section>
              <Section title="07 — Focus Grid (Hover Dimming)">
                  <FocusGrid />
                  <p className="text-xs text-zinc-500 mt-4 text-center">
                     Hover an item to focus. Siblings get blurred and dimmed.
                  </p>
               </Section>
               

          </div>
          {/* 3. NEW LAYOUTS SECTION */}
             <div className="space-y-12">
               
              

               <Section title="08 — Comparison Slider">
                  <ComparisonSlider />
               </Section>

               <Section title="09 — Resizable Workspace">
                  <ResizablePanel />
                  <p className="text-xs text-zinc-500 mt-4 text-center">
                     Simulates an IDE split-pane layout.
                  </p>
               </Section>

               <Section title="10 — Masonry Stagger Entry">
                  <div className="columns-2 md:columns-3 gap-4 space-y-4">
                     {[150, 250, 100, 200, 180, 120].map((height, i) => (
                        <motion.div
                           key={i}
                           initial={{ opacity: 0, y: 20 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           transition={{ delay: i * 0.1, duration: 0.5 }}
                           viewport={{ once: true }}
                           style={{ height }}
                           className="w-full bg-zinc-900 border border-white/5 rounded-xl break-inside-avoid relative group overflow-hidden"
                        >
                           <div className="absolute inset-0 flex items-center justify-center text-zinc-700 text-xs font-mono group-hover:text-white transition-colors">
                              {height}px
                           </div>
                        </motion.div>
                     ))}
                  </div>
               </Section>
               </div>

        </div>
      </div>
    </div>
  );
};

// --- EXTRA SUB-COMPONENTS ---

const ToggleSwitch = () => {
  const [isOn, setIsOn] = useState(false);
  return (
    <div 
      className={`w-14 h-8 flex items-center rounded-full p-1 cursor-pointer transition-colors ${isOn ? "bg-blue-600" : "bg-zinc-700"}`} 
      onClick={() => setIsOn(!isOn)}
    >
      <motion.div 
        layout 
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        className="bg-white w-6 h-6 rounded-full shadow-md" 
        style={{ marginLeft: isOn ? "24px" : "0px" }}
      />
    </div>
  );
};

const IconToggle = () => {
  const [isDark, setIsDark] = useState(true);
  return (
    <button 
      onClick={() => setIsDark(!isDark)}
      className="relative w-20 h-10 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-between px-2 overflow-hidden"
    >
       <Moon size={16} className="text-zinc-500 relative z-10" />
       <Sun size={16} className="text-zinc-500 relative z-10" />
       
       <motion.div 
          className="absolute top-1 left-1 w-8 h-8 bg-zinc-700 rounded-full z-0"
          animate={{ x: isDark ? 0 : 40 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
       />
    </button>
  );
};




export default LayoutsDemo;