import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Table, Search, Filter, Download, MoreHorizontal, 
  ChevronLeft, ChevronRight, ChevronDown, ChevronUp,
  CheckCircle2, XCircle, Clock, ArrowUpRight, ArrowDownLeft,
  User, FileText, Trash2, Edit, Eye, MoreVertical
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Table size={14} /> {title}
    </h3>
    <div className="w-full h-full min-h-[200px] relative">
      {children}
    </div>
  </div>
);

// --- 1. MASTER SAAS TABLE (Full Featured) ---
const MasterTable = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [selected, setSelected] = useState([]);

  // Fake Data
  const data = Array.from({ length: 15 }).map((_, i) => ({
    id: i + 1,
    name: `Project Alpha ${i + 1}`,
    client: ["Acme Corp", "Globex", "Soylent"][i % 3],
    amount: `$${(i + 1) * 1200}.00`,
    status: ["Active", "Pending", "Completed"][i % 3],
    date: "Oct 24, 2025"
  }));

  const totalPages = Math.ceil(data.length / itemsPerPage);
  const currentData = data.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const toggleSelect = (id) => {
    if (selected.includes(id)) setSelected(selected.filter(i => i !== id));
    else setSelected([...selected, id]);
  };

  return (
    <div className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden">
       {/* Toolbar */}
       <div className="p-4 border-b border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-64">
             <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
             <input type="text" placeholder="Search projects..." className="w-full bg-black/20 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white outline-none focus:border-white/30" />
          </div>
          <div className="flex gap-2">
             <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 bg-black/20 border border-white/10 rounded-lg hover:text-white hover:bg-white/5"><Filter size={14} /> Filter</button>
             <button className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-zinc-400 bg-black/20 border border-white/10 rounded-lg hover:text-white hover:bg-white/5"><Download size={14} /> Export</button>
          </div>
       </div>

       {/* Table Header */}
       <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-white/[0.02] border-b border-white/5 text-xs font-bold text-zinc-500 uppercase tracking-wider">
          <div className="col-span-1"><input type="checkbox" className="rounded bg-zinc-800 border-zinc-700 accent-emerald-500" /></div>
          <div className="col-span-4">Project Name</div>
          <div className="col-span-2">Client</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-2 text-right">Amount</div>
          <div className="col-span-1"></div>
       </div>

       {/* Rows */}
       <div className="divide-y divide-white/5">
          <AnimatePresence mode="wait">
             {currentData.map((row) => (
                <motion.div 
                   key={row.id}
                   initial={{ opacity: 0, y: 10 }}
                   animate={{ opacity: 1, y: 0 }}
                   exit={{ opacity: 0, y: -10 }}
                   transition={{ duration: 0.2 }}
                   className={`grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-white/[0.02] transition-colors ${selected.includes(row.id) ? "bg-emerald-500/[0.03]" : ""}`}
                >
                   <div className="col-span-1">
                      <input 
                        type="checkbox" 
                        checked={selected.includes(row.id)}
                        onChange={() => toggleSelect(row.id)}
                        className="rounded bg-zinc-800 border-zinc-700 accent-emerald-500 cursor-pointer" 
                      />
                   </div>
                   <div className="col-span-4">
                      <p className="text-sm font-medium text-white">{row.name}</p>
                      <p className="text-xs text-zinc-500">{row.date}</p>
                   </div>
                   <div className="col-span-2 text-sm text-zinc-400">{row.client}</div>
                   <div className="col-span-2">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-[10px] font-bold border ${
                         row.status === "Active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                         row.status === "Pending" ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                         "bg-blue-500/10 text-blue-500 border-blue-500/20"
                      }`}>
                         <span className={`w-1 h-1 rounded-full ${
                            row.status === "Active" ? "bg-emerald-500" :
                            row.status === "Pending" ? "bg-orange-500" : "bg-blue-500"
                         }`}></span>
                         {row.status}
                      </span>
                   </div>
                   <div className="col-span-2 text-right text-sm font-mono text-white">{row.amount}</div>
                   <div className="col-span-1 flex justify-end">
                      <button className="p-1 hover:bg-white/10 rounded text-zinc-500 hover:text-white transition-colors">
                         <MoreHorizontal size={16} />
                      </button>
                   </div>
                </motion.div>
             ))}
          </AnimatePresence>
       </div>

       {/* Pagination */}
       <div className="p-4 border-t border-white/10 flex justify-between items-center">
          <span className="text-xs text-zinc-500">Page {currentPage} of {totalPages}</span>
          <div className="flex gap-2">
             <button 
                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 disabled:opacity-50"
             >
                <ChevronLeft size={14} />
             </button>
             <button 
                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 disabled:opacity-50"
             >
                <ChevronRight size={14} />
             </button>
          </div>
       </div>
    </div>
  );
};

// --- 2. TRANSACTION HISTORY (Financial) ---
const TransactionList = () => {
  const txs = [
    { name: "Stripe Payout", date: "Today, 10:24 AM", amount: "+$1,250.00", type: "in" },
    { name: "AWS Invoice", date: "Yesterday, 4:30 PM", amount: "-$64.20", type: "out" },
    { name: "Figma Subscription", date: "Oct 22, 2025", amount: "-$12.00", type: "out" },
  ];

  return (
    <div className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl overflow-hidden">
       {txs.map((tx, i) => (
          <div key={i} className="flex items-center justify-between p-4 border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors group cursor-pointer">
             <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border border-white/5 ${
                   tx.type === "in" ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-800 text-zinc-400"
                }`}>
                   {tx.type === "in" ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
                </div>
                <div>
                   <p className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">{tx.name}</p>
                   <p className="text-xs text-zinc-500">{tx.date}</p>
                </div>
             </div>
             <span className={`text-sm font-mono font-bold ${tx.type === "in" ? "text-emerald-500" : "text-white"}`}>
                {tx.amount}
             </span>
          </div>
       ))}
    </div>
  );
};

// --- 3. EXPANDABLE ROWS ---
const ExpandableTable = () => {
  const [expanded, setExpanded] = useState(null);
  const rows = [
    { id: 1, ticket: "TKT-2491", subject: "Login Issue", priority: "High" },
    { id: 2, ticket: "TKT-2492", subject: "Billing Update", priority: "Low" },
    { id: 3, ticket: "TKT-2493", subject: "Feature Request", priority: "Medium" },
  ];

  return (
    <div className="w-full border border-white/10 rounded-xl overflow-hidden">
       {rows.map((row) => (
          <div key={row.id} className="border-b border-white/5 last:border-0 bg-zinc-900/30">
             <div 
               onClick={() => setExpanded(expanded === row.id ? null : row.id)}
               className="flex items-center justify-between p-4 cursor-pointer hover:bg-white/5 transition-colors"
             >
                <div className="flex items-center gap-4">
                   <ChevronDown size={16} className={`text-zinc-500 transition-transform ${expanded === row.id ? "rotate-180" : ""}`} />
                   <span className="text-sm font-mono text-zinc-400">{row.ticket}</span>
                   <span className="text-sm text-white font-medium">{row.subject}</span>
                </div>
                <span className={`text-xs px-2 py-1 rounded border ${
                   row.priority === "High" ? "border-red-500/30 text-red-500" : 
                   row.priority === "Medium" ? "border-yellow-500/30 text-yellow-500" : 
                   "border-green-500/30 text-green-500"
                }`}>
                   {row.priority}
                </span>
             </div>
             <AnimatePresence>
                {expanded === row.id && (
                   <motion.div 
                      initial={{ height: 0, opacity: 0 }} 
                      animate={{ height: "auto", opacity: 1 }} 
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden bg-[#050505]"
                   >
                      <div className="p-4 pl-12 border-t border-white/5 text-sm text-zinc-400">
                         <p className="mb-2"><strong>Description:</strong> User reported inability to login via SSO.</p>
                         <div className="flex gap-2">
                            <button className="px-3 py-1 bg-white text-black text-xs font-bold rounded">Reply</button>
                            <button className="px-3 py-1 border border-white/10 text-white text-xs rounded">Assign</button>
                         </div>
                      </div>
                   </motion.div>
                )}
             </AnimatePresence>
          </div>
       ))}
    </div>
  );
};

// --- 4. TEAM MEMBERS LIST ---
const TeamList = () => {
  const members = [
    { name: "Alice", role: "Admin", email: "alice@vault.x" },
    { name: "Bob", role: "Editor", email: "bob@vault.x" },
    { name: "Charlie", role: "Viewer", email: "charlie@vault.x" },
  ];

  return (
    <div className="w-full bg-zinc-900 border border-white/10 rounded-xl divide-y divide-white/5">
       {members.map((m, i) => (
          <div key={i} className="flex items-center justify-between p-4 group">
             <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm">
                   {m.name[0]}
                </div>
                <div>
                   <p className="text-sm font-bold text-white">{m.name}</p>
                   <p className="text-xs text-zinc-500">{m.email}</p>
                </div>
             </div>
             <div className="flex items-center gap-4">
                <span className="text-xs bg-white/5 px-2 py-1 rounded text-zinc-300 border border-white/5">{m.role}</span>
                <button className="text-zinc-600 hover:text-white opacity-0 group-hover:opacity-100 transition-all">
                   <Edit size={14} />
                </button>
             </div>
          </div>
       ))}
    </div>
  );
};

// --- 5. COMPACT FILE TABLE ---
const FileTable = () => {
   return (
      <table className="w-full text-left text-sm text-zinc-400">
         <thead className="text-xs uppercase text-zinc-500 border-b border-white/10">
            <tr>
               <th className="px-4 py-3 font-medium">Name</th>
               <th className="px-4 py-3 font-medium text-right">Size</th>
               <th className="px-4 py-3 font-medium text-right">Action</th>
            </tr>
         </thead>
         <tbody className="divide-y divide-white/5">
            {[1, 2, 3].map(i => (
               <tr key={i} className="group hover:bg-white/[0.02]">
                  <td className="px-4 py-3 flex items-center gap-2 text-white">
                     <FileText size={16} className="text-blue-500" /> Document_{i}.pdf
                  </td>
                  <td className="px-4 py-3 text-right font-mono">2.{i} MB</td>
                  <td className="px-4 py-3 text-right">
                     <button className="p-1 hover:bg-white/10 rounded"><Download size={14} /></button>
                  </td>
               </tr>
            ))}
         </tbody>
      </table>
   );
};

// --- 6. PAGINATION STYLE 1 (Numbered) ---
const PaginationNumbered = () => (
   <div className="flex items-center gap-1">
      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5"><ChevronLeft size={14} /></button>
      {[1, 2, 3, "...", 12].map((p, i) => (
         <button key={i} className={`w-8 h-8 flex items-center justify-center rounded-lg text-sm font-medium transition-colors ${p === 1 ? "bg-emerald-500 text-black font-bold" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`}>
            {p}
         </button>
      ))}
      <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5"><ChevronRight size={14} /></button>
   </div>
);

// --- 7. PAGINATION STYLE 2 (Load More) ---
const PaginationLoadMore = () => (
   <div className="w-full text-center">
      <button className="px-6 py-2 bg-zinc-800 border border-white/10 rounded-full text-sm text-zinc-300 hover:text-white hover:bg-zinc-700 transition-all active:scale-95">
         Load more results
      </button>
      <p className="text-xs text-zinc-600 mt-2">Showing 10 of 124</p>
   </div>
);

// --- 8. PAGINATION STYLE 3 (Minimal) ---
const PaginationMinimal = () => (
   <div className="flex items-center justify-between w-full max-w-xs bg-zinc-900 border border-white/10 rounded-lg p-1">
      <button className="p-1.5 rounded hover:bg-white/10 text-zinc-400 hover:text-white"><ChevronLeft size={16} /></button>
      <span className="text-xs font-mono text-zinc-400">Page 1 / 12</span>
      <button className="p-1.5 rounded hover:bg-white/10 text-zinc-400 hover:text-white"><ChevronRight size={16} /></button>
   </div>
);

// --- 9. STATUS BADGES ---
const StatusBadges = () => (
   <div className="flex gap-4 flex-wrap">
      {["Active", "Pending", "Failed", "Draft"].map(s => (
         <span key={s} className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${
            s === "Active" ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
            s === "Pending" ? "bg-yellow-500/10 text-yellow-500 border-yellow-500/20" :
            s === "Failed" ? "bg-red-500/10 text-red-500 border-red-500/20" :
            "bg-zinc-500/10 text-zinc-400 border-zinc-500/20"
         }`}>
            <span className={`w-1.5 h-1.5 rounded-full ${
               s === "Active" ? "bg-emerald-500" :
               s === "Pending" ? "bg-yellow-500" :
               s === "Failed" ? "bg-red-500" : "bg-zinc-500"
            }`}></span>
            {s}
         </span>
      ))}
   </div>
);

// --- 10. FILTER BAR TABS ---
const FilterTabs = () => {
   const [active, setActive] = useState("All");
   return (
      <div className="flex p-1 bg-zinc-900 rounded-lg border border-white/10">
         {["All", "Paid", "Unpaid", "Overdue"].map(tab => (
            <button 
               key={tab}
               onClick={() => setActive(tab)}
               className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${
                  active === tab ? "bg-zinc-700 text-white shadow-sm" : "text-zinc-500 hover:text-white"
               }`}
            >
               {tab}
            </button>
         ))}
      </div>
   );
};

// --- MAIN PAGE ---
const TablesDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Tables <span className="text-zinc-600">& Lists.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             High-density data visualization. Searchable, paginated, and interactive grids.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {/* Full Width Master Table */}
          <Section title="01 — Master SaaS Table" className="md:col-span-2 lg:col-span-3">
             <MasterTable />
          </Section>

          <Section title="02 — Transaction History">
             <TransactionList />
          </Section>

          <Section title="03 — Expandable Rows">
             <ExpandableTable />
          </Section>

          <Section title="04 — Team Grid">
             <TeamList />
          </Section>

          <Section title="05 — Compact File List">
             <div className="bg-zinc-900/50 rounded-xl border border-white/10 overflow-hidden w-full">
                <FileTable />
             </div>
          </Section>

          {/* Pagination Row */}
          <Section title="06 — Pagination (Numbered)">
             <PaginationNumbered />
          </Section>

          <Section title="07 — Pagination (Load More)">
             <PaginationLoadMore />
          </Section>

          <Section title="08 — Pagination (Minimal)">
             <PaginationMinimal />
          </Section>

          <Section title="09 — Status Badges">
             <StatusBadges />
          </Section>

          <Section title="10 — Filter Tabs">
             <FilterTabs />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default TablesDemo;