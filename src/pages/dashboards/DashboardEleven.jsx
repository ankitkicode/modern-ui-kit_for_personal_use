import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Activity, Heart, Moon, Flame, MapPin, 
  Settings, Calendar, User, ChevronRight, 
  Droplets, Footprints, Watch, ArrowUpRight,
  TrendingUp, Play, Trophy, Menu, X, Timer, Zap
} from "lucide-react";

// --- MOCK DATA ---
const weeklyActivity = [
  { day: "M", move: 80, exercise: 60, stand: 90 },
  { day: "T", move: 95, exercise: 80, stand: 100 },
  { day: "W", move: 70, exercise: 40, stand: 80 },
  { day: "T", move: 100, exercise: 90, stand: 100 },
  { day: "F", move: 85, exercise: 70, stand: 95 },
  { day: "S", move: 110, exercise: 100, stand: 100 },
  { day: "S", move: 60, exercise: 30, stand: 70 },
];

const heartRateData = [62, 64, 68, 75, 82, 98, 115, 124, 110, 95, 82, 74, 68, 65, 63, 62];

// --- GLOBAL ASSETS ---
const BackgroundNoise = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.04] mix-blend-overlay z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
);

// --- COMPONENTS ---

// 1. SIDEBAR (Responsive)
const Sidebar = ({ isOpen, onClose }) => {
  const content = (
    <div className="h-full flex flex-col items-center py-8 bg-[#0a0a0a] border-r border-white/5 w-20 lg:w-24">
      {/* Brand Icon */}
      <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-green-600 rounded-2xl flex items-center justify-center mb-10 shadow-[0_0_20px_rgba(16,185,129,0.4)]">
        <Activity size={24} className="text-black" />
      </div>
      
      <nav className="flex-1 flex flex-col gap-6 w-full px-4">
        <NavItem icon={Activity} active color="text-emerald-400" />
        <NavItem icon={Heart} color="text-rose-500" />
        <NavItem icon={Moon} color="text-indigo-400" />
        <NavItem icon={Flame} color="text-orange-500" />
        <NavItem icon={Trophy} color="text-yellow-400" />
      </nav>

      <div className="mt-auto flex flex-col gap-6 items-center w-full px-4">
        <button className="p-3 rounded-2xl hover:bg-white/5 text-zinc-500 hover:text-white transition-colors">
          <Settings size={22} />
        </button>
        <div className="w-10 h-10 rounded-full border-2 border-white/10 p-0.5 cursor-pointer hover:border-emerald-500 transition-colors">
           <img src="https://i.pravatar.cc/100?img=12" className="w-full h-full rounded-full" alt="User" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block fixed h-screen z-50">
        {content}
      </div>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={onClose} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }}
              className="fixed inset-y-0 left-0 z-50 lg:hidden"
            >
              {content}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const NavItem = ({ icon: Icon, active, color }) => (
  <button className={`w-full aspect-square rounded-2xl flex items-center justify-center transition-all relative group ${active ? "bg-white/5" : "hover:bg-white/5"}`}>
    <Icon size={24} className={`transition-colors ${active ? color : "text-zinc-600 group-hover:text-zinc-300"}`} />
    {active && <div className={`absolute right-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-l-full bg-current ${color}`}></div>}
  </button>
);

// 2. ACTIVITY RINGS HERO
const ActivityRings = () => {
  return (
    <div className="bg-[#0f0f0f] rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden flex flex-col justify-between h-96 group shadow-2xl">
      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-red-500/5 blur-[100px] rounded-full group-hover:bg-red-500/10 transition-colors duration-700"></div>
      
      <div className="flex justify-between items-start relative z-10">
        <div>
          <h2 className="text-3xl font-bold text-white mb-1">Activity</h2>
          <p className="text-zinc-500 text-sm font-medium">Today, Oct 24</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/5 flex items-center justify-center backdrop-blur-md">
          <ArrowUpRight size={20} className="text-emerald-400" />
        </div>
      </div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 flex items-center justify-center">
        <Ring radius={110} stroke={22} color="#f43f5e" percent={75} delay={0} glow />
        <Ring radius={82} stroke={22} color="#10b981" percent={90} delay={0.2} />
        <Ring radius={54} stroke={22} color="#3b82f6" percent={50} delay={0.4} />
      </div>

      <div className="grid grid-cols-3 gap-2 relative z-10">
        <StatLabel label="Move" value="450" target="/600" color="text-rose-500" />
        <StatLabel label="Exercise" value="45" target="/30" color="text-emerald-500" />
        <StatLabel label="Stand" value="6" target="/12" color="text-blue-500" />
      </div>
    </div>
  );
};

const Ring = ({ radius, stroke, color, percent, delay, glow }) => {
  const c = 2 * Math.PI * radius;
  return (
    <svg className="absolute -rotate-90 transform" width="260" height="260">
      {/* Track */}
      <circle cx="130" cy="130" r={radius} stroke={color} strokeWidth={stroke} fill="none" opacity="0.15" />
      
      {/* Progress */}
      <motion.circle 
        cx="130" cy="130" r={radius} stroke={color} strokeWidth={stroke} fill="none"
        strokeDasharray={c} initial={{ strokeDashoffset: c }} 
        animate={{ strokeDashoffset: c - (percent / 100) * c }}
        transition={{ duration: 1.5, delay, ease: "circOut" }}
        strokeLinecap="round"
        className={glow ? "drop-shadow-[0_0_10px_rgba(244,63,94,0.5)]" : ""}
      />
    </svg>
  );
};

const StatLabel = ({ label, value, target, color }) => (
  <div className="text-center bg-white/5 rounded-2xl py-2 backdrop-blur-sm border border-white/5">
    <p className={`text-[10px] font-bold uppercase tracking-widest mb-0.5 ${color}`}>{label}</p>
    <p className="text-white font-mono text-sm font-bold">{value}<span className="text-zinc-600 text-xs">{target}</span></p>
  </div>
);

// 3. HEART RATE ECG
const HeartRate = () => (
  <div className="bg-[#0f0f0f] rounded-[2.5rem] p-8 border border-white/5 relative overflow-hidden flex flex-col justify-between h-96 shadow-2xl">
    <div className="flex justify-between items-center mb-4 relative z-10">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.2)]">
          <Heart size={24} fill="currentColor" />
        </div>
        <div>
           <h3 className="text-white font-bold text-lg">Heart Rate</h3>
           <p className="text-zinc-500 text-xs">Live Monitoring</p>
        </div>
      </div>
      <div className="text-right">
         <span className="text-rose-500 font-mono font-bold text-3xl animate-pulse">82</span>
         <span className="text-zinc-500 text-sm ml-1 font-medium">BPM</span>
      </div>
    </div>

    {/* ECG Graph Visualization */}
    <div className="flex-1 flex items-end relative w-full gap-1">
      <div className="absolute inset-0 bg-gradient-to-t from-rose-500/10 to-transparent opacity-50"></div>
      
      {/* Grid Lines */}
      <div className="absolute inset-0 grid grid-cols-6 grid-rows-4 gap-6 opacity-10 pointer-events-none">
         {[...Array(30)].map((_, i) => <div key={i} className="border border-rose-500/30"></div>)}
      </div>

      <svg className="w-full h-full overflow-visible absolute bottom-0 left-0" preserveAspectRatio="none">
        <motion.path
          d={`M0,150 ${heartRateData.map((v, i) => `L${(i + 1) * (100 / heartRateData.length)}%,${180 - v}`).join(" ")}`}
          fill="none"
          stroke="#f43f5e"
          strokeWidth="3"
          strokeLinejoin="round"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 2, ease: "linear" }}
          className="drop-shadow-[0_0_8px_rgba(244,63,94,0.6)]"
        />
      </svg>
      
      {/* Scanner Line */}
      <motion.div 
         animate={{ left: ["0%", "100%"] }}
         transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
         className="absolute top-0 bottom-0 w-px bg-white/50 shadow-[0_0_10px_white]"
      />
    </div>

    <div className="flex justify-between mt-4 text-xs text-zinc-600 font-mono">
      <span>00:00</span>
      <span>Range: 58-124 BPM</span>
      <span>12:00</span>
    </div>
  </div>
);

// 4. MAP & RUN STATS
const RunCard = () => (
  <div className="bg-[#0f0f0f] rounded-[2rem] p-0 border border-white/5 relative overflow-hidden h-64 col-span-1 md:col-span-2 group shadow-2xl">
    {/* Map Image Background */}
    <img 
      src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=80" 
      className="absolute inset-0 w-full h-full object-cover opacity-30 grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" 
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
    
    {/* Path Overlay (Fake) */}
    <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-60">
       <path d="M100,200 Q200,100 300,150 T500,100" fill="none" stroke="#f97316" strokeWidth="4" strokeLinecap="round" strokeDasharray="10,10" />
    </svg>

    <div className="absolute top-6 left-6">
       <div className="bg-orange-500/20 backdrop-blur-md border border-orange-500/30 px-3 py-1.5 rounded-full flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></div>
          <span className="text-orange-500 text-xs font-bold uppercase tracking-wider">Morning Run</span>
       </div>
    </div>
    
    <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
      <div>
        <h3 className="text-4xl font-bold text-white font-mono tracking-tight">5.24 <span className="text-lg text-zinc-400 font-sans">km</span></h3>
        <p className="text-zinc-400 text-xs flex items-center gap-1 mt-1"><MapPin size={12} /> Central Park Loop</p>
      </div>
      <div className="flex gap-8 text-right">
        <div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Avg Pace</p>
          <p className="text-white font-mono font-bold text-xl">5'12"</p>
        </div>
        <div>
          <p className="text-[10px] text-zinc-500 uppercase tracking-wider font-bold">Time</p>
          <p className="text-white font-mono font-bold text-xl">28:10</p>
        </div>
        <button className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_20px_rgba(255,255,255,0.3)]">
          <Play size={20} fill="black" className="ml-1" />
        </button>
      </div>
    </div>
  </div>
);

// 5. SMALL METRIC CARDS
const MetricCard = ({ icon: Icon, label, value, sub, color, trend }) => (
  <div className="bg-[#0f0f0f] rounded-[2rem] p-6 border border-white/5 flex flex-col justify-between h-48 hover:bg-[#141414] transition-colors cursor-pointer group shadow-xl relative overflow-hidden">
    <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-white/5 to-transparent rounded-bl-[4rem] opacity-0 group-hover:opacity-100 transition-opacity"></div>
    
    <div className="flex justify-between items-start relative z-10">
      <div className={`w-12 h-12 rounded-2xl ${color.replace('text-', 'bg-')}/10 border border-white/5 flex items-center justify-center ${color}`}>
        <Icon size={24} />
      </div>
      {trend && (
         <div className="flex items-center gap-1 text-xs font-bold text-emerald-500 bg-emerald-500/10 px-2 py-1 rounded-full">
            <TrendingUp size={12} /> {trend}
         </div>
      )}
    </div>
    <div className="relative z-10">
      <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-1">{label}</p>
      <h3 className="text-3xl font-bold text-white tracking-tight">{value}</h3>
      <p className={`text-xs mt-2 font-medium flex items-center gap-1 opacity-80 ${color}`}>
         {sub}
      </p>
    </div>
  </div>
);

// 6. WEEKLY BAR CHART
const WeeklyChart = () => (
  <div className="bg-[#0f0f0f] rounded-[2rem] p-6 border border-white/5 h-64 flex flex-col shadow-xl">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-white font-bold text-lg">Weekly Trends</h3>
      <span className="text-xs font-bold bg-zinc-800 text-zinc-400 px-3 py-1 rounded-full">Last 7 Days</span>
    </div>
    <div className="flex-1 flex items-end justify-between gap-3 px-2">
      {weeklyActivity.map((day, i) => (
        <div key={i} className="flex-1 flex flex-col justify-end gap-1 group cursor-pointer">
          {/* Tooltip hint */}
          <div className="w-full bg-blue-500/20 rounded-t-sm h-full relative overflow-hidden">
             <motion.div initial={{ height: 0 }} whileInView={{ height: `${day.stand}%` }} className="absolute bottom-0 w-full bg-blue-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="w-full bg-emerald-500/20 rounded-t-sm h-full relative overflow-hidden">
             <motion.div initial={{ height: 0 }} whileInView={{ height: `${day.exercise}%` }} className="absolute bottom-0 w-full bg-emerald-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="w-full bg-rose-500/20 rounded-t-sm h-full relative overflow-hidden">
             <motion.div initial={{ height: 0 }} whileInView={{ height: `${day.move}%` }} className="absolute bottom-0 w-full bg-rose-500 rounded-t-sm opacity-80 group-hover:opacity-100 transition-opacity" />
          </div>
          <p className="text-center text-[10px] text-zinc-600 font-bold mt-2 group-hover:text-white transition-colors">{day.day}</p>
        </div>
      ))}
    </div>
  </div>
);

// --- MAIN PAGE ---
const DashboardEleven = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-emerald-500/30 overflow-x-hidden relative">
      <BackgroundNoise />
      
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className="lg:pl-28 p-4 md:p-8 max-w-[1600px] mx-auto w-full relative z-10">
        {/* Header */}
        <header className="flex justify-between items-end mb-10 mt-4 lg:mt-0">
          <div className="flex items-center gap-4">
             <button onClick={() => setIsSidebarOpen(true)} className="lg:hidden p-2 bg-zinc-900 rounded-xl text-zinc-400">
                <Menu size={24} />
             </button>
             <div>
               <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-2">My Health</h1>
               <p className="text-zinc-500 font-medium">Thursday, October 24</p>
             </div>
          </div>
          
          <div className="hidden md:flex items-center gap-6">
             <div className="text-right">
               <p className="text-3xl font-mono font-bold text-white">2,450</p>
               <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">KCAL Burned</p>
             </div>
             <div className="h-10 w-px bg-white/10"></div>
             <div className="text-right">
               <p className="text-3xl font-mono font-bold text-white">8h 12m</p>
               <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Total Active</p>
             </div>
          </div>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 pb-20">
          
          {/* Row 1 */}
          <div className="xl:col-span-2">
            <ActivityRings />
          </div>
          <div className="xl:col-span-2">
            <HeartRate />
          </div>

          {/* Row 2 */}
          <div className="xl:col-span-2">
             <RunCard />
          </div>
          <MetricCard icon={Moon} label="Sleep Duration" value="7h 42m" sub="Deep: 2h 10m (28%)" color="text-indigo-400" trend="+12%" />
          <MetricCard icon={Droplets} label="Hydration" value="1,250 ml" sub="Target: 2,500 ml" color="text-cyan-400" />

          {/* Row 3 */}
          <MetricCard icon={Footprints} label="Daily Steps" value="8,432" sub="4.2 km distance" color="text-orange-500" />
          <div className="xl:col-span-2">
             <WeeklyChart />
          </div>
          <MetricCard icon={Timer} label="Stand Time" value="9/12 hr" sub="Idle for 45m today" color="text-blue-500" />

        </div>
      </main>
    </div>
  );
};

export default DashboardEleven;