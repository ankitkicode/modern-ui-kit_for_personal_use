import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Table, Users, Calendar, MoreHorizontal, ArrowDown, 
  ArrowUp, Filter, Download, CheckCircle2, Clock, 
  AlertCircle, FileText, Trash2, GripVertical, Plus 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Table size={14} /> {title}
    </h3>
    <div className="w-full h-full min-h-[200px] flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. GLASS DASHBOARD TABLE ---
const AdvancedTable = () => {
  const [selected, setSelected] = useState([]);
  const users = [
    { id: 1, name: "Alex Morgan", role: "Design", status: "Active", lastActive: "2m ago", img: "https://i.pravatar.cc/100?img=1" },
    { id: 2, name: "Sarah Chen", role: "Product", status: "Offline", lastActive: "1d ago", img: "https://i.pravatar.cc/100?img=2" },
    { id: 3, name: "Mike Ross", role: "Dev", status: "Active", lastActive: "5m ago", img: "https://i.pravatar.cc/100?img=3" },
    { id: 4, name: "Jessica Lee", role: "Marketing", status: "Busy", lastActive: "1h ago", img: "https://i.pravatar.cc/100?img=4" },
  ];

  const toggleSelect = (id) => {
    if (selected.includes(id)) setSelected(selected.filter(i => i !== id));
    else setSelected([...selected, id]);
  };

  return (
    <div className="w-full overflow-hidden rounded-xl border border-white/10 bg-black/40">
       {/* Toolbar */}
       <div className="p-4 border-b border-white/10 flex justify-between items-center bg-white/[0.02]">
          <div className="flex gap-2">
             <button className="px-3 py-1.5 text-xs font-medium bg-zinc-800 rounded-lg text-white border border-white/10 hover:bg-zinc-700 flex items-center gap-2">
                <Filter size={12} /> Filter
             </button>
             <button className="px-3 py-1.5 text-xs font-medium bg-zinc-800 rounded-lg text-white border border-white/10 hover:bg-zinc-700 flex items-center gap-2">
                <Download size={12} /> Export
             </button>
          </div>
          <span className="text-xs text-zinc-500">{users.length} Records</span>
       </div>

       {/* Table Header */}
       <div className="grid grid-cols-12 gap-4 p-4 text-xs font-bold text-zinc-500 uppercase tracking-wider border-b border-white/5">
          <div className="col-span-1"><input type="checkbox" className="rounded bg-zinc-800 border-zinc-700" /></div>
          <div className="col-span-4">User</div>
          <div className="col-span-3">Status</div>
          <div className="col-span-3">Activity</div>
          <div className="col-span-1"></div>
       </div>

       {/* Rows */}
       <div className="divide-y divide-white/5">
          {users.map((user) => (
             <motion.div 
                key={user.id}
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className={`grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/[0.02] transition-colors cursor-pointer ${selected.includes(user.id) ? "bg-emerald-500/5" : ""}`}
                onClick={() => toggleSelect(user.id)}
             >
                <div className="col-span-1">
                   <div className={`w-4 h-4 rounded border flex items-center justify-center ${selected.includes(user.id) ? "bg-emerald-500 border-emerald-500" : "border-zinc-700 bg-zinc-800"}`}>
                      {selected.includes(user.id) && <CheckCircle2 size={10} className="text-black" />}
                   </div>
                </div>
                
                <div className="col-span-4 flex items-center gap-3">
                   <img src={user.img} className="w-8 h-8 rounded-full" alt="" />
                   <div>
                      <p className="text-sm font-bold text-white">{user.name}</p>
                      <p className="text-xs text-zinc-500">{user.role}</p>
                   </div>
                </div>

                <div className="col-span-3">
                   <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                      user.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      user.status === "Offline" ? "bg-zinc-500/10 text-zinc-500 border-zinc-500/20" :
                      "bg-orange-500/10 text-orange-500 border-orange-500/20"
                   }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                         user.status === "Active" ? "bg-emerald-500" :
                         user.status === "Offline" ? "bg-zinc-500" : "bg-orange-500"
                      }`}></span>
                      {user.status}
                   </span>
                </div>

                <div className="col-span-3 text-sm text-zinc-400 font-mono">
                   {user.lastActive}
                </div>

                <div className="col-span-1 flex justify-end">
                   <button className="text-zinc-600 hover:text-white"><MoreHorizontal size={16} /></button>
                </div>
             </motion.div>
          ))}
       </div>
    </div>
  );
};

// --- 2. KPI STAT CARDS ---
const KpiCards = () => {
  const stats = [
    { label: "Revenue", val: "$24,500", change: "+12%", trend: "up" },
    { label: "Active Users", val: "1,240", change: "+5%", trend: "up" },
    { label: "Bounce Rate", val: "42%", change: "-2%", trend: "down" }, // down is good for bounce rate usually, but visually red/green logic
  ];

  return (
    <div className="flex flex-col gap-4 w-full">
       {stats.map((stat, i) => (
          <div key={i} className="flex items-center justify-between p-4 bg-zinc-900 border border-white/10 rounded-xl hover:border-zinc-700 transition-colors group">
             <div>
                <p className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-1">{stat.label}</p>
                <h4 className="text-2xl font-bold text-white">{stat.val}</h4>
             </div>
             <div className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                stat.trend === "up" ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"
             }`}>
                {stat.trend === "up" ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
                {stat.change}
             </div>
          </div>
       ))}
    </div>
  );
};

// --- 3. ACTIVITY TIMELINE ---
const Timeline = () => {
  const events = [
    { title: "Project created", time: "10:00 AM", type: "create" },
    { title: "Design assets uploaded", time: "11:30 AM", type: "upload" },
    { title: "Client review meeting", time: "02:00 PM", type: "meeting" },
    { title: "Deployment started", time: "04:45 PM", type: "deploy" },
  ];

  return (
    <div className="w-full max-w-sm">
       <div className="relative border-l border-zinc-800 ml-3 space-y-8 pb-2">
          {events.map((e, i) => (
             <div key={i} className="relative pl-8 group">
                <div className={`absolute -left-[5px] top-1 w-2.5 h-2.5 rounded-full border-2 border-[#0a0a0a] transition-colors ${
                   i === events.length - 1 ? "bg-emerald-500 animate-pulse" : "bg-zinc-600 group-hover:bg-white"
                }`}></div>
                <div className="flex flex-col">
                   <span className="text-sm text-zinc-300 font-medium group-hover:text-white transition-colors">{e.title}</span>
                   <span className="text-xs text-zinc-600 font-mono">{e.time}</span>
                </div>
             </div>
          ))}
       </div>
    </div>
  );
};

// --- 4. KANBAN BOARD (Mini) ---
const KanbanBoard = () => {
  return (
    <div className="flex gap-4 w-full overflow-x-auto pb-4">
       {["To Do", "In Progress", "Done"].map((col, i) => (
          <div key={i} className="flex-1 min-w-[140px] bg-zinc-900/50 rounded-xl p-3 border border-white/5">
             <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-zinc-400 uppercase">{col}</span>
                <span className="text-[10px] bg-zinc-800 px-1.5 rounded text-zinc-500">3</span>
             </div>
             <div className="space-y-2">
                {[1, 2].map(item => (
                   <div key={item} className="bg-[#0a0a0a] p-3 rounded-lg border border-white/5 hover:border-white/20 cursor-grab active:cursor-grabbing shadow-sm group">
                      <div className="flex justify-between mb-2">
                         <span className="text-xs text-zinc-500">ID-{i}{item}</span>
                         <MoreHorizontal size={12} className="text-zinc-600 opacity-0 group-hover:opacity-100" />
                      </div>
                      <p className="text-sm text-zinc-300 font-medium leading-tight">Update landing page hero</p>
                      <div className="mt-3 flex items-center gap-2">
                         <img src={`https://i.pravatar.cc/100?img=${10+i+item}`} className="w-5 h-5 rounded-full" />
                         <span className="text-[10px] px-1.5 py-0.5 bg-emerald-500/10 text-emerald-500 rounded border border-emerald-500/20">Dev</span>
                      </div>
                   </div>
                ))}
                <button className="w-full py-2 text-xs text-zinc-500 hover:text-white hover:bg-white/5 rounded dashed border border-zinc-800 flex items-center justify-center gap-1">
                   <Plus size={12} /> Add
                </button>
             </div>
          </div>
       ))}
    </div>
  );
};

// --- 5. FILE UPLOAD LIST ---
const FileList = () => {
  const files = [
    { name: "Proposal_v2.pdf", size: "2.4 MB", progress: 100, status: "completed" },
    { name: "Assets.zip", size: "145 MB", progress: 65, status: "uploading" },
    { name: "Logo_Draft.fig", size: "12 MB", progress: 0, status: "queued" },
  ];

  return (
    <div className="w-full flex flex-col gap-3">
       {files.map((file, i) => (
          <div key={i} className="bg-zinc-900 border border-white/5 p-4 rounded-xl flex items-center gap-4 relative overflow-hidden">
             {/* Progress Bar Background */}
             {file.status === "uploading" && (
                <motion.div 
                   className="absolute bottom-0 left-0 h-1 bg-blue-500" 
                   initial={{ width: 0 }} 
                   animate={{ width: `${file.progress}%` }} 
                />
             )}
             
             <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-zinc-400">
                <FileText size={20} />
             </div>
             
             <div className="flex-1 min-w-0">
                <div className="flex justify-between mb-1">
                   <h4 className="text-sm font-medium text-white truncate">{file.name}</h4>
                   <span className="text-xs text-zinc-500">{file.status === "uploading" ? `${file.progress}%` : file.size}</span>
                </div>
                {file.status === "uploading" ? (
                   <div className="w-full h-1 bg-zinc-800 rounded-full overflow-hidden">
                      <div style={{ width: `${file.progress}%` }} className="h-full bg-blue-500"></div>
                   </div>
                ) : (
                   <div className="text-[10px] text-zinc-500 uppercase tracking-wider flex items-center gap-1">
                      {file.status === "completed" && <CheckCircle2 size={10} className="text-emerald-500" />}
                      {file.status}
                   </div>
                )}
             </div>

             <button className="text-zinc-600 hover:text-red-500 transition-colors">
                <Trash2 size={16} />
             </button>
          </div>
       ))}
    </div>
  );
};

// --- 6. DESCRIPTION LIST (Details) ---
const DetailsList = () => {
   return (
      <div className="w-full bg-zinc-900/50 rounded-xl border border-white/10 divide-y divide-white/5">
         <div className="flex justify-between p-4 hover:bg-white/[0.02]">
            <span className="text-sm text-zinc-500">Contract Value</span>
            <span className="text-sm text-white font-mono">$124,500.00</span>
         </div>
         <div className="flex justify-between p-4 hover:bg-white/[0.02]">
            <span className="text-sm text-zinc-500">Status</span>
            <span className="text-xs bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-2 py-0.5 rounded-full">Active</span>
         </div>
         <div className="flex justify-between p-4 hover:bg-white/[0.02]">
            <span className="text-sm text-zinc-500">Client</span>
            <div className="flex items-center gap-2">
               <div className="w-5 h-5 bg-white rounded-full"></div>
               <span className="text-sm text-white">Acme Corp</span>
            </div>
         </div>
         <div className="flex justify-between p-4 hover:bg-white/[0.02]">
            <span className="text-sm text-zinc-500">Due Date</span>
            <span className="text-sm text-white">Oct 24, 2025</span>
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const DataDisplayDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Data Display <span className="text-zinc-600">& Tables.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Visualizing data with precision. Tables, lists, boards, and status indicators.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Glass Table" className="lg:col-span-3">
             <AdvancedTable />
          </Section>

          <Section title="02 — KPI Stat Cards">
             <KpiCards />
          </Section>

          <Section title="03 — Activity Timeline">
             <Timeline />
          </Section>

          <Section title="04 — Description List">
             <DetailsList />
          </Section>

          <Section title="05 — Kanban Board" className="lg:col-span-3">
             <KanbanBoard />
          </Section>

          <Section title="06 — File Upload List" className="lg:col-span-2">
             <FileList />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default DataDisplayDemo;