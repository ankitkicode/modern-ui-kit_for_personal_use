import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Cloud, Sun, Moon, Play, Pause, SkipForward, SkipBack, 
  Wifi, Bluetooth, Volume2, Battery, Calendar as CalIcon, 
  MoreHorizontal, Bell, Check, Clock, TrendingUp, DollarSign,
  HardDrive, Database, Cpu, LayoutTemplate,
   Globe
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <LayoutTemplate size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

// --- 1. WEATHER WIDGET ---
const WeatherWidget = () => {
  return (
    <div className="w-full h-40 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl p-6 text-white relative overflow-hidden group">
       <div className="flex justify-between items-start relative z-10">
          <div>
             <h4 className="font-bold text-lg">San Francisco</h4>
             <p className="text-blue-100 text-xs">Mostly Clear</p>
          </div>
          <div className="text-4xl font-bold">72°</div>
       </div>
       <div className="absolute -right-4 -bottom-4">
          <Sun size={100} className="text-yellow-300 opacity-80 animate-spin-slow" style={{ animationDuration: "20s" }} />
       </div>
       <div className="absolute bottom-6 left-6 flex gap-4 text-xs font-medium text-blue-100 relative z-10">
          <span>H: 78°</span>
          <span>L: 64°</span>
       </div>
       {/* Clouds */}
       <motion.div 
          animate={{ x: [0, 20, 0] }} 
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-12 right-12 text-white/40"
       >
          <Cloud size={40} fill="currentColor" />
       </motion.div>
    </div>
  );
};

// --- 2. MUSIC PLAYER (Mini) ---
const MusicPlayer = () => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="w-full bg-zinc-900 border border-white/10 rounded-3xl p-4 flex gap-4 items-center">
       <div className={`w-16 h-16 bg-zinc-800 rounded-xl overflow-hidden relative shrink-0 ${playing ? "animate-pulse" : ""}`}>
          <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=200" className="w-full h-full object-cover opacity-80" />
       </div>
       <div className="flex-1 min-w-0">
          <h4 className="text-white font-bold text-sm truncate">Midnight City</h4>
          <p className="text-zinc-500 text-xs truncate">M83 • Hurry Up, We're Dreaming</p>
          
          {/* Controls */}
          <div className="flex items-center gap-4 mt-2">
             <SkipBack size={16} className="text-zinc-400 hover:text-white cursor-pointer fill-current" />
             <button 
               onClick={() => setPlaying(!playing)}
               className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:scale-110 transition-transform"
             >
                {playing ? <Pause size={14} fill="black" /> : <Play size={14} fill="black" className="ml-0.5" />}
             </button>
             <SkipForward size={16} className="text-zinc-400 hover:text-white cursor-pointer fill-current" />
          </div>
       </div>
    </div>
  );
};

// --- 3. STORAGE METER ---
const StorageWidget = () => {
  return (
    <div className="w-full bg-zinc-900 border border-white/10 rounded-3xl p-6">
       <div className="flex justify-between items-center mb-6">
          <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl">
             <Database size={20} />
          </div>
          <MoreHorizontal size={16} className="text-zinc-500" />
       </div>
       <h4 className="text-2xl font-bold text-white mb-1">75.4 GB</h4>
       <p className="text-zinc-500 text-xs mb-4">Used of 128 GB</p>
       
       <div className="h-3 w-full bg-zinc-800 rounded-full overflow-hidden flex">
          <div className="h-full bg-indigo-500 w-[40%]"></div>
          <div className="h-full bg-purple-500 w-[15%]"></div>
          <div className="h-full bg-emerald-500 w-[10%]"></div>
       </div>
       <div className="flex justify-between mt-2 text-[10px] text-zinc-500 font-mono">
          <span>Documents</span>
          <span>Media</span>
          <span>System</span>
       </div>
    </div>
  );
};

// --- 4. TOGGLE SWITCHES (Control Center) ---
const ToggleRow = () => {
   const [wifi, setWifi] = useState(true);
   const [bt, setBt] = useState(true);

   return (
      <div className="flex gap-4">
         {/* Wifi */}
         <div 
            onClick={() => setWifi(!wifi)}
            className={`flex-1 h-32 rounded-3xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-300 ${wifi ? "bg-blue-600 text-white" : "bg-zinc-900 border border-white/10 text-zinc-500"}`}
         >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${wifi ? "bg-white/20" : "bg-zinc-800"}`}>
               <Wifi size={18} />
            </div>
            <div className="font-bold text-sm">Wi-Fi<br/><span className={`text-xs font-normal opacity-80`}>{wifi ? "Connected" : "Off"}</span></div>
         </div>

         {/* Bluetooth */}
         <div 
            onClick={() => setBt(!bt)}
            className={`flex-1 h-32 rounded-3xl p-4 flex flex-col justify-between cursor-pointer transition-all duration-300 ${bt ? "bg-blue-600 text-white" : "bg-zinc-900 border border-white/10 text-zinc-500"}`}
         >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${bt ? "bg-white/20" : "bg-zinc-800"}`}>
               <Bluetooth size={18} />
            </div>
            <div className="font-bold text-sm">Bluetooth<br/><span className={`text-xs font-normal opacity-80`}>{bt ? "On" : "Off"}</span></div>
         </div>
      </div>
   );
};

// --- 5. CALENDAR DATE (Mini) ---
const DateWidget = () => {
   const date = new Date();
   const day = date.toLocaleDateString('en-US', { weekday: 'long' });
   const num = date.getDate();
   
   return (
      <div className="w-32 h-32 bg-white rounded-3xl flex flex-col items-center justify-center text-black shadow-xl">
         <span className="text-red-500 font-bold text-xs uppercase tracking-widest">{day}</span>
         <span className="text-6xl font-black tracking-tighter -my-1">{num}</span>
         <div className="flex gap-1 mt-2">
            <div className="w-1 h-1 bg-zinc-300 rounded-full"></div>
            <div className="w-1 h-1 bg-black rounded-full"></div>
            <div className="w-1 h-1 bg-zinc-300 rounded-full"></div>
         </div>
      </div>
   );
};

// --- 6. SYSTEM SLIDERS (Volume/Brightness) ---
const Sliders = () => {
   return (
      <div className="flex gap-4 h-32">
         {/* Volume */}
         <div className="w-12 h-full bg-zinc-900 rounded-2xl border border-white/10 relative overflow-hidden group cursor-pointer">
            <div className="absolute bottom-0 left-0 right-0 h-[60%] bg-white group-hover:bg-zinc-200 transition-colors"></div>
            <div className="absolute bottom-4 left-0 right-0 flex justify-center mix-blend-difference text-white pointer-events-none">
               <Volume2 size={18} />
            </div>
         </div>
         {/* Brightness */}
         <div className="w-12 h-full bg-zinc-900 rounded-2xl border border-white/10 relative overflow-hidden group cursor-pointer">
            <div className="absolute bottom-0 left-0 right-0 h-[85%] bg-white group-hover:bg-zinc-200 transition-colors"></div>
            <div className="absolute bottom-4 left-0 right-0 flex justify-center mix-blend-difference text-white pointer-events-none">
               <Sun size={18} />
            </div>
         </div>
      </div>
   );
};

// --- 7. NOTIFICATION STACK ---
const NotificationWidget = () => {
   return (
      <div className="w-full bg-zinc-900 border border-white/10 rounded-3xl p-2 space-y-2">
         <div className="p-3 bg-zinc-800/50 rounded-2xl flex gap-3 items-center backdrop-blur-sm">
            <div className="w-10 h-10 bg-blue-500/20 text-blue-500 rounded-xl flex items-center justify-center shrink-0">
               <Bell size={18} />
            </div>
            <div className="flex-1 min-w-0">
               <h4 className="text-white text-xs font-bold">New Message</h4>
               <p className="text-zinc-500 text-[10px] truncate">Sarah: "Hey, are we still on for..."</p>
            </div>
            <span className="text-[10px] text-zinc-600">2m</span>
         </div>
         <div className="p-3 bg-zinc-800/50 rounded-2xl flex gap-3 items-center backdrop-blur-sm">
            <div className="w-10 h-10 bg-emerald-500/20 text-emerald-500 rounded-xl flex items-center justify-center shrink-0">
               <Check size={18} />
            </div>
            <div className="flex-1 min-w-0">
               <h4 className="text-white text-xs font-bold">Task Completed</h4>
               <p className="text-zinc-500 text-[10px] truncate">Update landing page assets</p>
            </div>
            <span className="text-[10px] text-zinc-600">1h</span>
         </div>
      </div>
   );
};

// --- 8. CREDIT CARD (Visual) ---
const CreditCardWidget = () => {
   return (
      <div className="w-full h-40 bg-gradient-to-br from-zinc-800 to-black rounded-3xl p-6 border border-white/10 relative overflow-hidden flex flex-col justify-between group cursor-pointer">
         {/* Noise Texture */}
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
         <div className="absolute -right-10 -top-10 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:bg-white/10 transition-colors"></div>
         
         <div className="relative z-10 flex justify-between items-start">
            <div className="w-10 h-6 bg-white/20 rounded-md backdrop-blur-sm border border-white/10"></div>
            <span className="text-xs font-mono text-zinc-500">DEBIT</span>
         </div>
         
         <div className="relative z-10">
            <p className="font-mono text-lg text-white tracking-widest mb-1">•••• 8842</p>
            <div className="flex justify-between items-end">
               <span className="text-xs text-zinc-400">ANKIT JATAV</span>
               <span className="text-xs text-zinc-400">12/28</span>
            </div>
         </div>
      </div>
   );
};

// --- 9. CLOCK (Digital) ---
const ClockWidget = () => {
   const [time, setTime] = useState(new Date());
   
   useEffect(() => {
      const timer = setInterval(() => setTime(new Date()), 1000);
      return () => clearInterval(timer);
   }, []);

   return (
      <div className="w-full bg-black border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center">
         <div className="flex items-end gap-2">
            <span className="text-4xl font-black text-white tracking-tighter">
               {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).replace(/\s[AP]M/, '')}
            </span>
            <span className="text-zinc-500 text-sm font-bold mb-1.5">
               {time.toLocaleTimeString([], { hour12: true }).slice(-2)}
            </span>
         </div>
         <p className="text-emerald-500 text-xs font-mono mt-2 flex items-center gap-1">
            <Globe size={10} /> Asia/Kolkata
         </p>
      </div>
   );
};

// --- 10. SYSTEM HEALTH ---
const SystemHealth = () => {
   return (
      <div className="w-full bg-zinc-900 border border-white/10 rounded-3xl p-5 space-y-4">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-zinc-800 rounded-lg"><Cpu size={16} className="text-zinc-400" /></div>
            <div className="flex-1">
               <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-400">CPU Load</span>
                  <span className="text-white font-bold">32%</span>
               </div>
               <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[32%]"></div>
               </div>
            </div>
         </div>
         <div className="flex items-center gap-3">
            <div className="p-2 bg-zinc-800 rounded-lg"><HardDrive size={16} className="text-zinc-400" /></div>
            <div className="flex-1">
               <div className="flex justify-between text-xs mb-1">
                  <span className="text-zinc-400">Memory</span>
                  <span className="text-white font-bold">64%</span>
               </div>
               <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-yellow-500 w-[64%]"></div>
               </div>
            </div>
         </div>
      </div>
   );
};

// --- 11. SPENDING GRAPH (Mini) ---
const SpendingGraph = () => {
   return (
      <div className="w-full bg-[#0a0a0a] border border-white/10 rounded-3xl p-5">
         <div className="flex justify-between items-start mb-6">
            <div>
               <p className="text-zinc-500 text-xs uppercase font-bold">Total Spent</p>
               <h4 className="text-2xl font-bold text-white">$1,240</h4>
            </div>
            <div className="p-2 bg-emerald-500/10 text-emerald-500 rounded-full">
               <TrendingUp size={16} />
            </div>
         </div>
         <div className="flex items-end gap-1 h-12">
            {[40, 65, 30, 80, 55, 90, 45].map((h, i) => (
               <div 
                  key={i} 
                  className={`flex-1 rounded-t-sm ${i === 5 ? "bg-emerald-500" : "bg-zinc-800 hover:bg-zinc-700"} transition-colors`}
                  style={{ height: `${h}%` }}
               ></div>
            ))}
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const WidgetsDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-indigo-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Widgets <span className="text-zinc-600">& Bento.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Interactive blocks for dashboards and grid layouts.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-min">
           {/* Row 1 */}
           <div className="lg:col-span-1"><WeatherWidget /></div>
           <div className="lg:col-span-2"><MusicPlayer /><div className="h-6"></div><ToggleRow /></div>
           <div className="lg:col-span-1 flex justify-center"><DateWidget /></div>

           {/* Row 2 */}
           <div className="lg:col-span-2"><StorageWidget /></div>
           <div className="lg:col-span-1"><Sliders /></div>
           <div className="lg:col-span-1"><ClockWidget /></div>

           {/* Row 3 */}
           <div className="lg:col-span-1"><SystemHealth /></div>
           <div className="lg:col-span-1"><SpendingGraph /></div>
           <div className="lg:col-span-1"><NotificationWidget /></div>
           <div className="lg:col-span-1"><CreditCardWidget /></div>
        </div>
      </div>
    </div>
  );
};

export default WidgetsDemo;