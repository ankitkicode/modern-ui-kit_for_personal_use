import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  PenTool, Image as ImageIcon, BarChart2, Settings, 
  Globe, FileText, MoreHorizontal, Calendar, 
  Search, Plus, Eye, Users, TrendingUp, CheckCircle,
  Clock, ArrowRight, Layout, Edit3
} from "lucide-react";

// --- MOCK DATA ---
const posts = [
  { id: 1, title: "The Future of Interface Design", status: "Published", views: "12.5k", date: "Oct 24", author: "Alex M.", img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=100&q=80" },
  { id: 2, title: "Why We Migrated to TypeScript", status: "Published", views: "8.2k", date: "Oct 22", author: "Sarah C.", img: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?w=100&q=80" },
  { id: 3, title: "Understanding React Server Components", status: "Draft", views: "-", date: "Edited 2h ago", author: "Alex M.", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=100&q=80" },
  { id: 4, title: "10 Tips for Remote Leadership", status: "Scheduled", views: "-", date: "Nov 01", author: "John D.", img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=100&q=80" },
];

const stats = [
  { label: "Total Views", value: "245.8k", trend: "+12%", icon: Eye },
  { label: "Subscribers", value: "8,400", trend: "+54", icon: Users },
  { label: "Avg. Read Time", value: "4m 12s", trend: "-2%", icon: Clock },
];

// --- 1. SIDEBAR ---
const Sidebar = () => (
  <div className="w-64 h-screen bg-[#09090b] border-r border-white/10 flex flex-col hidden lg:flex fixed left-0 top-0 z-50">
    <div className="h-20 flex items-center px-6 border-b border-white/5">
      <div className="font-serif text-2xl text-white italic tracking-tighter flex items-center gap-2">
        <PenTool size={20} className="text-zinc-400" />
        Editorial.
      </div>
    </div>

    <div className="p-4 space-y-1">
      <NavItem icon={Layout} label="Dashboard" active />
      <NavItem icon={FileText} label="All Posts" />
      <NavItem icon={Calendar} label="Schedule" />
      <NavItem icon={ImageIcon} label="Media Library" />
      <NavItem icon={BarChart2} label="Analytics" />
      <NavItem icon={Users} label="Subscribers" />
    </div>

    <div className="mt-auto p-4 border-t border-white/5">
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
        <div className="w-8 h-8 rounded-full bg-white text-black flex items-center justify-center font-serif font-bold">A</div>
        <div className="flex-1">
           <p className="text-sm font-medium text-white">Alex Writer</p>
           <p className="text-xs text-zinc-500">Editor in Chief</p>
        </div>
        <Settings size={16} className="text-zinc-500" />
      </div>
    </div>
  </div>
);

const NavItem = ({ icon: Icon, label, active }) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all ${active ? "bg-white text-black" : "text-zinc-400 hover:text-white hover:bg-white/5"}`}>
    <Icon size={18} />
    {label}
  </button>
);

// --- 2. HEADER ---
const Header = () => (
  <header className="h-20 bg-[#09090b]/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-8 sticky top-0 z-40">
    <div className="flex items-center gap-4 text-sm text-zinc-400">
      <span className="hover:text-white cursor-pointer transition-colors">Workspace</span>
      <span className="text-zinc-600">/</span>
      <span className="text-white">Overview</span>
    </div>
    
    <div className="flex items-center gap-4">
      <div className="relative group">
         <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
         <input type="text" placeholder="Search content..." className="bg-zinc-900/50 border border-white/10 rounded-full pl-10 pr-4 py-2 text-sm text-white outline-none focus:border-white/20 w-64 transition-all" />
      </div>
      <button className="h-9 px-4 bg-white text-black rounded-full text-sm font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors">
         <Edit3 size={14} /> Write
      </button>
    </div>
  </header>
);

// --- 3. ANALYTICS CARDS ---
const StatsRow = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
    {stats.map((stat, i) => (
      <motion.div 
        key={i}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        className="p-6 rounded-2xl border border-white/10 bg-zinc-900/30 hover:bg-zinc-900/50 transition-colors group"
      >
        <div className="flex justify-between items-start mb-4">
           <div className="p-2 bg-white/5 rounded-lg text-zinc-400 group-hover:text-white transition-colors">
              <stat.icon size={20} />
           </div>
           <span className={`text-xs font-mono px-2 py-1 rounded-full ${stat.trend.startsWith("+") ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}>
              {stat.trend}
           </span>
        </div>
        <h3 className="text-3xl font-serif text-white mb-1">{stat.value}</h3>
        <p className="text-sm text-zinc-500">{stat.label}</p>
      </motion.div>
    ))}
  </div>
);

// --- 4. CONTENT LIST ---
const ContentTable = () => (
  <div className="border border-white/10 rounded-2xl bg-zinc-900/20 overflow-hidden">
    <div className="p-6 border-b border-white/10 flex justify-between items-center bg-zinc-900/50">
       <h3 className="text-lg font-medium text-white flex items-center gap-2">
          Latest Posts <span className="text-zinc-500 text-sm font-normal">(42)</span>
       </h3>
       <button className="text-zinc-400 hover:text-white transition-colors"><MoreHorizontal size={20} /></button>
    </div>
    
    <div className="divide-y divide-white/5">
       {posts.map((post, i) => (
          <div key={i} className="p-4 flex items-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer">
             <img src={post.img} className="w-16 h-12 object-cover rounded-lg border border-white/10" alt="Thumbnail" />
             
             <div className="flex-1 min-w-0">
                <h4 className="text-white font-serif text-lg leading-tight truncate group-hover:text-zinc-300 transition-colors">{post.title}</h4>
                <div className="flex items-center gap-3 mt-1 text-xs text-zinc-500">
                   <span>{post.author}</span>
                   <span className="w-1 h-1 rounded-full bg-zinc-700"></span>
                   <span>{post.date}</span>
                </div>
             </div>

             <div className="hidden md:flex items-center gap-8 px-4">
                <div className="w-20 text-right">
                   <div className="text-white font-mono text-sm">{post.views}</div>
                   <div className="text-[10px] text-zinc-600 uppercase">Views</div>
                </div>
                <StatusBadge status={post.status} />
             </div>
             
             <button className="p-2 text-zinc-600 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                <Edit3 size={16} />
             </button>
          </div>
       ))}
    </div>
    <div className="p-4 border-t border-white/5 text-center">
       <button className="text-xs text-zinc-500 hover:text-white uppercase tracking-widest font-bold transition-colors">View All Content</button>
    </div>
  </div>
);

const StatusBadge = ({ status }) => {
   const styles = {
      Published: "bg-emerald-900/30 text-emerald-400 border-emerald-500/20",
      Draft: "bg-zinc-800 text-zinc-400 border-zinc-700",
      Scheduled: "bg-blue-900/30 text-blue-400 border-blue-500/20"
   };
   
   return (
      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${styles[status]} flex items-center gap-1.5 w-24 justify-center`}>
         {status === "Published" && <Globe size={10} />}
         {status === "Scheduled" && <Clock size={10} />}
         {status === "Draft" && <FileText size={10} />}
         {status}
      </span>
   );
};

// --- 5. QUICK DRAFT WIDGET ---
const QuickDraft = () => (
   <div className="h-full border border-white/10 rounded-2xl bg-zinc-900/20 p-6 flex flex-col relative overflow-hidden group">
      {/* Paper texture overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
      
      <div className="flex justify-between items-center mb-6 relative z-10">
         <h3 className="text-white font-medium">Quick Draft</h3>
         <button className="text-xs text-zinc-500 hover:text-white transition-colors">Clear</button>
      </div>
      
      <div className="flex-1 flex flex-col gap-4 relative z-10">
         <input type="text" placeholder="Title your masterpiece..." className="bg-transparent border-b border-white/10 pb-2 text-xl font-serif text-white placeholder:text-zinc-700 outline-none focus:border-zinc-500 transition-colors" />
         <textarea placeholder="Start writing..." className="flex-1 bg-transparent resize-none text-zinc-400 text-sm leading-relaxed outline-none placeholder:text-zinc-800"></textarea>
      </div>
      
      <div className="mt-4 flex justify-between items-center relative z-10">
         <span className="text-xs text-zinc-600">Saving...</span>
         <button className="px-4 py-2 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200 transition-colors">Save Draft</button>
      </div>
   </div>
);

// --- 6. TOP AUTHORS (Sidebar Widget) ---
const TopAuthors = () => (
   <div className="border border-white/10 rounded-2xl bg-zinc-900/20 p-6">
      <h3 className="text-white font-medium mb-4">Top Authors</h3>
      <div className="space-y-4">
         {[1,2,3].map((i) => (
            <div key={i} className="flex items-center gap-3">
               <img src={`https://i.pravatar.cc/100?img=${i+30}`} className="w-8 h-8 rounded-full border border-white/10" />
               <div className="flex-1">
                  <p className="text-sm text-white">Author Name</p>
                  <p className="text-xs text-zinc-500">12 articles • 45k views</p>
               </div>
               <div className="text-xs font-mono text-emerald-500">#{i}</div>
            </div>
         ))}
      </div>
   </div>
);

// --- MAIN PAGE ---
const DashboardSeven = () => {
  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-200 font-sans selection:bg-white/20">
      <Sidebar />
      
      <div className="lg:pl-64 flex flex-col min-h-screen">
         <Header />
         
         <main className="p-8 max-w-7xl mx-auto w-full">
            <StatsRow />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               {/* Main Content Area */}
               <div className="lg:col-span-2 space-y-8">
                  <ContentTable />
                  
                  {/* Engagement Graph Placeholder */}
                  <div className="h-64 border border-white/10 rounded-2xl bg-zinc-900/20 p-6 flex flex-col justify-center items-center text-zinc-600">
                     <TrendingUp size={48} className="mb-4 opacity-50" />
                     <p className="text-sm">Engagement Analytics Visualization</p>
                  </div>
               </div>

               {/* Right Sidebar */}
               <div className="space-y-8">
                  <div className="h-80">
                     <QuickDraft />
                  </div>
                  <TopAuthors />
                  
                  {/* Upgrade Card */}
                  <div className="p-6 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 text-center">
                     <h4 className="text-white font-serif text-lg mb-2">Go Pro</h4>
                     <p className="text-xs text-zinc-400 mb-4">Unlock advanced SEO tools and unlimited collaborators.</p>
                     <button className="w-full py-2 bg-white text-black font-bold text-xs rounded-lg hover:bg-zinc-200 transition-colors">Upgrade Plan</button>
                  </div>
               </div>
            </div>
         </main>
      </div>
    </div>
  );
};

export default DashboardSeven;