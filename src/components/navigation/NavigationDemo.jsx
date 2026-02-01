import React, { useState, useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { 
  Home, User, Settings, Mail, Bell, Search, 
  Compass, LayoutGrid, Folder, ChevronRight, Check, 
  MapPin, Calendar, Clock, ArrowRight, Menu, X, 
  FileText, Image, Music, Video, Star, MoreHorizontal,
  ChevronLeft, Filter, Plus, Heart, Share2
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Compass size={14} /> {title}
    </h3>
    <div className="w-full h-full min-h-[200px] flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. MAC-STYLE DOCK ---
const DockIcon = ({ mouseX, icon: Icon }) => {
  const ref = useRef(null);
  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-150, 0, 150], [40, 80, 40]);
  const width = useSpring(widthSync, { mass: 0.1, stiffness: 150, damping: 12 });

  return (
    <motion.div
      ref={ref}
      style={{ width }}
      className="aspect-square bg-zinc-800 rounded-2xl border border-white/10 flex items-center justify-center text-white hover:bg-zinc-700 cursor-pointer shadow-lg"
    >
      <Icon size={20} />
    </motion.div>
  );
};

const MacDock = () => {
  const mouseX = useMotionValue(Infinity);
  return (
    <div 
      onMouseMove={(e) => mouseX.set(e.pageX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      className="flex items-end gap-4 h-24 px-4 pb-3 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md"
    >
      {[Home, Search, Bell, Mail, User, Settings].map((Icon, i) => (
        <DockIcon key={i} mouseX={mouseX} icon={Icon} />
      ))}
    </div>
  );
};

// --- 2. ANIMATED TABS ---
const AnimatedTabs = () => {
  const [active, setActive] = useState("Product");
  const tabs = ["Product", "Pricing", "Company", "Blog"];

  return (
    <div className="flex gap-1 p-1 bg-zinc-900 border border-white/10 rounded-full">
       {tabs.map((tab) => (
          <button
             key={tab}
             onClick={() => setActive(tab)}
             className={`relative px-6 py-2 rounded-full text-sm font-medium transition-colors ${
                active === tab ? "text-black" : "text-zinc-400 hover:text-white"
             }`}
          >
             {active === tab && (
                <motion.div 
                   layoutId="activeTab"
                   className="absolute inset-0 bg-white rounded-full"
                   transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
             )}
             <span className="relative z-10">{tab}</span>
          </button>
       ))}
    </div>
  );
};

// --- 3. GLOWING BREADCRUMBS ---
const Breadcrumbs = () => {
  const items = ["Home", "Components", "Navigation", "Details"];
  return (
    <div className="flex items-center gap-2 font-mono text-sm">
       {items.map((item, i) => (
          <React.Fragment key={i}>
             {i > 0 && <ChevronRight size={14} className="text-zinc-600" />}
             <span 
                className={`cursor-pointer transition-colors ${
                   i === items.length - 1 
                   ? "text-emerald-400 drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" 
                   : "text-zinc-500 hover:text-white"
                }`}
             >
                {item}
             </span>
          </React.Fragment>
       ))}
    </div>
  );
};

// --- 4. VERTICAL STEPPER ---
const Stepper = () => {
  const [currentStep, setCurrentStep] = useState(2);
  const steps = [
    { label: "Account Details", icon: User },
    { label: "Shipping Info", icon: MapPin },
    { label: "Payment", icon: LayoutGrid },
    { label: "Review", icon: Check },
  ];

  return (
    <div className="flex flex-col gap-6 relative">
       <div className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-zinc-800"></div>
       <motion.div 
          className="absolute left-[19px] top-4 w-[2px] bg-emerald-500"
          initial={{ height: 0 }}
          animate={{ height: `${(currentStep / (steps.length - 1)) * 100}%` }}
          transition={{ duration: 0.5 }}
       />

       {steps.map((step, i) => (
          <div key={i} onClick={() => setCurrentStep(i)} className="relative z-10 flex items-center gap-4 cursor-pointer group">
             <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${i <= currentStep ? "bg-emerald-500 border-emerald-500 text-black shadow-[0_0_20px_rgba(16,185,129,0.3)]" : "bg-zinc-900 border-zinc-700 text-zinc-500 group-hover:border-zinc-500"}`}>
                <step.icon size={16} />
             </div>
             <div>
                <p className={`text-sm font-bold transition-colors ${i <= currentStep ? "text-white" : "text-zinc-500"}`}>{step.label}</p>
                <p className="text-xs text-zinc-600">Step 0{i+1}</p>
             </div>
          </div>
       ))}
    </div>
  );
};

// --- 5. MEGA MENU DROPDOWN ---
const MegaMenu = () => {
   const [isOpen, setIsOpen] = useState(false);
   return (
      <div className="relative" onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
         <button className="flex items-center gap-2 px-4 py-2 text-white hover:text-emerald-400 font-medium">
            Products <ChevronRight size={14} className={`transition-transform ${isOpen ? "rotate-90" : ""}`} />
         </button>
         <AnimatePresence>
            {isOpen && (
               <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[500px] bg-[#0a0a0a] border border-white/10 rounded-2xl p-6 shadow-2xl grid grid-cols-2 gap-6 z-50"
               >
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500"></div>
                  <div>
                     <h4 className="text-xs font-mono uppercase text-zinc-500 mb-4">Platform</h4>
                     {["Analytics", "Database", "Functions", "Storage"].map(item => (
                        <div key={item} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-zinc-300 hover:text-white transition-colors">
                           <Folder size={16} /> {item}
                        </div>
                     ))}
                  </div>
                  <div>
                     <h4 className="text-xs font-mono uppercase text-zinc-500 mb-4">Solutions</h4>
                     {["Enterprise", "Startups", "Education", "Web3"].map(item => (
                        <div key={item} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer text-zinc-300 hover:text-white transition-colors">
                           <ArrowRight size={16} /> {item}
                        </div>
                     ))}
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
};

// --- 6. FLOATING NAVBAR ---
const FloatingNav = () => {
  return (
    <div className="flex items-center gap-1 p-2 pl-6 bg-zinc-900/80 backdrop-blur-md border border-white/10 rounded-full shadow-2xl">
       <span className="font-bold text-white mr-4">Logo</span>
       <div className="flex items-center gap-1">
          {["Home", "Work", "About"].map(link => (
             <button key={link} className="px-4 py-2 rounded-full text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all">{link}</button>
          ))}
       </div>
       <button className="ml-2 px-5 py-2 bg-white text-black rounded-full text-sm font-bold hover:bg-emerald-400 transition-colors">Book</button>
    </div>
  );
};

// --- 7. COLLAPSIBLE SIDEBAR ---
const SidebarNav = () => {
   const [collapsed, setCollapsed] = useState(false);
   const links = [
      { icon: Home, label: "Home" },
      { icon: Search, label: "Search" },
      { icon: Bell, label: "Notifications" },
      { icon: Mail, label: "Messages" },
      { icon: User, label: "Profile" }
   ];

   return (
      <motion.div 
         animate={{ width: collapsed ? 80 : 240 }}
         className="h-80 bg-[#0a0a0a] border border-white/10 rounded-2xl flex flex-col p-4 relative overflow-hidden"
      >
         <button onClick={() => setCollapsed(!collapsed)} className="absolute top-4 right-4 p-1 text-zinc-500 hover:text-white">
            <Menu size={20} />
         </button>
         
         <div className="mt-12 space-y-2">
            {links.map((link, i) => (
               <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 text-zinc-400 hover:text-white cursor-pointer transition-colors whitespace-nowrap overflow-hidden">
                  <link.icon size={20} className="min-w-[20px]" />
                  <motion.span animate={{ opacity: collapsed ? 0 : 1 }} transition={{ duration: 0.2 }}>
                     {link.label}
                  </motion.span>
               </div>
            ))}
         </div>
      </motion.div>
   );
};

// --- 8. RADIAL MENU (Exploding FAB) ---
const RadialMenu = () => {
   const [open, setOpen] = useState(false);
   const items = [
      { icon: FileText, color: "bg-blue-500", x: -60, y: 0 },
      { icon: Image, color: "bg-purple-500", x: -40, y: -40 },
      { icon: Music, color: "bg-pink-500", x: 0, y: -60 },
      { icon: Video, color: "bg-red-500", x: 40, y: -40 },
      { icon: Star, color: "bg-yellow-500", x: 60, y: 0 },
   ];

   return (
      <div className="relative h-40 w-full flex items-center justify-center">
         <div className="relative">
            {items.map((item, i) => (
               <motion.button
                  key={i}
                  initial={{ x: 0, y: 0, opacity: 0, scale: 0 }}
                  animate={open ? { x: item.x, y: item.y, opacity: 1, scale: 1 } : { x: 0, y: 0, opacity: 0, scale: 0 }}
                  transition={{ type: "spring", damping: 15 }}
                  className={`absolute top-0 left-0 w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ${item.color}`}
               >
                  <item.icon size={16} />
               </motion.button>
            ))}
            <button 
               onClick={() => setOpen(!open)}
               className={`relative z-10 w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl transition-transform duration-300 ${open ? "rotate-45" : ""}`}
            >
               <Plus size={24} className="text-black" />
            </button>
         </div>
      </div>
   );
};

// --- 9. SEGMENTED CONTROL (iOS Style) ---
const SegmentedControl = () => {
   const [active, setActive] = useState("Daily");
   const options = ["Daily", "Weekly", "Monthly", "Yearly"];

   return (
      <div className="p-1 bg-zinc-900 rounded-lg flex relative">
         {/* Moving Background */}
         <motion.div 
            className="absolute top-1 bottom-1 bg-zinc-700 rounded-md shadow-sm"
            layoutId="segmentBg"
            initial={false}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
            style={{ 
               width: `calc(${100 / options.length}% - 6px)`, // Dynamic width approx
               left: `calc(${(options.indexOf(active) * (100 / options.length))}%)` 
            }} 
         />
         
         {/* Buttons */}
         {options.map((opt) => (
            <button 
               key={opt} 
               onClick={() => setActive(opt)}
               className="flex-1 px-4 py-2 text-sm font-medium relative z-10 transition-colors text-white"
            >
               {opt}
            </button>
         ))}
      </div>
   );
};

// --- 10. MOBILE BOTTOM BAR ---
const MobileNavBar = () => {
   const [active, setActive] = useState("Home");
   const items = [
      { icon: Home, label: "Home" },
      { icon: Search, label: "Explore" },
      { icon: Heart, label: "Likes" },
      { icon: User, label: "Profile" }
   ];

   return (
      <div className="w-full max-w-sm bg-black border-t border-white/10 px-6 py-4 flex justify-between items-end rounded-b-xl relative">
         {/* Active Indicator Line */}
         {items.map((item) => active === item.label && (
             <motion.div 
               layoutId="navLine" 
               className="absolute top-0 h-[2px] w-12 bg-emerald-500 shadow-[0_0_10px_#10b981]"
               style={{ left: items.indexOf(item) * (100 / items.length) + "%", marginLeft: "4%" }} 
             />
         ))}

         {items.map((item) => (
            <button 
               key={item.label}
               onClick={() => setActive(item.label)}
               className={`flex flex-col items-center gap-1 transition-colors ${active === item.label ? "text-emerald-500" : "text-zinc-500"}`}
            >
               <item.icon size={24} className={active === item.label ? "fill-emerald-500/20" : ""} />
               <span className="text-[10px] font-medium">{item.label}</span>
            </button>
         ))}
      </div>
   );
};

// --- 11. TREE VIEW (File Explorer) ---
const FileNode = ({ name, depth = 0 }) => {
   const [isOpen, setIsOpen] = useState(false);
   return (
      <div style={{ paddingLeft: depth * 16 }}>
         <div 
            onClick={() => setIsOpen(!isOpen)} 
            className="flex items-center gap-2 py-1 cursor-pointer text-zinc-400 hover:text-white select-none"
         >
            {isOpen ? <Folder size={14} className="fill-white" /> : <Folder size={14} />}
            <span className="text-sm">{name}</span>
         </div>
         <AnimatePresence>
            {isOpen && (
               <motion.div 
                  initial={{ height: 0, opacity: 0 }} 
                  animate={{ height: "auto", opacity: 1 }} 
                  exit={{ height: 0, opacity: 0 }} 
                  className="overflow-hidden"
               >
                  <FileNode name="Subfolder A" depth={depth + 1} />
                  <FileNode name="Subfolder B" depth={depth + 1} />
                  <div style={{ paddingLeft: (depth + 1) * 16 }} className="flex items-center gap-2 py-1 text-zinc-500">
                     <FileText size={14} /> <span className="text-sm">File.tsx</span>
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </div>
   );
};

const TreeView = () => {
   return (
      <div className="w-full h-64 bg-[#0a0a0a] rounded-xl border border-white/10 p-4 overflow-y-auto">
         <h4 className="text-xs font-bold text-zinc-500 uppercase mb-4">Explorer</h4>
         <FileNode name="src" />
         <FileNode name="components" />
         <FileNode name="assets" />
         <div className="flex items-center gap-2 py-1 text-zinc-500 hover:text-white cursor-pointer">
            <Settings size={14} /> <span className="text-sm">config.json</span>
         </div>
      </div>
   );
};

// --- 12. DOT PAGINATION ---
const Pagination = () => {
   const [page, setPage] = useState(1);
   return (
      <div className="flex items-center gap-4">
         <button onClick={() => setPage(p => Math.max(1, p-1))} className="p-2 rounded-full hover:bg-white/10 text-white disabled:opacity-50" disabled={page === 1}><ChevronLeft size={16}/></button>
         <div className="flex gap-2">
            {[1,2,3,4,5].map(i => (
               <motion.div 
                  key={i} 
                  onClick={() => setPage(i)}
                  animate={{ 
                     scale: page === i ? 1.2 : 1,
                     backgroundColor: page === i ? "#10b981" : "#27272a"
                  }}
                  className="w-3 h-3 rounded-full cursor-pointer"
               />
            ))}
         </div>
         <button onClick={() => setPage(p => Math.min(5, p+1))} className="p-2 rounded-full hover:bg-white/10 text-white disabled:opacity-50" disabled={page === 5}><ChevronRight size={16}/></button>
      </div>
   );
};

// --- 13. FULLSCREEN OVERLAY MENU ---
const FullscreenMenu = () => {
   const [isOpen, setIsOpen] = useState(false);
   return (
      <>
         <button onClick={() => setIsOpen(true)} className="flex items-center gap-2 px-6 py-3 bg-zinc-800 rounded-full text-white border border-white/10 hover:bg-zinc-700">
            <Menu size={16} /> Menu
         </button>
         <AnimatePresence>
            {isOpen && (
               <motion.div 
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center"
               >
                  <button onClick={() => setIsOpen(false)} className="absolute top-8 right-8 p-4 bg-zinc-900 rounded-full text-white hover:bg-zinc-800">
                     <X size={24} />
                  </button>
                  <div className="flex flex-col gap-8 text-center">
                     {["Home", "Projects", "Services", "Contact"].map((item, i) => (
                        <motion.a 
                           key={item} 
                           href="#"
                           initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 20, opacity: 0 }}
                           transition={{ delay: i * 0.1 }}
                           className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-600 hover:to-white transition-all"
                        >
                           {item}
                        </motion.a>
                     ))}
                  </div>
               </motion.div>
            )}
         </AnimatePresence>
      </>
   );
};

// --- 14. FILTER CHIPS ---
const FilterChips = () => {
   const [selected, setSelected] = useState(["All"]);
   const filters = ["All", "Design", "Development", "Marketing", "SEO", "Sales"];

   const toggle = (f) => {
      if (f === "All") setSelected(["All"]);
      else {
         const newSel = selected.includes(f) ? selected.filter(s => s !== f) : [...selected.filter(s => s !== "All"), f];
         setSelected(newSel.length ? newSel : ["All"]);
      }
   };

   return (
      <div className="flex flex-wrap gap-2">
         {filters.map(f => (
            <button
               key={f}
               onClick={() => toggle(f)}
               className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                  selected.includes(f) 
                  ? "bg-emerald-500 border-emerald-500 text-black" 
                  : "bg-transparent border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
               }`}
            >
               {f}
            </button>
         ))}
      </div>
   );
};

// --- MAIN PAGE ---
const NavigationDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Navigation <span className="text-zinc-600">& Menus.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             From classic sidebars to futuristic radial menus. Navigation patterns for every use case.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Mac-Style Dock" className="lg:col-span-2">
             <MacDock />
          </Section>

          <Section title="02 — Animated Tabs">
             <AnimatedTabs />
          </Section>

          <Section title="03 — Floating Island Nav">
             <FloatingNav />
          </Section>

          <Section title="04 — Vertical Stepper">
             <Stepper />
          </Section>

          <Section title="05 — Mega Menu Dropdown">
             <div className="h-64 flex items-start pt-10">
                <MegaMenu />
             </div>
          </Section>

          <Section title="06 — Glowing Breadcrumbs">
             <Breadcrumbs />
          </Section>
          
          <Section title="07 — Collapsible Sidebar" className="row-span-2">
             <SidebarNav />
          </Section>

          <Section title="08 — Radial Menu (FAB)">
             <RadialMenu />
          </Section>

          <Section title="09 — Segmented Control">
             <SegmentedControl />
          </Section>

          <Section title="10 — Mobile Bottom Bar">
             <div className="w-full h-full flex items-end">
                <MobileNavBar />
             </div>
          </Section>

          <Section title="11 — File Explorer (Tree)">
             <TreeView />
          </Section>

          <Section title="12 — Dot Pagination">
             <Pagination />
          </Section>

          <Section title="13 — Filter Chips">
             <FilterChips />
          </Section>
          
          <Section title="14 — Fullscreen Menu">
             <FullscreenMenu />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default NavigationDemo;