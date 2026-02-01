import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Terminal, Cpu, Server, Activity, Globe, AlertTriangle, 
  CheckCircle, Clock, Shield, Search, Command, RefreshCw,
  HardDrive, Wifi, Power, Zap, Lock, Database, ChevronRight
} from "lucide-react";

// --- GLOBAL STYLES & ASSETS ---
const Scanlines = () => (
  <div className="absolute inset-0 pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
);

// --- MOCK DATA ---
const servers = [
  { id: "SVR-01", region: "US-East", load: 45, temp: 62, status: "active" },
  { id: "SVR-02", region: "US-West", load: 78, temp: 75, status: "active" },
  { id: "SVR-03", region: "EU-Cent", load: 92, temp: 88, status: "warning" },
  { id: "SVR-04", region: "AP-South", load: 12, temp: 45, status: "idle" },
];

const logs = [
  { time: "10:42:01", type: "SYS", msg: "Health check passed [US-EAST]" },
  { time: "10:42:05", type: "NET", msg: "High latency detected > 200ms" },
  { time: "10:42:12", type: "SEC", msg: "Firewall blocked IP 192.168.x.x" },
  { time: "10:42:45", type: "DB",  msg: "Auto-scaling triggered: +2 Nodes" },
];

// --- COMPONENTS ---

// 1. HUD PANEL WRAPPER
const Panel = ({ children, className = "", title, icon: Icon }) => (
  <div className={`relative bg-[#080808]/80 backdrop-blur-sm border border-white/10 overflow-hidden flex flex-col group ${className}`}>
    {/* Tech Corners */}
    <div className="absolute top-0 left-0 w-2 h-2 border-l border-t border-emerald-500/50"></div>
    <div className="absolute top-0 right-0 w-2 h-2 border-r border-t border-emerald-500/50"></div>
    <div className="absolute bottom-0 left-0 w-2 h-2 border-l border-b border-emerald-500/50"></div>
    <div className="absolute bottom-0 right-0 w-2 h-2 border-r border-b border-emerald-500/50"></div>
    
    {/* Header */}
    {title && (
      <div className="h-10 border-b border-white/5 flex items-center px-4 justify-between bg-white/5">
        <div className="flex items-center gap-2 text-emerald-500">
          {Icon && <Icon size={14} />}
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] font-bold">{title}</span>
        </div>
        <div className="flex gap-1">
           <div className="w-1 h-1 bg-emerald-500 rounded-full animate-pulse"></div>
           <div className="w-1 h-1 bg-emerald-500/30 rounded-full"></div>
           <div className="w-1 h-1 bg-emerald-500/30 rounded-full"></div>
        </div>
      </div>
    )}
    
    <div className="p-4 flex-1 relative z-10">{children}</div>
  </div>
);

// 2. RADIAL PROGRESS GAUGE
const HUDGauge = ({ label, value, color = "text-emerald-500", suffix = "%" }) => {
  const circumference = 2 * Math.PI * 40;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center relative">
      <div className="relative w-32 h-32 flex items-center justify-center">
        {/* Outer Ring */}
        <svg className="w-full h-full -rotate-90 transform">
          <circle cx="64" cy="64" r="40" stroke="currentColor" strokeWidth="6" fill="none" className="text-white/5" />
          <motion.circle 
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, ease: "circOut" }}
            cx="64" cy="64" r="40" stroke="currentColor" strokeWidth="6" fill="none" 
            strokeDasharray={circumference} 
            strokeLinecap="butt"
            className={color}
          />
        </svg>
        
        {/* Inner Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
           <span className={`text-2xl font-mono font-bold ${color} drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]`}>
              {value}<span className="text-xs">{suffix}</span>
           </span>
        </div>
      </div>
      <span className="text-[10px] text-zinc-500 font-mono uppercase tracking-widest mt-2">{label}</span>
    </div>
  );
};

// 3. SERVER RACK VISUALIZER
const ServerRack = () => (
  <div className="space-y-3">
     {servers.map((server, i) => (
        <div key={i} className="flex items-center justify-between bg-black border border-white/10 p-3 hover:border-emerald-500/30 transition-colors group">
           <div className="flex items-center gap-4">
              {/* Status LED */}
              <div className="relative">
                 <div className={`w-2 h-2 rounded-full ${server.status === 'warning' ? 'bg-amber-500' : 'bg-emerald-500'} animate-pulse`}></div>
                 {server.status === 'active' && <div className="absolute inset-0 bg-emerald-500 blur-sm"></div>}
              </div>
              
              <div>
                 <div className="flex items-center gap-2">
                    <Server size={14} className="text-zinc-600 group-hover:text-emerald-500 transition-colors" />
                    <span className="font-mono text-xs font-bold text-zinc-300">{server.id}</span>
                 </div>
                 <span className="text-[10px] text-zinc-600 uppercase">{server.region}</span>
              </div>
           </div>

           {/* Mini Bars */}
           <div className="flex gap-4 items-center">
              <div className="text-right">
                 <div className="text-[9px] text-zinc-500 uppercase">Load</div>
                 <div className="w-16 h-1 bg-zinc-800 mt-1">
                    <motion.div 
                       initial={{ width: 0 }} animate={{ width: `${server.load}%` }} 
                       className={`h-full ${server.load > 90 ? 'bg-red-500' : 'bg-emerald-500'}`} 
                    />
                 </div>
              </div>
              <div className="text-right">
                 <div className="text-[9px] text-zinc-500 uppercase">Temp</div>
                 <span className="font-mono text-xs text-zinc-300">{server.temp}°C</span>
              </div>
           </div>
        </div>
     ))}
  </div>
);

// 4. NETWORK FREQUENCY GRAPH
const NetworkVisualizer = () => {
   return (
      <div className="h-full flex flex-col justify-end">
         <div className="flex items-end justify-between gap-1 h-32 w-full">
            {[...Array(30)].map((_, i) => {
               const h = Math.random() * 80 + 20;
               return (
                  <motion.div 
                     key={i}
                     animate={{ height: [`${h}%`, `${Math.random() * 80 + 20}%`] }}
                     transition={{ duration: 0.4, repeat: Infinity, repeatType: "mirror", delay: i * 0.05 }}
                     className="w-full bg-emerald-500/20 border-t border-emerald-500"
                  />
               )
            })}
         </div>
         <div className="flex justify-between mt-2 text-[9px] font-mono text-zinc-600 uppercase">
            <span>00:00</span>
            <span>12:00</span>
            <span>24:00</span>
         </div>
      </div>
   );
};

// 5. TERMINAL LOG
const TerminalWindow = () => (
   <div className="font-mono text-xs h-full flex flex-col">
      <div className="flex-1 overflow-y-auto space-y-1.5 scrollbar-none">
         {logs.map((log, i) => (
            <div key={i} className="flex gap-3 text-zinc-400 border-l-2 border-transparent hover:border-emerald-500 pl-2 transition-all">
               <span className="text-zinc-600 select-none">{log.time}</span>
               <span className={`font-bold ${log.type === 'ERR' ? 'text-red-500' : log.type === 'NET' ? 'text-blue-400' : 'text-emerald-500'}`}>
                  {log.type}
               </span>
               <span className="text-zinc-300">{log.msg}</span>
            </div>
         ))}
         <motion.div 
            animate={{ opacity: [0, 1, 0] }} 
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-emerald-500"
         >
            _
         </motion.div>
      </div>
   </div>
);

// --- SIDEBAR ---
const Sidebar = () => (
   <div className="w-20 lg:w-64 bg-black border-r border-white/5 flex flex-col z-40">
      <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-white/5">
         <div className="w-8 h-8 bg-emerald-500 text-black flex items-center justify-center font-bold font-mono rounded">
            _S
         </div>
         <span className="ml-3 font-mono font-bold text-white hidden lg:block tracking-widest">SYS.ADMIN</span>
      </div>
      
      <nav className="flex-1 py-6 space-y-2 px-2">
         {[
            { icon: Activity, label: "Dashboard", active: true },
            { icon: Server, label: "Instances" },
            { icon: Globe, label: "Network" },
            { icon: Database, label: "Storage" },
            { icon: Lock, label: "Security" },
         ].map((item, i) => (
            <button key={i} className={`w-full flex items-center justify-center lg:justify-start gap-3 px-3 py-3 rounded border border-transparent transition-all group ${item.active ? "bg-emerald-500/10 border-emerald-500/50 text-emerald-400" : "hover:bg-white/5 text-zinc-500 hover:text-zinc-300"}`}>
               <item.icon size={18} />
               <span className="font-mono text-xs hidden lg:block uppercase tracking-wider">{item.label}</span>
               {item.active && <ChevronRight size={14} className="ml-auto hidden lg:block opacity-50" />}
            </button>
         ))}
      </nav>

      <div className="p-4 border-t border-white/5">
         <div className="bg-zinc-900 border border-white/10 p-3 rounded flex items-center gap-3">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
            <div className="hidden lg:block">
               <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Status</div>
               <div className="text-xs text-white font-mono">ONLINE</div>
            </div>
         </div>
      </div>
   </div>
);

// --- MAIN LAYOUT ---
const DashboardSix = () => {
  return (
    <div className="min-h-screen bg-[#020202] text-zinc-300 font-sans selection:bg-emerald-500/30 flex overflow-hidden">
      <Scanlines />
      <Sidebar />
      
      <div className="flex-1 flex flex-col min-w-0 z-10">
         {/* Top Bar */}
         <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/50 backdrop-blur">
            <div className="flex items-center gap-4">
               <span className="text-xs font-mono text-zinc-500 uppercase">Connected to:</span>
               <div className="flex items-center gap-2 px-3 py-1 bg-emerald-900/20 border border-emerald-500/30 rounded text-emerald-400 font-mono text-xs">
                  <Globe size={12} /> US-EAST-1 (N. Virginia)
               </div>
            </div>
            <div className="flex items-center gap-4">
               <div className="h-8 px-4 bg-zinc-900 border border-white/10 rounded flex items-center gap-2 text-zinc-500 text-xs font-mono">
                  <Search size={12} />
                  <span>SEARCH_LOGS...</span>
                  <span className="ml-4 border border-zinc-700 px-1 rounded text-[9px]">⌘K</span>
               </div>
               <button className="w-8 h-8 flex items-center justify-center border border-white/10 rounded hover:bg-white/5 text-zinc-400">
                  <RefreshCw size={14} />
               </button>
            </div>
         </header>

         {/* Main Grid */}
         <main className="p-6 grid grid-cols-12 gap-6 overflow-y-auto">
            
            {/* Row 1: Key Metrics */}
            <div className="col-span-12 lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4">
               <Panel className="col-span-1" title="CPU_LOAD" icon={Cpu}>
                  <HUDGauge label="Core 0-16" value={42} />
               </Panel>
               <Panel className="col-span-1" title="MEMORY" icon={HardDrive}>
                  <HUDGauge label="64GB DDR5" value={68} color="text-blue-500" />
               </Panel>
               <Panel className="col-span-1" title="UPTIME" icon={Clock}>
                  <HUDGauge label="99.999%" value={99} color="text-purple-500" suffix="" />
               </Panel>
               <Panel className="col-span-1" title="NET_IO" icon={Wifi}>
                  <HUDGauge label="10GB/s" value={24} color="text-orange-500" />
               </Panel>
            </div>

            {/* Row 1 Right: Security Status */}
            <div className="col-span-12 lg:col-span-4">
               <Panel className="h-full" title="SECURITY_SHIELD" icon={Shield}>
                  <div className="flex flex-col items-center justify-center h-full text-center">
                     <div className="relative w-24 h-24 flex items-center justify-center mb-4">
                        <div className="absolute inset-0 border-4 border-emerald-900 rounded-full"></div>
                        <div className="absolute inset-0 border-t-4 border-emerald-500 rounded-full animate-spin"></div>
                        <Shield size={32} className="text-emerald-500" />
                     </div>
                     <h3 className="text-white font-mono text-lg font-bold">SYSTEM SECURE</h3>
                     <p className="text-xs text-zinc-500 mt-1">0 Threats Detected • Firewall Active</p>
                  </div>
               </Panel>
            </div>

            {/* Row 2: Charts & Logs */}
            <div className="col-span-12 lg:col-span-8 grid grid-cols-1 gap-6">
               <Panel className="h-64" title="NETWORK_TRAFFIC_ANALYZER" icon={Activity}>
                  <NetworkVisualizer />
               </Panel>
               <Panel className="h-64" title="SYSTEM_CONSOLE_LOG" icon={Terminal}>
                  <TerminalWindow />
               </Panel>
            </div>

            {/* Row 2 Right: Server Racks */}
            <div className="col-span-12 lg:col-span-4">
               <Panel className="h-full" title="ACTIVE_NODES" icon={Server}>
                  <ServerRack />
                  <button className="w-full mt-4 py-2 border border-dashed border-zinc-700 text-zinc-500 font-mono text-xs hover:border-emerald-500/50 hover:text-emerald-500 transition-colors uppercase tracking-wider">
                     + Deploy New Node
                  </button>
               </Panel>
            </div>

         </main>
      </div>
    </div>
  );
};

export default DashboardSix;