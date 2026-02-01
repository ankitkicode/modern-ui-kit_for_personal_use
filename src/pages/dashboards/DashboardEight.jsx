import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Thermometer, Lightbulb, Video, Zap, 
  Settings, Fan, Droplets, Lock, Music, 
  Sun, CloudRain, Power, Plus, MoreVertical,
  ChevronRight, Moon, Shield, Utensils, BedDouble, 
  Briefcase, Car, PlayCircle, Clock, MapPin, 
  Wifi, Battery, Smartphone, Tv
} from "lucide-react";

// --- MOCK DATA ---
const rooms = [
  { id: "living", name: "Living Room", icon: Home },
  { id: "kitchen", name: "Kitchen", icon: Utensils },
  { id: "bedroom", name: "Bedroom", icon: BedDouble },
  { id: "office", name: "Office", icon: Briefcase },
  { id: "garage", name: "Garage", icon: Car },
];

const devices = [
  { id: 1, name: "Main Lights", type: "light", isOn: true, brightness: 80, color: "bg-yellow-500", icon: Lightbulb },
  { id: 2, name: "Mood Strip", type: "light", isOn: false, brightness: 40, color: "bg-purple-500", icon: Lightbulb },
  { id: 3, name: "Smart TV", type: "media", isOn: true, status: "Netflix", color: "bg-blue-500", icon: Tv },
  { id: 4, name: "Air Purifier", type: "fan", isOn: true, speed: "Auto", color: "bg-emerald-500", icon: Fan },
];

const scenes = [
  { name: "Morning", icon: Sun, color: "from-orange-400 to-yellow-400" },
  { name: "Cinema", icon: PlayCircle, color: "from-indigo-600 to-purple-600" },
  { name: "Away", icon: Shield, color: "from-emerald-500 to-teal-500" },
  { name: "Sleep", icon: Moon, color: "from-blue-700 to-indigo-900" },
];

const energyData = [40, 65, 30, 80, 55, 90, 45]; // Weekly usage mock

// --- COMPONENTS ---

// 1. SIDEBAR (Responsive)
const Sidebar = ({ activeRoom, setActiveRoom }) => (
  <div className="w-full lg:w-72 bg-[#1c1c1e] lg:m-4 lg:rounded-[2rem] flex flex-col border-b lg:border border-white/5 shadow-2xl relative z-20 shrink-0">
    {/* Profile Header */}
    <div className="p-6 lg:p-8 flex items-center justify-between lg:justify-start gap-4">
      <div className="flex items-center gap-4">
        <div className="relative">
           <img src="https://i.pravatar.cc/100?img=60" className="w-12 h-12 rounded-full border-2 border-white/10" alt="Profile" />
           <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-[#1c1c1e] rounded-full"></div>
        </div>
        <div>
          <h3 className="text-white font-bold leading-tight">Alex's Home</h3>
          <p className="text-zinc-500 text-xs">Owner • 3 Guests</p>
        </div>
      </div>
      <button className="lg:hidden p-2 bg-[#2c2c2e] rounded-full"><Settings size={20} /></button>
    </div>

    {/* Rooms Navigation */}
    <div className="flex-1 w-full px-4 overflow-x-auto lg:overflow-visible flex lg:flex-col gap-2 scrollbar-hide pb-4 lg:pb-0">
      <p className="hidden lg:block text-zinc-500 text-xs font-bold uppercase tracking-widest px-4 mb-4">Rooms</p>
      {rooms.map((room) => (
        <button 
          key={room.id}
          onClick={() => setActiveRoom(room.id)}
          className={`flex-shrink-0 lg:w-full p-3 lg:px-4 rounded-2xl flex items-center gap-3 transition-all duration-300 ${activeRoom === room.id ? "bg-white text-black shadow-lg shadow-white/10 scale-105 lg:scale-100" : "text-zinc-400 bg-[#2c2c2e] lg:bg-transparent hover:bg-white/5 hover:text-white"}`}
        >
          <room.icon size={20} />
          <span className="font-medium text-sm whitespace-nowrap">{room.name}</span>
          {activeRoom === room.id && <ChevronRight size={16} className="ml-auto hidden lg:block" />}
        </button>
      ))}
    </div>

    {/* Bottom Stats (Desktop Only) */}
    <div className="px-6 py-6 w-full space-y-4 hidden lg:block mt-auto border-t border-white/5">
       <div className="flex justify-between items-center text-sm text-zinc-400">
          <span className="flex items-center gap-2"><Wifi size={16} /> Network</span>
          <span className="text-emerald-500 font-bold">Excellent</span>
       </div>
       <div className="flex justify-between items-center text-sm text-zinc-400">
          <span className="flex items-center gap-2"><Battery size={16} /> Hub Power</span>
          <span className="text-white font-bold">98%</span>
       </div>
    </div>
  </div>
);

// 2. THERMOSTAT DIAL (Interactive)
const Thermostat = () => {
  const [temp, setTemp] = useState(72);
  const percentage = (temp - 60) / (90 - 60); // range 60-90

  return (
    <div className="bg-[#1c1c1e] rounded-[2.5rem] p-6 lg:p-8 relative overflow-hidden flex flex-col items-center justify-between h-[380px] border border-white/5 shadow-2xl group">
      <div className="w-full flex justify-between items-center text-zinc-400 z-10">
        <span className="text-sm font-medium flex items-center gap-2"><Thermometer size={16} /> Climate</span>
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
      </div>

      {/* Interactive Dial */}
      <div className="relative w-56 h-56 flex items-center justify-center my-4">
        {/* Glow */}
        <div className="absolute inset-0 bg-orange-500/10 blur-[50px] rounded-full group-hover:bg-orange-500/20 transition-all duration-500"></div>
        
        {/* SVG Ring */}
        <svg className="w-full h-full -rotate-90">
          <circle cx="112" cy="112" r="90" stroke="#2c2c2e" strokeWidth="16" fill="none" />
          <motion.circle 
            cx="112" cy="112" r="90" stroke="url(#tempGradient)" strokeWidth="16" fill="none" 
            strokeDasharray={2 * Math.PI * 90} 
            animate={{ strokeDashoffset: 2 * Math.PI * 90 * (1 - percentage) }}
            strokeLinecap="round"
            className="drop-shadow-[0_0_10px_rgba(249,115,22,0.3)]"
          />
          <defs>
            <linearGradient id="tempGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center UI */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-5xl font-bold text-white tracking-tighter">{temp}°</span>
          <span className="text-zinc-500 text-xs mt-1 font-medium tracking-wide">HEATING</span>
        </div>

        {/* Floating Controls */}
        <button onClick={() => setTemp(Math.max(60, temp - 1))} className="absolute left-0 w-12 h-12 bg-[#2c2c2e] hover:bg-white hover:text-black rounded-full flex items-center justify-center text-xl transition-colors shadow-lg">-</button>
        <button onClick={() => setTemp(Math.min(90, temp + 1))} className="absolute right-0 w-12 h-12 bg-[#2c2c2e] hover:bg-white hover:text-black rounded-full flex items-center justify-center text-xl transition-colors shadow-lg">+</button>
      </div>

      <div className="flex w-full justify-between px-4">
         <div className="text-center">
            <span className="block text-zinc-500 text-[10px] uppercase font-bold">Humidity</span>
            <span className="text-blue-400 font-bold">45%</span>
         </div>
         <div className="text-center">
            <span className="block text-zinc-500 text-[10px] uppercase font-bold">Energy</span>
            <span className="text-yellow-400 font-bold">1.2kW</span>
         </div>
      </div>
    </div>
  );
};

// 3. DEVICE CARD GRID
const DeviceGrid = () => (
   <div className="grid grid-cols-2 gap-4">
      {devices.map((device) => {
         const [isOn, setIsOn] = useState(device.isOn);
         const Icon = device.icon;
         
         return (
            <div 
               key={device.id}
               onClick={() => setIsOn(!isOn)}
               className={`p-4 lg:p-5 rounded-3xl transition-all duration-300 relative overflow-hidden group cursor-pointer flex flex-col justify-between h-36 lg:h-40 ${isOn ? "bg-white text-black shadow-lg" : "bg-[#1c1c1e] text-white border border-white/5"}`}
            >
               <div className="flex justify-between items-start">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isOn ? `${device.color} text-white` : "bg-[#2c2c2e] text-zinc-400"}`}>
                     <Icon size={20} className={device.id === 4 && isOn ? "animate-spin-slow" : ""} />
                  </div>
                  <div className={`w-10 h-6 rounded-full p-1 transition-colors flex items-center ${isOn ? "bg-black/10" : "bg-[#2c2c2e]"}`}>
                     <motion.div 
                        animate={{ x: isOn ? 16 : 0 }} 
                        className={`w-4 h-4 rounded-full shadow-md ${isOn ? "bg-white" : "bg-zinc-500"}`}
                     />
                  </div>
               </div>
               <div>
                  <h4 className="font-bold text-sm lg:text-base leading-tight">{device.name}</h4>
                  <p className={`text-xs mt-1 font-medium ${isOn ? "text-black/60" : "text-zinc-500"}`}>
                     {isOn ? "On" : "Off"} • {device.brightness ? `${device.brightness}%` : device.status || device.speed}
                  </p>
               </div>
            </div>
         )
      })}
   </div>
);

// 4. ENERGY HISTORY (New Section)
const EnergyChart = () => (
   <div className="bg-[#1c1c1e] rounded-3xl p-6 border border-white/5">
      <div className="flex justify-between items-center mb-6">
         <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-500/20 rounded-xl flex items-center justify-center text-yellow-500"><Zap size={20} /></div>
            <div>
               <h3 className="text-white font-bold text-sm">Energy</h3>
               <p className="text-zinc-500 text-xs">24.5 kWh today</p>
            </div>
         </div>
         <span className="text-emerald-500 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">-12%</span>
      </div>
      <div className="h-24 flex items-end justify-between gap-2">
         {energyData.map((h, i) => (
            <div key={i} className="w-full bg-[#2c2c2e] rounded-t-lg relative group">
               <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="absolute bottom-0 w-full bg-yellow-500 rounded-t-lg opacity-80 group-hover:opacity-100 transition-opacity"
               />
            </div>
         ))}
      </div>
      <div className="flex justify-between mt-2 text-[10px] text-zinc-500 font-bold uppercase">
         <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
      </div>
   </div>
);

// 5. SECURITY & AUTOMATIONS (New Section)
const SecurityAndStatus = () => (
   <div className="space-y-4">
      {/* Camera Feed */}
      <div className="bg-[#1c1c1e] rounded-[2.5rem] p-0 border border-white/5 relative overflow-hidden group h-48 lg:h-56">
         <div className="absolute top-4 left-4 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-xs text-white font-bold tracking-wide">LIVE • Front Door</span>
         </div>
         <img src="https://images.unsplash.com/photo-1558036117-15db5275252b?w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity scale-110" alt="Cam" />
         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="w-12 h-12 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors"><Video size={24} /></button>
         </div>
      </div>

      {/* Family Status */}
      <div className="bg-[#1c1c1e] rounded-3xl p-5 border border-white/5">
         <h4 className="text-zinc-400 text-xs font-bold uppercase tracking-wider mb-4">Family Status</h4>
         <div className="space-y-3">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold">A</div>
                  <span className="text-sm font-medium">Alex</span>
               </div>
               <div className="flex items-center gap-1 text-xs text-zinc-500"><Home size={12} /> At Home</div>
            </div>
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-pink-500 flex items-center justify-center text-xs font-bold">S</div>
                  <span className="text-sm font-medium">Sarah</span>
               </div>
               <div className="flex items-center gap-1 text-xs text-zinc-500"><MapPin size={12} /> 12km Away</div>
            </div>
         </div>
      </div>
   </div>
);

// 6. AUTOMATIONS LIST (New Section)
const Automations = () => (
   <div className="bg-[#1c1c1e] rounded-3xl p-5 border border-white/5">
      <div className="flex justify-between items-center mb-4">
         <h4 className="text-white font-bold text-sm">Automations</h4>
         <Plus size={16} className="text-zinc-500 hover:text-white cursor-pointer" />
      </div>
      <div className="space-y-3">
         {[{ time: "07:00 AM", name: "Wake Up", active: true }, { time: "10:30 PM", name: "Goodnight", active: true }, { time: "Sunset", name: "Porch Lights", active: false }].map((item, i) => (
            <div key={i} className="flex items-center justify-between p-3 bg-[#2c2c2e] rounded-xl">
               <div className="flex items-center gap-3">
                  <Clock size={16} className="text-zinc-400" />
                  <div>
                     <p className="text-xs font-bold text-white">{item.name}</p>
                     <p className="text-[10px] text-zinc-500">{item.time}</p>
                  </div>
               </div>
               <div className={`w-8 h-4 rounded-full p-0.5 transition-colors ${item.active ? "bg-green-500" : "bg-zinc-600"}`}>
                  <div className={`w-3 h-3 bg-white rounded-full shadow transition-transform ${item.active ? "translate-x-4" : "translate-x-0"}`}></div>
               </div>
            </div>
         ))}
      </div>
   </div>
);

// --- MAIN PAGE ---
const DashboardEight = () => {
  const [activeRoom, setActiveRoom] = useState("living");

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-orange-500/30 flex flex-col lg:flex-row overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-orange-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <Sidebar activeRoom={activeRoom} setActiveRoom={setActiveRoom} />
      
      <main className="flex-1 p-4 lg:p-8 overflow-y-auto h-screen relative z-10 scrollbar-thin scrollbar-thumb-zinc-800">
        
        {/* Mobile Header Title */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pl-1">
          <div>
            <h1 className="text-3xl lg:text-4xl font-bold tracking-tight">{rooms.find(r => r.id === activeRoom)?.name}</h1>
            <p className="text-zinc-500 text-sm mt-1 flex items-center gap-2">
               <span className="w-2 h-2 bg-green-500 rounded-full"></span> 4 Devices Active • 72°F
            </p>
          </div>
          <div className="flex items-center gap-3 mt-4 md:mt-0">
             <div className="px-4 py-2 bg-[#1c1c1e] rounded-full border border-white/5 text-xs font-bold text-zinc-400 flex items-center gap-2">
                <Sun size={14} className="text-yellow-500" /> Sunny, 64°F
             </div>
             <button className="w-10 h-10 rounded-full bg-[#1c1c1e] border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-colors"><Plus size={20} /></button>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column (Controls) */}
          <div className="lg:col-span-8 space-y-6">
             {/* Scene Selectors */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               {scenes.map((scene, i) => (
                 <div key={i} className={`h-24 rounded-3xl bg-gradient-to-br ${scene.color} p-4 flex flex-col justify-between cursor-pointer hover:scale-[1.02] active:scale-95 transition-transform shadow-lg relative overflow-hidden`}>
                   <div className="bg-white/20 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm text-white relative z-10">
                     <scene.icon size={16} />
                   </div>
                   <span className="text-white font-bold text-sm relative z-10">{scene.name}</span>
                   {/* Shine effect */}
                   <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                 </div>
               ))}
             </div>

             {/* Devices Grid */}
             <DeviceGrid />

             {/* Music & Energy Row */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-[#1c1c1e] rounded-[2rem] p-6 border border-white/5 flex items-center gap-4 relative overflow-hidden">
                   {/* Album Art Blur Background */}
                   <img src="https://i.scdn.co/image/ab67616d0000b273295b9278923e3b79db9c4b7e" className="absolute inset-0 w-full h-full object-cover opacity-20 blur-xl" alt="Blur" />
                   <div className="w-14 h-14 bg-zinc-800 rounded-xl overflow-hidden relative z-10 shadow-lg">
                      <img src="https://i.scdn.co/image/ab67616d0000b273295b9278923e3b79db9c4b7e" className="w-full h-full object-cover" alt="Art" />
                   </div>
                   <div className="flex-1 relative z-10">
                      <p className="text-sm font-bold truncate">Starboy</p>
                      <p className="text-xs text-zinc-400">The Weeknd • HomePod</p>
                      <div className="w-full h-1 bg-white/20 rounded-full mt-3 overflow-hidden">
                         <div className="w-2/3 h-full bg-white rounded-full"></div>
                      </div>
                   </div>
                   <button className="w-10 h-10 bg-white text-black rounded-full flex items-center justify-center relative z-10 hover:scale-110 transition-transform"><PlayCircle size={20} fill="black" /></button>
                </div>
                
                <EnergyChart />
             </div>
          </div>

          {/* Right Column (Status & Thermostat) */}
          <div className="lg:col-span-4 space-y-6">
             <Thermostat />
             <SecurityAndStatus />
             <Automations />
          </div>

        </div>
      </main>
    </div>
  );
};

export default DashboardEight;