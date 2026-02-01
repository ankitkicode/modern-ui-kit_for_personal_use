import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Home, Users, BarChart2, Settings, Bell, Search, 
  Plus, MoreHorizontal, ArrowUpRight, ArrowDownRight,
  CreditCard, Activity, Layers, Download, Filter
} from "lucide-react";

// --- 1. SIDEBAR COMPONENT ---
const Sidebar = () => {
  const links = [
    { icon: Home, label: "Overview", active: true },
    { icon: Users, label: "Customers", active: false },
    { icon: BarChart2, label: "Analytics", active: false },
    { icon: Layers, label: "Integrations", active: false },
    { icon: CreditCard, label: "Billing", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <div className="w-64 h-screen bg-zinc-950 border-r border-white/10 flex flex-col p-4 fixed left-0 top-0 z-50 hidden md:flex">
      {/* Logo */}
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
          <Activity className="text-white w-5 h-5" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">Vault<span className="text-zinc-500">SaaS</span></span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1">
        {links.map((link, i) => (
          <button 
            key={i}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              link.active 
              ? "bg-zinc-900 text-white border border-white/5" 
              : "text-zinc-400 hover:text-white hover:bg-white/5"
            }`}
          >
            <link.icon size={18} />
            {link.label}
          </button>
        ))}
      </nav>

      {/* User Profile */}
      <div className="pt-4 border-t border-white/10 mt-auto">
        <div className="flex items-center gap-3 px-2">
          <img src="https://i.pravatar.cc/100?img=33" className="w-8 h-8 rounded-full border border-white/10" alt="User" />
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Alex Morgan</p>
            <p className="text-xs text-zinc-500">Pro Plan</p>
          </div>
          <Settings size={16} className="text-zinc-500 hover:text-white cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

// --- 2. HEADER COMPONENT ---
const Header = () => {
  return (
    <header className="h-16 border-b border-white/10 bg-zinc-950/50 backdrop-blur-xl sticky top-0 z-40 flex items-center justify-between px-6 md:px-8">
      {/* Breadcrumbs / Title */}
      <div className="flex items-center gap-2 text-sm text-zinc-400">
        <span className="hover:text-white cursor-pointer">Dashboard</span>
        <span>/</span>
        <span className="text-white font-medium">Overview</span>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input 
            type="text" 
            placeholder="Search..." 
            className="bg-zinc-900 border border-white/10 rounded-full pl-9 pr-4 py-1.5 text-sm text-white outline-none focus:border-indigo-500 w-64 transition-colors"
          />
        </div>
        <button className="relative p-2 text-zinc-400 hover:text-white transition-colors">
          <Bell size={20} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-indigo-500 rounded-full border-2 border-zinc-950"></span>
        </button>
        <button className="bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors">
          <Plus size={16} /> New Project
        </button>
      </div>
    </header>
  );
};

// --- 3. STAT CARD (Sparkline) ---
const StatCard = ({ title, value, trend, trendUp, data }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-zinc-900 border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-colors group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider">{title}</p>
          <h3 className="text-3xl font-bold text-white mt-1">{value}</h3>
        </div>
        <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${trendUp ? "bg-emerald-500/10 text-emerald-500" : "bg-red-500/10 text-red-500"}`}>
          {trendUp ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
          {trend}
        </span>
      </div>
      
      {/* Mini Sparkline SVG */}
      <div className="h-10 w-full overflow-hidden">
        <svg viewBox="0 0 100 20" className="w-full h-full overflow-visible" preserveAspectRatio="none">
          <motion.path
            d={data}
            fill="none"
            stroke={trendUp ? "#10b981" : "#ef4444"}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            transition={{ duration: 1.5 }}
          />
        </svg>
      </div>
    </motion.div>
  );
};

// --- 4. MAIN REVENUE CHART ---
const RevenueChart = () => {
  return (
    <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 col-span-1 lg:col-span-2">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-white font-bold text-lg">Revenue Growth</h3>
          <p className="text-zinc-500 text-sm">Monthly recurring revenue (MRR)</p>
        </div>
        <div className="flex gap-2">
          <button className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"><Filter size={16} /></button>
          <button className="p-2 bg-zinc-800 rounded-lg text-zinc-400 hover:text-white transition-colors"><Download size={16} /></button>
        </div>
      </div>

      {/* Simulated Chart Area */}
      <div className="h-64 w-full relative flex items-end justify-between gap-2">
        {/* Grid Lines */}
        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
           {[...Array(5)].map((_, i) => <div key={i} className="w-full h-px bg-white/5"></div>)}
        </div>
        
        {/* Bars */}
        {[35, 45, 30, 50, 60, 45, 70, 85, 65, 75, 90, 100].map((h, i) => (
           <motion.div 
             key={i}
             initial={{ height: 0 }}
             whileInView={{ height: `${h}%` }}
             transition={{ duration: 0.5, delay: i * 0.05 }}
             className="w-full bg-indigo-500/20 hover:bg-indigo-500/50 rounded-t-sm relative group cursor-pointer transition-colors border-t-2 border-indigo-500"
           >
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white text-black text-xs font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                 ${h * 120}
              </div>
           </motion.div>
        ))}
      </div>
      <div className="flex justify-between mt-4 text-xs text-zinc-500 font-mono">
         <span>JAN</span><span>FEB</span><span>MAR</span><span>APR</span><span>MAY</span><span>JUN</span><span>JUL</span><span>AUG</span><span>SEP</span><span>OCT</span><span>NOV</span><span>DEC</span>
      </div>
    </div>
  );
};

// --- 5. RECENT ACTIVITY LIST ---
const RecentActivity = () => {
  const activities = [
    { user: "Alice Smith", action: "subscribed to", target: "Pro Plan", time: "2m ago", img: "10" },
    { user: "Bob Jones", action: "deployed", target: "v2.4.0", time: "15m ago", img: "12" },
    { user: "Charlie Day", action: "commented on", target: "Ticket #402", time: "1h ago", img: "15" },
    { user: "Dana White", action: "invited", target: "2 teammates", time: "3h ago", img: "20" },
    { user: "Evan You", action: "created", target: "New Project", time: "5h ago", img: "25" },
  ];

  return (
    <div className="bg-zinc-900 border border-white/10 rounded-2xl p-6 h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-white font-bold text-lg">Recent Activity</h3>
        <button className="text-indigo-400 text-xs font-bold hover:text-indigo-300">View All</button>
      </div>
      
      <div className="space-y-6">
        {activities.map((item, i) => (
          <div key={i} className="flex gap-4">
            <div className="relative">
               <img src={`https://i.pravatar.cc/100?img=${item.img}`} className="w-10 h-10 rounded-full border border-white/10" alt="User" />
               <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-zinc-900 rounded-full flex items-center justify-center border border-zinc-800">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
               </div>
            </div>
            <div className="flex-1">
               <p className="text-sm text-zinc-300">
                  <span className="font-bold text-white">{item.user}</span> {item.action} <span className="text-indigo-400">{item.target}</span>
               </p>
               <p className="text-xs text-zinc-500 mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- 6. USER TABLE (Small) ---
const UsersTable = () => {
   const users = [
      { name: "Liam Nesson", email: "liam@taken.com", role: "Admin", status: "Active" },
      { name: "Sarah Connor", email: "sarah@skynet.net", role: "Editor", status: "Active" },
      { name: "John Wick", email: "john@continental.com", role: "Member", status: "Inactive" },
   ];

   return (
      <div className="bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden col-span-1 lg:col-span-3">
         <div className="p-6 border-b border-white/10 flex justify-between items-center">
            <h3 className="text-white font-bold text-lg">Team Members</h3>
            <button className="text-zinc-400 hover:text-white"><MoreHorizontal size={20} /></button>
         </div>
         <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-zinc-400">
               <thead className="bg-zinc-950/50 text-xs uppercase font-medium">
                  <tr>
                     <th className="px-6 py-4">User</th>
                     <th className="px-6 py-4">Role</th>
                     <th className="px-6 py-4">Status</th>
                     <th className="px-6 py-4 text-right">Action</th>
                  </tr>
               </thead>
               <tbody className="divide-y divide-white/5">
                  {users.map((u, i) => (
                     <tr key={i} className="hover:bg-white/5 transition-colors">
                        <td className="px-6 py-4 flex items-center gap-3">
                           <div className="w-8 h-8 rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center font-bold">{u.name[0]}</div>
                           <div>
                              <p className="text-white font-medium">{u.name}</p>
                              <p className="text-xs">{u.email}</p>
                           </div>
                        </td>
                        <td className="px-6 py-4">{u.role}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2 py-1 rounded-full text-xs font-bold ${u.status === "Active" ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-700/50 text-zinc-400"}`}>
                              {u.status}
                           </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                           <button className="text-zinc-500 hover:text-white font-medium text-xs">Edit</button>
                        </td>
                     </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
   );
};

// --- MAIN PAGE LAYOUT ---
const DashboardOne = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-zinc-300 font-sans selection:bg-indigo-500/30">
      <Sidebar />
      
      <div className="md:pl-64 flex flex-col min-h-screen">
        <Header />
        
        <main className="p-6 md:p-8 flex-1">
           {/* Top Stats Grid */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <StatCard 
                 title="Total Revenue" 
                 value="$45,231.89" 
                 trend="+20.1%" 
                 trendUp={true} 
                 data="M0,15 L20,10 L40,18 L60,5 L80,12 L100,2" 
              />
              <StatCard 
                 title="Active Users" 
                 value="2,345" 
                 trend="+15.2%" 
                 trendUp={true} 
                 data="M0,18 L20,15 L40,10 L60,12 L80,5 L100,8" 
              />
              <StatCard 
                 title="Bounce Rate" 
                 value="42.3%" 
                 trend="-4.5%" 
                 trendUp={false} 
                 data="M0,5 L20,8 L40,15 L60,10 L80,18 L100,12" 
              />
              <StatCard 
                 title="Active Sessions" 
                 value="573" 
                 trend="+8.4%" 
                 trendUp={true} 
                 data="M0,12 L20,18 L40,10 L60,15 L80,5 L100,8" 
              />
           </div>

           {/* Middle Section: Chart & Activity */}
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
              <RevenueChart />
              <RecentActivity />
           </div>

           {/* Bottom Section: Table */}
           <div className="grid grid-cols-1 gap-6">
              <UsersTable />
           </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardOne;