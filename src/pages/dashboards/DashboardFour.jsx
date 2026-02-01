import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Layout, Calendar, MessageSquare, Paperclip, 
  CheckCircle2, Plus, Search, Bell, Filter, 
  MoreHorizontal, ChevronDown, Clock, Flag, 
  Users, Layers, Settings, Star
} from "lucide-react";

// --- MOCK DATA ---
const initialData = {
  todo: [
    { id: 1, title: "Design System V2", tag: "Design", color: "bg-purple-500", members: [1, 2], comments: 4, files: 2, priority: "High" },
    { id: 2, title: "Competitor Analysis", tag: "Research", color: "bg-blue-500", members: [3], comments: 1, files: 0, priority: "Medium" },
    { id: 3, title: "Update Hero Assets", tag: "Design", color: "bg-purple-500", members: [1], comments: 0, files: 5, priority: "Low" },
  ],
  progress: [
    { id: 4, title: "Auth Flow Integration", tag: "Dev", color: "bg-emerald-500", members: [2, 4], comments: 8, files: 1, priority: "High", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80" },
    { id: 5, title: "Q3 Marketing Plan", tag: "Marketing", color: "bg-orange-500", members: [5, 3], comments: 12, files: 4, priority: "High" },
  ],
  review: [
    { id: 6, title: "Landing Page Copy", tag: "Content", color: "bg-pink-500", members: [3], comments: 2, files: 1, priority: "Medium" },
  ],
  done: [
    { id: 7, title: "Setup CI/CD Pipeline", tag: "DevOps", color: "bg-zinc-500", members: [4], comments: 5, files: 0, priority: "High" },
    { id: 8, title: "Client Meeting", tag: "Meeting", color: "bg-yellow-500", members: [1, 2, 3, 4, 5], comments: 0, files: 0, priority: "Medium" },
  ]
};

// --- 1. SIDEBAR ---
const Sidebar = () => (
  <div className="w-64 bg-[#0f0f11] border-r border-white/5 flex-col hidden lg:flex">
    {/* Logo */}
    <div className="h-16 flex items-center px-6 border-b border-white/5 gap-2">
      <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
        <Layout size={14} className="text-black" />
      </div>
      <span className="font-bold text-white tracking-tight">TaskFlow</span>
    </div>

    {/* Main Nav */}
    <div className="p-4 space-y-1">
      <NavItem icon={Layout} label="Board View" active />
      <NavItem icon={Calendar} label="Timeline" />
      <NavItem icon={CheckCircle2} label="My Tasks" />
      <NavItem icon={Users} label="Team" />
    </div>

    {/* Projects */}
    <div className="p-4 mt-4">
      <div className="flex items-center justify-between text-xs font-bold text-zinc-500 uppercase tracking-wider mb-3 px-2">
        <span>Projects</span>
        <Plus size={14} className="cursor-pointer hover:text-white" />
      </div>
      <div className="space-y-1">
        <ProjectItem color="bg-purple-500" label="Website Redesign" />
        <ProjectItem color="bg-emerald-500" label="Mobile App" />
        <ProjectItem color="bg-orange-500" label="Marketing Q3" />
        <ProjectItem color="bg-blue-500" label="Design System" />
      </div>
    </div>

    {/* User */}
    <div className="mt-auto p-4 border-t border-white/5">
      <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors">
        <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full" />
        <div className="flex-1 overflow-hidden">
           <p className="text-sm font-medium text-white truncate">Sarah Connor</p>
           <p className="text-xs text-zinc-500">Product Manager</p>
        </div>
        <Settings size={14} className="text-zinc-500" />
      </div>
    </div>
  </div>
);

const NavItem = ({ icon: Icon, label, active }) => (
  <button className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all ${active ? "bg-white text-black" : "text-zinc-400 hover:text-white hover:bg-white/5"}`}>
    <Icon size={18} /> {label}
  </button>
);

const ProjectItem = ({ color, label }) => (
  <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-all">
    <div className={`w-2 h-2 rounded-full ${color}`}></div> {label}
  </button>
);

// --- 2. HEADER ---
const Header = () => (
  <div className="h-16 border-b border-white/5 bg-[#0a0a0a] flex items-center justify-between px-6 sticky top-0 z-30">
    <div className="flex items-center gap-4">
       <h1 className="text-xl font-bold text-white hidden md:block">Website Redesign</h1>
       <div className="h-6 w-px bg-white/10 hidden md:block"></div>
       <div className="flex -space-x-2">
          {[1,2,3,4].map(i => (
             <img key={i} src={`https://i.pravatar.cc/100?img=${i+20}`} className="w-8 h-8 rounded-full border-2 border-[#0a0a0a]" />
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-[#0a0a0a] bg-zinc-800 flex items-center justify-center text-xs font-bold text-white">+3</div>
       </div>
       <button className="w-8 h-8 rounded-full border border-dashed border-zinc-600 flex items-center justify-center text-zinc-400 hover:text-white hover:border-white transition-colors">
          <Plus size={16} />
       </button>
    </div>

    <div className="flex items-center gap-4">
       <div className="relative hidden md:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input type="text" placeholder="Search tasks..." className="bg-zinc-900 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-sm text-white outline-none focus:border-white/20 w-48" />
       </div>
       <div className="h-6 w-px bg-white/10 hidden md:block"></div>
       <button className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm font-medium">
          <Filter size={16} /> Filter
       </button>
       <button className="bg-white text-black px-4 py-1.5 rounded-lg text-sm font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors">
          <Plus size={16} /> Create Task
       </button>
    </div>
  </div>
);

// --- 3. TASK CARD ---
const TaskCard = ({ task }) => (
  <motion.div 
    layoutId={task.id}
    whileHover={{ y: -2, boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)" }}
    className="bg-zinc-900 border border-white/5 rounded-xl p-4 cursor-grab active:cursor-grabbing group relative overflow-hidden"
  >
    {/* Hover Glow */}
    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>

    <div className="flex justify-between items-start mb-2 relative z-10">
       <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide ${task.color} bg-opacity-20 text-white`}>
          {task.tag}
       </span>
       <button className="text-zinc-600 hover:text-white transition-colors"><MoreHorizontal size={16} /></button>
    </div>

    {task.image && (
       <div className="mb-3 rounded-lg overflow-hidden h-32 w-full">
          <img src={task.image} className="w-full h-full object-cover" />
       </div>
    )}

    <h3 className="text-sm font-bold text-white mb-3 leading-snug relative z-10">{task.title}</h3>

    <div className="flex items-center justify-between relative z-10">
       <div className="flex -space-x-1.5">
          {task.members.map((m, i) => (
             <img key={i} src={`https://i.pravatar.cc/100?img=${m+10}`} className="w-6 h-6 rounded-full border border-zinc-900" />
          ))}
       </div>
       
       <div className="flex items-center gap-3 text-zinc-500 text-xs">
          {task.files > 0 && <div className="flex items-center gap-1 hover:text-white"><Paperclip size={12} /> {task.files}</div>}
          <div className="flex items-center gap-1 hover:text-white"><MessageSquare size={12} /> {task.comments}</div>
       </div>
    </div>
    
    {task.priority === "High" && (
       <div className="absolute top-4 right-8 w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.6)]"></div>
    )}
  </motion.div>
);

// --- 4. BOARD COLUMN ---
const Column = ({ title, count, tasks, color }) => (
  <div className="flex-shrink-0 w-80 flex flex-col h-full">
    <div className="flex items-center justify-between mb-4 px-1">
       <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full ${color}`}></div>
          <h3 className="font-bold text-sm text-zinc-300">{title}</h3>
          <span className="bg-zinc-800 text-zinc-500 text-xs px-2 py-0.5 rounded-full font-mono">{count}</span>
       </div>
       <div className="flex gap-1">
          <Plus size={16} className="text-zinc-500 hover:text-white cursor-pointer" />
          <MoreHorizontal size={16} className="text-zinc-500 hover:text-white cursor-pointer" />
       </div>
    </div>

    <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent pb-10">
       {tasks.map(task => (
          <TaskCard key={task.id} task={task} />
       ))}
       
       <button className="w-full py-2 rounded-lg border border-dashed border-white/10 text-zinc-500 text-sm hover:border-white/20 hover:text-zinc-300 transition-all flex items-center justify-center gap-2 group">
          <Plus size={14} /> Add Task
       </button>
    </div>
  </div>
);

// --- MAIN PAGE ---
const DashboardFour = () => {
  return (
    <div className="flex h-screen bg-[#050505] font-sans selection:bg-purple-500/30 overflow-hidden">
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0">
         <Header />
         
         <div className="flex-1 overflow-x-auto p-6">
            <div className="flex h-full gap-6">
               <Column title="To Do" count={3} tasks={initialData.todo} color="bg-purple-500" />
               <Column title="In Progress" count={2} tasks={initialData.progress} color="bg-blue-500" />
               <Column title="Review" count={1} tasks={initialData.review} color="bg-yellow-500" />
               <Column title="Done" count={2} tasks={initialData.done} color="bg-emerald-500" />
               
               {/* Add Column Button */}
               <div className="flex-shrink-0 w-80">
                  <button className="w-full h-12 rounded-xl bg-zinc-900/50 border border-dashed border-white/10 text-zinc-500 hover:text-white hover:bg-zinc-900 transition-colors flex items-center justify-center gap-2 font-medium text-sm">
                     <Plus size={16} /> Add Section
                  </button>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

export default DashboardFour;