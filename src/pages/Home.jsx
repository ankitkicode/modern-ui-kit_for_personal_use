import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; 
import { 
  ArrowRight, Layout, Cpu, Gamepad2, Feather, Hexagon, 
  CircleUser, ShoppingBag, Sparkles, Star, DraftingCompass,
  MousePointer2, CreditCard, AlignLeft, LayoutTemplate, 
  Activity, Grid, Type, Layers, Play, Folder, Calendar, 
  Bot, Sliders, Infinity as InfinityIcon, Kanban, ArrowDown
} from "lucide-react";

// --- DATA: LANDING PAGES ---
const landings = [
  {
    id: "landing1", 
    title: "Modern SaaS",
    desc: "Clean, Dark Mode, Pink Accents.",
    icon: Layout,
    color: "text-pink-500",
    border: "group-hover:border-pink-500",
    gradient: "from-pink-500/20 to-purple-500/20"
  },
  {
    id: "landing2",
    title: "Futuristic AI",
    desc: "Glassmorphism, 3D Holograms.",
    icon: Cpu,
    color: "text-cyan-400",
    border: "group-hover:border-cyan-500",
    gradient: "from-cyan-500/20 to-blue-500/20"
  },
  {
    id: "landing3",
    title: "Web3 / Crypto",
    desc: "Brutalist, Glitch Effects, Acid Green.",
    icon: Hexagon,
    color: "text-[#00ff9d]",
    border: "group-hover:border-[#00ff9d]",
    gradient: "from-[#00ff9d]/20 to-emerald-500/20"
  },
  {
    id: "landing4",
    title: "Swiss Agency",
    desc: "Minimalist, Editorial, Black & White.",
    icon: Feather,
    color: "text-white",
    border: "group-hover:border-white",
    gradient: "from-white/10 to-zinc-500/10"
  },
  {
    id: "landing5",
    title: "Esports Gaming",
    desc: "Aggressive, Slanted, High-Octane Red.",
    icon: Gamepad2,
    color: "text-[#ff003c]",
    border: "group-hover:border-[#ff003c]",
    gradient: "from-[#ff003c]/20 to-red-900/20"
  },
  {
    id: "landing6",
    title: "Creative Portfolio",
    desc: "Interactive, Motion-Heavy.",
    icon: CircleUser,
    color: "text-neutral-200",
    border: "group-hover:border-neutral-200",
    gradient: "from-neutral-700/20 to-neutral-500/20"
  },
  {
    id: "landing7",
    title: "Luxury Fashion",
    desc: "Editorial, Serif Typography, Gold.",
    icon: ShoppingBag,
    color: "text-[#D4AF37]",
    border: "group-hover:border-[#D4AF37]",
    gradient: "from-[#D4AF37]/20 to-yellow-600/20"
  },
  {
    id: "landing8",
    title: "Pulse SaaS",
    desc: "Bionic UI, Spotlight Effects.",
    icon: Sparkles,
    color: "text-fuchsia-500",
    border: "group-hover:border-fuchsia-500",
    gradient: "from-fuchsia-500/20 to-pink-500/20"
  },
  {
    id: "landing9",
    title: "Retro Pop",
    desc: "Neo-Brutalist, Bold Shadows.",
    icon: Star,
    color: "text-yellow-400",
    border: "group-hover:border-yellow-400",
    gradient: "from-yellow-400/20 to-orange-500/20"
  },
  {
    id: "landing10",
    title: "Arch Studio",
    desc: "Architectural, Grid-based, Clean.",
    icon: DraftingCompass,
    color: "text-emerald-400",
    border: "group-hover:border-emerald-400",
    gradient: "from-emerald-400/20 to-teal-500/20"
  },
];

// --- DATA: COMPONENTS ---
const components = [
  // --- BASICS ---
  {
    id: "components/heros",
    title: "Hero Sections",
    desc: "20+ Modern Headers.",
    icon: LayoutTemplate,
    color: "text-indigo-400",
    border: "group-hover:border-indigo-500",
    gradient: "from-indigo-500/20 to-blue-500/20"
  },
  {
    id: "components/buttons",
    title: "Buttons",
    desc: "50+ Styles: Neon, Retro, 3D.",
    icon: MousePointer2,
    color: "text-blue-400",
    border: "group-hover:border-blue-500",
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "components/cards",
    title: "Cards",
    desc: "Bento, Glass, Tilt & Video.",
    icon: CreditCard,
    color: "text-violet-400",
    border: "group-hover:border-violet-500",
    gradient: "from-violet-500/20 to-purple-500/20"
  },
  {
    id: "components/inputs",
    title: "Inputs",
    desc: "Forms, Search, CMD+K.",
    icon: AlignLeft,
    color: "text-orange-400",
    border: "group-hover:border-orange-500",
    gradient: "from-orange-500/20 to-red-500/20"
  },
  {
    id: "components/text",
    title: "Typography",
    desc: "Scramble, Reveal, Glitch.",
    icon: Type,
    color: "text-rose-400",
    border: "group-hover:border-rose-500",
    gradient: "from-rose-500/20 to-pink-500/20"
  },
  
  // --- VISUAL FX ---
  {
    id: "components/backgrounds-01",
    title: "Backgrounds",
    desc: "Aurora, Noise, Grids.",
    icon: Layers,
    color: "text-fuchsia-400",
    border: "group-hover:border-fuchsia-500",
    gradient: "from-fuchsia-500/20 to-purple-500/20"
  },
  {
    id: "components/scroll",
    title: "Scroll FX",
    desc: "Parallax, Sticky, Reveals.",
    icon: ArrowDown,
    color: "text-emerald-400",
    border: "group-hover:border-emerald-500",
    gradient: "from-emerald-500/20 to-green-500/20"
  },
  {
    id: "components/cursor",
    title: "Cursor FX",
    desc: "Magnetic, Mask, Trails.",
    icon: MousePointer2,
    color: "text-sky-400",
    border: "group-hover:border-sky-500",
    gradient: "from-sky-500/20 to-cyan-500/20"
  },
  {
    id: "components/marquees",
    title: "Marquees",
    desc: "Infinite Scroll, Velocity.",
    icon: InfinityIcon,
    color: "text-yellow-400",
    border: "group-hover:border-yellow-500",
    gradient: "from-yellow-500/20 to-orange-500/20"
  },

  // --- FUNCTIONAL ---
  {
    id: "components/kanban",
    title: "Drag & Drop",
    desc: "Kanban, Lists, Sortable.",
    icon: Kanban,
    color: "text-pink-400",
    border: "group-hover:border-pink-500",
    gradient: "from-pink-500/20 to-rose-500/20"
  },
  {
    id: "components/media-player",
    title: "Media Players",
    desc: "Video, Vinyl, Waveform.",
    icon: Play,
    color: "text-red-400",
    border: "group-hover:border-red-500",
    gradient: "from-red-500/20 to-orange-500/20"
  },
  {
    id: "components/charts",
    title: "Charts",
    desc: "Interactive Data Viz.",
    icon: Activity,
    color: "text-teal-400",
    border: "group-hover:border-teal-500",
    gradient: "from-teal-500/20 to-green-500/20"
  },
  {
    id: "components/onboarding",
    title: "Onboarding",
    desc: "Tours, Steps, Hints.",
    icon: Sparkles,
    color: "text-cyan-400",
    border: "group-hover:border-cyan-500",
    gradient: "from-cyan-500/20 to-blue-500/20"
  },
  {
    id: "components/ai",
    title: "AI Interfaces",
    desc: "Chat, Voice, Prompts.",
    icon: Bot,
    color: "text-green-400",
    border: "group-hover:border-green-500",
    gradient: "from-green-500/20 to-emerald-500/20"
  },
  {
    id: "components/sliders",
    title: "Controls",
    desc: "Sliders, Toggles, Knobs.",
    icon: Sliders,
    color: "text-orange-400",
    border: "group-hover:border-orange-500",
    gradient: "from-orange-500/20 to-red-500/20"
  },
  {
    id: "components/files",
    title: "File Manager",
    desc: "Upload, Tree, Gallery.",
    icon: Folder,
    color: "text-blue-400",
    border: "group-hover:border-blue-500",
    gradient: "from-blue-500/20 to-indigo-500/20"
  },
  {
    id: "components/dates",
    title: "Date & Time",
    desc: "Calendars, Pickers.",
    icon: Calendar,
    color: "text-violet-400",
    border: "group-hover:border-violet-500",
    gradient: "from-violet-500/20 to-purple-500/20"
  },
  {
    id: "components/grids",
    title: "Layout Grids",
    desc: "Bento, Dot Matrix, 3D.",
    icon: Grid,
    color: "text-amber-400",
    border: "group-hover:border-amber-500",
    gradient: "from-amber-500/20 to-yellow-500/20"
  },
  {
    id: "components/layouts",
    title: "UI Patterns",
    desc: "Tabs, Accordions, Menus.",
    icon: LayoutTemplate,
    color: "text-lime-400",
    border: "group-hover:border-lime-500",
    gradient: "from-lime-500/20 to-green-500/20"
  },
];

const Card = ({ item, index, navigate }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ delay: index * 0.05, duration: 0.4 }}
    viewport={{ once: true }}
    onClick={() => navigate(`/${item.id}`)}
    className={`group relative h-[240px] bg-[#0a0a0a] border border-white/10 rounded-3xl overflow-hidden cursor-pointer transition-all duration-500 hover:-translate-y-2 ${item.border}`}
  >
    {/* Hover Gradient */}
    <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
    
    <div className="relative z-10 p-6 h-full flex flex-col justify-between">
      <div className="flex justify-between items-start">
         <div className={`w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform duration-500`}>
            <item.icon size={24} />
         </div>
         <div className={`p-2 rounded-full border border-white/10 bg-black/50 ${item.color} opacity-0 group-hover:opacity-100 transition-opacity transform translate-x-4 group-hover:translate-x-0 duration-300`}>
            <ArrowRight size={20} />
         </div>
      </div>

      <div>
         <h3 className="text-xl font-bold mb-2 text-white group-hover:translate-x-1 transition-transform duration-300">{item.title}</h3>
         <p className="text-zinc-500 text-sm group-hover:text-zinc-300 transition-colors">{item.desc}</p>
      </div>
    </div>
  </motion.div>
);

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-indigo-500/30">
      
      {/* HEADER */}
      <header className="pt-24 pb-16 px-6 max-w-7xl mx-auto text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/20 rounded-full blur-[120px] -z-10" />
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          System v3.0 Online
        </motion.div>
        
        <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-8 text-white">
          The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">Ultimate</span> UI Kit.
        </h1>
        
        <p className="text-zinc-400 text-xl max-w-2xl mx-auto leading-relaxed">
          A complete collection of Landing Pages and Interactive Components. <br/>
          Built with React, Tailwind CSS, and Framer Motion.
        </p>
      </header>

      {/* SECTION 1: LANDING PAGES */}
      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="flex items-center gap-4 mb-8">
           <div className="h-[1px] bg-white/10 flex-1"></div>
           <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">10 Landing Pages</span>
           <div className="h-[1px] bg-white/10 flex-1"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {landings.map((item, i) => (
            <Card key={item.id} item={item} index={i} navigate={navigate} />
          ))}
        </div>
      </div>

      {/* SECTION 2: COMPONENT LIBRARY */}
      <div className="max-w-7xl mx-auto px-6 pb-32">
        <div className="flex items-center gap-4 mb-8">
           <div className="h-[1px] bg-white/10 flex-1"></div>
           <span className="text-zinc-500 font-mono text-xs uppercase tracking-widest">20 Component Categories</span>
           <div className="h-[1px] bg-white/10 flex-1"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {components.map((item, i) => (
            <Card key={item.id} item={item} index={i} navigate={navigate} />
          ))}
        </div>
      </div>

      <footer className="text-center pb-12 text-zinc-600 text-xs font-mono uppercase tracking-widest border-t border-white/5 pt-12 mx-auto max-w-7xl">
         Designed & Built by Gemini AI
      </footer>
    </div>
  );
};

export default Home;