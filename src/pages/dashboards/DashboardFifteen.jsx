import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Menu, X, Search, Bell, Home, Settings, User, 
  ChevronRight, Command, Layout, Sidebar, AppWindow,
  CreditCard, LogOut, Plus, MessageSquare, PanelRight,
  Zap, Activity, Box, Layers, Grid, List, Map,
  ShoppingBag, Heart, Sun, Moon, ArrowRight, Check,
  Smartphone
} from "lucide-react";

// --- GLOBAL ASSETS ---
const BackgroundDot = () => (
  <div className="absolute inset-0 z-0 opacity-[0.15]" 
       style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}>
  </div>
);

// --- HELPER WRAPPER ---
const LayoutCard = ({ children, title, className = "", height = "h-auto" }) => (
  <div className={`w-full bg-[#09090b] border border-white/5 rounded-3xl overflow-hidden relative flex flex-col ${height} ${className}`}>
    <div className="absolute top-4 left-4 z-20 pointer-events-none">
       <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 bg-black/80 backdrop-blur px-2 py-1 rounded border border-white/5">{title}</span>
    </div>
    {children}
  </div>
);

// ==================================================================================
// 1. TOP NAVBARS
// ==================================================================================

const DynamicIslandNav = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <div className="w-full h-full bg-zinc-900/50 flex items-center justify-center relative">
      <motion.div 
        onHoverStart={() => setIsExpanded(true)}
        onHoverEnd={() => setIsExpanded(false)}
        layout
        className="bg-black border border-white/10 rounded-full flex items-center justify-between px-2 py-2 shadow-2xl relative z-10"
        style={{ height: isExpanded ? 60 : 50, width: isExpanded ? 420 : 140 }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
      >
        <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shrink-0 cursor-pointer">
           <div className="w-4 h-4 bg-black rounded-sm" />
        </div>
        <AnimatePresence>
           {isExpanded && (
              <motion.div 
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                 className="flex gap-6 text-sm font-medium text-white px-4 whitespace-nowrap"
              >
                 {["Products", "Solutions", "Pricing", "Docs"].map(item => (
                    <span key={item} className="hover:text-indigo-400 cursor-pointer transition-colors">{item}</span>
                 ))}
              </motion.div>
           )}
        </AnimatePresence>
        <motion.button layout className="px-4 py-2 bg-indigo-600 text-white text-xs font-bold rounded-full whitespace-nowrap">
           {isExpanded ? "Login" : "Menu"}
        </motion.button>
      </motion.div>
    </div>
  );
};

const MegaMenuNav = () => {
   const [active, setActive] = useState(null);
   return (
      <div className="w-full bg-black border-b border-white/10 p-4">
         <div className="flex items-center justify-between max-w-4xl mx-auto">
            <span className="font-bold text-white">Mega<span className="text-indigo-500">Menu</span></span>
            <div className="flex gap-6 text-sm text-zinc-400">
               {["Features", "Resources", "Company"].map((item) => (
                  <div key={item} className="relative group cursor-pointer h-10 flex items-center">
                     <span className="hover:text-white transition-colors">{item}</span>
                     {/* Dropdown */}
                     <div className="absolute top-10 left-1/2 -translate-x-1/2 w-64 bg-[#111] border border-white/10 rounded-xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all transform translate-y-2 group-hover:translate-y-0 shadow-2xl z-20">
                        <div className="space-y-2">
                           {[1,2,3].map(i => (
                              <div key={i} className="flex gap-3 hover:bg-white/5 p-2 rounded-lg">
                                 <div className="w-8 h-8 rounded bg-indigo-500/20 flex items-center justify-center text-indigo-400"><Zap size={14} /></div>
                                 <div>
                                    <p className="text-white text-xs font-bold">Feature {i}</p>
                                    <p className="text-zinc-500 text-[10px]">Description here</p>
                                 </div>
                              </div>
                           ))}
                        </div>
                     </div>
                  </div>
               ))}
            </div>
            <button className="text-xs bg-white text-black px-4 py-2 rounded-lg font-bold">Get Started</button>
         </div>
      </div>
   )
}

const GlassBlurNav = () => (
   <div className="w-full h-full bg-[url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80')] bg-cover flex items-start pt-6 justify-center">
      <div className="w-[90%] h-14 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-between px-6 shadow-xl">
         <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
            <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
         </div>
         <div className="flex gap-6 text-xs font-bold text-white/80">
            <span>Work</span><span>Studio</span><span>Contact</span>
         </div>
         <Search size={16} className="text-white/80" />
      </div>
   </div>
);

const FloatingTabNav = () => {
   const [active, setActive] = useState("Overview");
   return (
      <div className="w-full h-full flex items-center justify-center bg-zinc-900">
         <div className="flex bg-black p-1 rounded-xl border border-white/10">
            {["Overview", "Activity", "Settings", "Billing"].map((tab) => (
               <button
                  key={tab}
                  onClick={() => setActive(tab)}
                  className={`px-4 py-2 rounded-lg text-xs font-medium transition-all relative ${active === tab ? "text-white" : "text-zinc-500 hover:text-zinc-300"}`}
               >
                  {active === tab && (
                     <motion.div layoutId="bubble" className="absolute inset-0 bg-zinc-800 rounded-lg mix-blend-difference" transition={{ type: "spring", bounce: 0.2, duration: 0.6 }} />
                  )}
                  <span className="relative z-10">{tab}</span>
               </button>
            ))}
         </div>
      </div>
   )
}

const SearchFocusedNav = () => (
   <div className="w-full border-b border-white/5 bg-black p-4 flex items-center justify-between gap-4">
      <div className="w-8 h-8 bg-indigo-600 rounded-lg"></div>
      <div className="flex-1 max-w-md relative">
         <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
         <input type="text" placeholder="Search (CMD+K)" className="w-full bg-zinc-900 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white focus:border-indigo-500 transition-colors outline-none" />
      </div>
      <div className="flex items-center gap-3">
         <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400"><Bell size={14} /></div>
         <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400"><User size={14} /></div>
      </div>
   </div>
);

// ==================================================================================
// 2. SIDEBARS
// ==================================================================================

const SlimRailSidebar = () => (
   <div className="h-full flex bg-zinc-900">
      <div className="w-16 h-full border-r border-white/10 bg-black flex flex-col items-center py-6 gap-6">
         <div className="w-8 h-8 bg-indigo-500 rounded-lg mb-4"></div>
         {[Home, Layout, Settings, Layers].map((Icon, i) => (
            <button key={i} className={`p-2.5 rounded-xl transition-all ${i===0 ? "bg-white/10 text-white" : "text-zinc-500 hover:text-white hover:bg-white/5"}`}>
               <Icon size={20} />
            </button>
         ))}
         <div className="mt-auto"><div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10" /></div>
      </div>
      <div className="flex-1 p-6">
         <div className="h-4 w-24 bg-zinc-800 rounded mb-4"></div>
         <div className="h-20 w-full bg-zinc-800/30 rounded-xl border border-dashed border-zinc-700"></div>
      </div>
   </div>
);

const ExpandableSidebar = () => {
   const [expanded, setExpanded] = useState(true);
   return (
      <div className="h-full flex bg-black">
         <motion.div 
            animate={{ width: expanded ? 200 : 60 }} 
            className="h-full border-r border-white/10 bg-zinc-950 flex flex-col overflow-hidden relative"
         >
            <button onClick={() => setExpanded(!expanded)} className="absolute -right-3 top-8 w-6 h-6 bg-zinc-800 border border-white/10 rounded-full flex items-center justify-center z-20">
               <ChevronRight size={12} className={`text-white transition-transform ${expanded ? "rotate-180" : ""}`} />
            </button>
            <div className="p-4 flex items-center gap-3 border-b border-white/5">
               <div className="w-8 h-8 bg-blue-500 rounded shrink-0"></div>
               <span className="font-bold text-white text-sm whitespace-nowrap overflow-hidden">Acme Corp</span>
            </div>
            <div className="p-2 space-y-1">
               {["Dashboard", "Analytics", "Customers"].map((item, i) => (
                  <div key={item} className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:bg-white/5 hover:text-white rounded-lg cursor-pointer whitespace-nowrap overflow-hidden">
                     <Box size={18} />
                     <span>{item}</span>
                  </div>
               ))}
            </div>
         </motion.div>
      </div>
   )
}

const NestedTreeSidebar = () => (
   <div className="h-full w-full bg-zinc-900 p-4 border-r border-white/5">
      <p className="text-xs font-bold text-zinc-500 uppercase mb-4">File Explorer</p>
      <div className="space-y-1 ml-1 text-sm">
         <div className="flex items-center gap-2 text-white"><ChevronRight size={14} className="rotate-90" /> src</div>
         <div className="ml-4 space-y-1 border-l border-white/10 pl-3">
            <div className="flex items-center gap-2 text-indigo-400"><ChevronRight size={14} className="rotate-90" /> components</div>
            <div className="ml-4 space-y-1 border-l border-white/10 pl-3 text-zinc-400">
               <div className="hover:text-white cursor-pointer">Button.jsx</div>
               <div className="hover:text-white cursor-pointer">Input.jsx</div>
            </div>
            <div className="flex items-center gap-2 text-zinc-400 hover:text-white cursor-pointer">App.jsx</div>
         </div>
      </div>
   </div>
);

// ==================================================================================
// 3. MOBILE & DOCKS
// ==================================================================================

const iOSBottomNav = () => (
   <div className="w-full h-full bg-zinc-900 flex items-end justify-center pb-4 px-4">
      <div className="w-full max-w-sm bg-black/80 backdrop-blur-xl border border-white/10 rounded-[2rem] px-6 py-4 flex justify-between items-center shadow-2xl">
         {[Home, Search, Plus, Heart, User].map((Icon, i) => (
            <button key={i} className={`flex flex-col items-center gap-1 ${i === 2 ? "bg-white text-black p-3 rounded-full -mt-8 shadow-lg border-4 border-zinc-900" : "text-zinc-500 hover:text-white"}`}>
               <Icon size={i === 2 ? 24 : 22} />
            </button>
         ))}
      </div>
   </div>
);

const AndroidTabBar = () => (
   <div className="w-full h-full bg-white flex items-end">
      <div className="w-full bg-white border-t border-gray-200 h-16 flex justify-around items-center px-2">
         {[
            {icon: Home, label: "Home", active: true},
            {icon: Map, label: "Explore", active: false},
            {icon: ShoppingBag, label: "Cart", active: false}
         ].map((item, i) => (
            <button key={i} className="flex-1 flex flex-col items-center gap-1">
               <div className={`w-12 h-8 rounded-full flex items-center justify-center transition-colors ${item.active ? "bg-blue-100 text-blue-600" : "text-gray-500"}`}>
                  <item.icon size={20} />
               </div>
               <span className={`text-[10px] font-medium ${item.active ? "text-blue-600" : "text-gray-500"}`}>{item.label}</span>
            </button>
         ))}
      </div>
   </div>
);

const FloatingActionMenu = () => {
   const [open, setOpen] = useState(false);
   return (
      <div className="w-full h-full bg-zinc-800 relative">
         <div className="absolute bottom-6 right-6 flex flex-col items-center gap-3">
            <AnimatePresence>
               {open && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="flex flex-col gap-3">
                     {[MessageSquare, User, Settings].map((Icon, i) => (
                        <button key={i} className="w-10 h-10 rounded-full bg-white text-black shadow-lg flex items-center justify-center hover:scale-110 transition-transform">
                           <Icon size={18} />
                        </button>
                     ))}
                  </motion.div>
               )}
            </AnimatePresence>
            <button 
               onClick={() => setOpen(!open)}
               className={`w-14 h-14 rounded-2xl bg-indigo-600 text-white shadow-xl flex items-center justify-center transition-transform ${open ? "rotate-45" : ""}`}
            >
               <Plus size={24} />
            </button>
         </div>
      </div>
   )
}

// ==================================================================================
// 4. UTILITIES & OVERLAYS
// ==================================================================================

const CommandMenuOverlay = () => (
   <div className="w-full h-full bg-zinc-900 flex items-center justify-center p-4">
      <div className="w-full max-w-sm bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden">
         <div className="flex items-center px-4 py-3 border-b border-white/5">
            <Search size={16} className="text-zinc-500" />
            <input placeholder="Type a command..." className="bg-transparent border-none outline-none text-sm text-white ml-3 w-full" readOnly />
            <span className="text-[10px] bg-zinc-800 px-1.5 py-0.5 rounded text-zinc-400">ESC</span>
         </div>
         <div className="p-2 space-y-1">
            <div className="px-2 py-1 text-[10px] font-bold text-zinc-500 uppercase">Suggestions</div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-indigo-500/10 text-indigo-300">
               <Layout size={14} /> <span>Go to Dashboard</span>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-zinc-400">
               <User size={14} /> <span>Profile Settings</span>
            </div>
         </div>
      </div>
   </div>
);

const UserProfileDropdown = () => {
   const [open, setOpen] = useState(false);
   return (
      <div className="w-full h-full bg-black flex items-center justify-center">
         <div className="relative">
            <button onClick={() => setOpen(!open)} className="flex items-center gap-3 pl-2 pr-4 py-1.5 bg-zinc-900 border border-white/10 rounded-full hover:border-white/30 transition-all">
               <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full" />
               <span className="text-sm font-medium text-white">Alex M.</span>
               <ChevronRight size={14} className={`text-zinc-500 transition-transform ${open ? "rotate-90" : ""}`} />
            </button>
            <AnimatePresence>
               {open && (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute top-full mt-2 w-56 bg-[#111] border border-white/10 rounded-2xl shadow-xl p-2 z-20 left-1/2 -translate-x-1/2">
                     <div className="flex items-center gap-3 p-3 border-b border-white/5 mb-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-xs">AM</div>
                        <div><p className="text-xs font-bold text-white">Alex Morgan</p><p className="text-[10px] text-zinc-500">Pro Plan</p></div>
                     </div>
                     <div className="space-y-1">
                        {[User, Settings, Bell, LogOut].map((Icon, i) => (
                           <button key={i} className="w-full flex items-center gap-2 px-2 py-1.5 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5"><Icon size={14} /> Label</button>
                        ))}
                     </div>
                  </motion.div>
               )}
            </AnimatePresence>
         </div>
      </div>
   )
}

const PaginationStrip = () => (
   <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
      <div className="flex items-center gap-2 bg-black border border-white/10 p-1 rounded-lg">
         <button className="p-2 hover:bg-white/10 rounded text-zinc-400"><ChevronRight className="rotate-180" size={16} /></button>
         {[1, 2, 3, "...", 12].map((n, i) => (
            <button key={i} className={`w-8 h-8 rounded flex items-center justify-center text-sm font-medium ${n === 2 ? "bg-white text-black" : "text-zinc-400 hover:bg-white/10 hover:text-white"}`}>{n}</button>
         ))}
         <button className="p-2 hover:bg-white/10 rounded text-zinc-400"><ChevronRight size={16} /></button>
      </div>
   </div>
);

const Breadcrumbs = () => (
   <div className="w-full h-full bg-zinc-900 flex items-center justify-center">
      <div className="flex items-center gap-2 text-sm text-zinc-500">
         <Home size={14} className="hover:text-white cursor-pointer" />
         <ChevronRight size={12} />
         <span className="hover:text-white cursor-pointer">Projects</span>
         <ChevronRight size={12} />
         <span className="hover:text-white cursor-pointer">Dashboard</span>
         <ChevronRight size={12} />
         <span className="text-white font-medium bg-white/10 px-2 py-0.5 rounded">Settings</span>
      </div>
   </div>
);

// ==================================================================================
// MAIN PAGE
// ==================================================================================

const DashboardFifteen = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30">
      <BackgroundDot />
      
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10">
         
         <div className="text-center mb-16">
            <h1 className="text-5xl font-bold tracking-tight text-white mb-4">
               Navigation <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Library</span>
            </h1>
            <p className="text-zinc-400 text-lg">20+ Responsive navigation patterns ready to copy.</p>
         </div>

         <div className="space-y-12">
            
            {/* 1. TOP NAVS */}
            <div>
               <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Layout size={20} className="text-indigo-500" /> Top Navbars</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <LayoutCard title="Dynamic Island" height="h-40"> <DynamicIslandNav /> </LayoutCard>
                  <LayoutCard title="Mega Menu" height="h-40"> <MegaMenuNav /> </LayoutCard>
                  <LayoutCard title="Glass Blur" height="h-40"> <GlassBlurNav /> </LayoutCard>
                  <LayoutCard title="Search Focused" height="h-40"> <SearchFocusedNav /> </LayoutCard>
               </div>
            </div>

            {/* 2. SIDEBARS */}
            <div>
               <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Sidebar size={20} className="text-indigo-500" /> Sidebars</h2>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <LayoutCard title="Slim Rail" height="h-80"> <SlimRailSidebar /> </LayoutCard>
                  <LayoutCard title="Expandable" height="h-80"> <ExpandableSidebar /> </LayoutCard>
                  <LayoutCard title="Nested Tree" height="h-80"> <NestedTreeSidebar /> </LayoutCard>
               </div>
            </div>

            {/* 3. MOBILE & DOCKS */}
            <div>
               <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Smartphone size={20} className="text-indigo-500" /> Mobile & Docks</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <LayoutCard title="iOS Blur Dock" height="h-64"> <iOSBottomNav /> </LayoutCard>
                  <LayoutCard title="Material Tab Bar" height="h-64"> <AndroidTabBar /> </LayoutCard>
                  <LayoutCard title="Floating Action Button" height="h-64"> <FloatingActionMenu /> </LayoutCard>
               </div>
            </div>

            {/* 4. UTILITIES */}
            <div>
               <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2"><Command size={20} className="text-indigo-500" /> Utilities</h2>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <LayoutCard title="Command Palette" height="h-48"> <CommandMenuOverlay /> </LayoutCard>
                  <LayoutCard title="Profile Dropdown" height="h-48"> <UserProfileDropdown /> </LayoutCard>
                  <LayoutCard title="Pagination" height="h-48"> <PaginationStrip /> </LayoutCard>
                  <LayoutCard title="Breadcrumbs" height="h-48"> <Breadcrumbs /> </LayoutCard>
                  <LayoutCard title="Floating Tabs" height="h-48" className="md:col-span-2"> <FloatingTabNav /> </LayoutCard>
               </div>
            </div>

         </div>

         <footer className="mt-20 pt-10 border-t border-white/5 text-center text-zinc-600 text-sm">
            v1.0.0 • Designed for React
         </footer>

      </div>
    </div>
  );
};

export default DashboardFifteen;