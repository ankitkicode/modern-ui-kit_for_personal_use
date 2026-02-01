import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar as CalIcon, Clock, ChevronLeft, ChevronRight, 
  ChevronDown, ArrowRight, X, Check, CalendarDays, 
  History, Timer, Repeat 
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <CalIcon size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

const days = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

// --- 1. MINI DASHBOARD CALENDAR ---
const MiniCalendar = () => {
  const [selected, setSelected] = useState(15);
  return (
    <div className="w-64 bg-zinc-900 border border-white/10 rounded-2xl p-4">
       <div className="flex justify-between items-center mb-4">
          <span className="text-white font-bold text-sm">October 2025</span>
          <div className="flex gap-1">
             <button className="p-1 hover:bg-white/10 rounded text-zinc-400 hover:text-white"><ChevronLeft size={14} /></button>
             <button className="p-1 hover:bg-white/10 rounded text-zinc-400 hover:text-white"><ChevronRight size={14} /></button>
          </div>
       </div>
       <div className="grid grid-cols-7 gap-1 text-center mb-2">
          {days.map(d => <span key={d} className="text-[10px] text-zinc-500 font-bold uppercase">{d}</span>)}
       </div>
       <div className="grid grid-cols-7 gap-1">
          {[...Array(5)].map((_, i) => <div key={`empty-${i}`} />)}
          {[...Array(31)].map((_, i) => {
             const day = i + 1;
             const isSelected = selected === day;
             return (
                <div 
                   key={day} 
                   onClick={() => setSelected(day)}
                   className={`h-8 rounded-lg flex items-center justify-center text-xs cursor-pointer relative ${isSelected ? "bg-emerald-500 text-black font-bold" : "text-zinc-300 hover:bg-white/10"}`}
                >
                   {day}
                   {day === 24 && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-emerald-500 rounded-full"></div>}
                </div>
             );
          })}
       </div>
    </div>
  );
};

// --- 2. TIME SLIDER (Linear) ---
const TimeSlider = () => {
   const [time, setTime] = useState(720); // Minutes from midnight (12:00 PM)
   
   const format = (mins) => {
      const h = Math.floor(mins / 60);
      const m = mins % 60;
      const ampm = h >= 12 ? 'PM' : 'AM';
      const h12 = h % 12 || 12;
      return `${h12}:${m < 10 ? '0' : ''}${m} ${ampm}`;
   };

   return (
      <div className="w-full max-w-xs bg-black border border-white/10 rounded-2xl p-6 text-center">
         <Clock size={24} className="mx-auto text-zinc-500 mb-2" />
         <div className="text-3xl font-bold text-white mb-6 font-mono">{format(time)}</div>
         
         <div className="relative h-12 flex items-center">
            {/* Track */}
            <div className="absolute inset-0 bg-zinc-900 rounded-full overflow-hidden flex">
               {[...Array(24)].map((_, i) => (
                  <div key={i} className="flex-1 border-r border-white/5 h-full"></div>
               ))}
            </div>
            
            {/* Slider Input */}
            <input 
               type="range" min="0" max="1439" step="15" 
               value={time} onChange={(e) => setTime(Number(e.target.value))}
               className="relative z-10 w-full opacity-0 cursor-ew-resize h-full"
            />
            
            {/* Custom Handle */}
            <div 
               className="absolute top-0 bottom-0 w-1 bg-emerald-500 shadow-[0_0_15px_#10b981] pointer-events-none transition-all duration-75"
               style={{ left: `${(time / 1440) * 100}%` }}
            >
               <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-3 h-3 bg-white rounded-full"></div>
            </div>
         </div>
      </div>
   );
};

// --- 3. DATE RANGE PICKER (Airbnb Style) ---
const RangePicker = () => {
   const [start, setStart] = useState(12);
   const [end, setEnd] = useState(16);

   return (
      <div className="w-72 bg-zinc-900 border border-white/10 rounded-2xl p-4">
         <div className="flex gap-2 mb-4">
            <div className="flex-1 bg-black border border-white/10 rounded-lg p-2 px-3">
               <span className="text-[10px] text-zinc-500 uppercase block">Check-in</span>
               <span className="text-sm font-bold text-white">Oct {start}</span>
            </div>
            <div className="flex-1 bg-black border border-white/10 rounded-lg p-2 px-3">
               <span className="text-[10px] text-zinc-500 uppercase block">Check-out</span>
               <span className="text-sm font-bold text-white">Oct {end}</span>
            </div>
         </div>
         
         <div className="grid grid-cols-7 gap-y-2 text-center">
            {days.map(d => <span key={d} className="text-[10px] text-zinc-600 font-bold">{d}</span>)}
            {[...Array(31)].map((_, i) => {
               const day = i + 1;
               const isStart = day === start;
               const isEnd = day === end;
               const inRange = day > start && day < end;
               
               return (
                  <div 
                     key={day} 
                     onClick={() => { if(day < start) setStart(day); else setEnd(day); }}
                     className={`h-8 flex items-center justify-center text-xs cursor-pointer relative
                        ${isStart ? "bg-emerald-500 text-black rounded-l-full" : ""}
                        ${isEnd ? "bg-emerald-500 text-black rounded-r-full" : ""}
                        ${inRange ? "bg-emerald-500/20 text-emerald-100" : ""}
                        ${!isStart && !isEnd && !inRange ? "text-zinc-400 hover:text-white" : ""}
                     `}
                  >
                     <span className="relative z-10">{day}</span>
                  </div>
               );
            })}
         </div>
      </div>
   );
};

// --- 4. IOS STYLE WHEEL PICKER (Visual) ---
const WheelPicker = () => {
   return (
      <div className="flex gap-4 h-40 overflow-hidden relative w-full max-w-xs justify-center bg-black border border-white/10 rounded-2xl">
         {/* Highlight Bar */}
         <div className="absolute top-1/2 left-4 right-4 -translate-y-1/2 h-10 bg-white/10 rounded-lg pointer-events-none border-y border-white/20"></div>
         
         {/* Hours */}
         <div className="w-16 overflow-hidden relative mask-gradient">
            <div className="flex flex-col items-center gap-4 py-12 animate-wheel">
               {[10, 11, 12, "01", "02", "03", "04", 10, 11, 12, "01"].map((h, i) => (
                  <span key={i} className={`text-xl font-bold ${h === "01" ? "text-white scale-110" : "text-zinc-600"}`}>{h}</span>
               ))}
            </div>
         </div>
         <span className="self-center font-bold text-white mb-1">:</span>
         {/* Mins */}
         <div className="w-16 overflow-hidden relative mask-gradient">
            <div className="flex flex-col items-center gap-4 py-12 animate-wheel-reverse">
               {[25, 26, 27, 28, 29, 30, 31, 25, 26, 27, 28].map((m, i) => (
                  <span key={i} className={`text-xl font-bold ${m === 30 ? "text-white scale-110" : "text-zinc-600"}`}>{m}</span>
               ))}
            </div>
         </div>
         {/* AM/PM */}
         <div className="w-16 overflow-hidden relative mask-gradient">
            <div className="flex flex-col items-center gap-4 py-14">
               <span className="text-zinc-600 text-xl font-bold">AM</span>
               <span className="text-white text-xl font-bold">PM</span>
               <span className="text-zinc-600 text-xl font-bold">AM</span>
            </div>
         </div>

         <style jsx>{`
            .mask-gradient { mask-image: linear-gradient(to bottom, transparent, black 40%, black 60%, transparent); }
            @keyframes wheel { 0% { transform: translateY(0); } 100% { transform: translateY(-50%); } }
            .animate-wheel { animation: wheel 10s linear infinite; }
         `}</style>
      </div>
   );
};

// --- 5. RELATIVE DATE PILLS ---
const QuickSelect = () => {
   const [active, setActive] = useState("Tomorrow");
   return (
      <div className="flex flex-wrap gap-2 max-w-sm">
         {["Today", "Tomorrow", "Next Week", "In a Month", "Custom"].map(opt => (
            <button 
               key={opt}
               onClick={() => setActive(opt)}
               className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                  active === opt 
                  ? "bg-white text-black scale-105" 
                  : "bg-zinc-900 border border-white/10 text-zinc-400 hover:text-white hover:border-white/30"
               }`}
            >
               {opt}
            </button>
         ))}
      </div>
   );
};

// --- 6. EVENT SCHEDULE LIST ---
const EventList = () => {
   return (
      <div className="w-64 bg-zinc-900 border border-white/10 rounded-2xl p-2 space-y-1">
         <div className="px-3 py-2 text-xs font-bold text-zinc-500 uppercase tracking-widest">Tuesday, Oct 24</div>
         {[
            { time: "09:00", title: "Daily Standup", color: "bg-blue-500" },
            { time: "11:30", title: "Design Review", color: "bg-purple-500" },
            { time: "14:00", title: "Client Call", color: "bg-emerald-500" },
         ].map((ev, i) => (
            <div key={i} className="flex gap-3 p-3 rounded-xl hover:bg-white/5 cursor-pointer group transition-colors">
               <div className="flex flex-col items-center gap-1 min-w-[40px]">
                  <span className="text-xs text-white font-bold">{ev.time}</span>
                  <div className={`w-1 h-8 rounded-full ${ev.color}`}></div>
               </div>
               <div>
                  <h4 className="text-sm font-medium text-zinc-200 group-hover:text-white">{ev.title}</h4>
                  <p className="text-[10px] text-zinc-500">Google Meet</p>
               </div>
            </div>
         ))}
      </div>
   );
};

// --- 7. DURATION PICKER (Hours/Mins) ---
const DurationPicker = () => {
   const [h, setH] = useState(1);
   const [m, setM] = useState(30);

   return (
      <div className="flex items-center gap-4 bg-black border border-white/10 p-4 rounded-2xl">
         <div className="flex flex-col gap-1">
            <label className="text-[10px] text-zinc-500 uppercase font-bold text-center">Hours</label>
            <div className="flex items-center gap-2 bg-zinc-900 rounded-lg p-1 border border-white/5">
               <button onClick={() => setH(Math.max(0, h-1))} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded"><ChevronDown size={14} /></button>
               <span className="w-8 text-center font-mono font-bold text-xl">{h}</span>
               <button onClick={() => setH(h+1)} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded"><ChevronDown size={14} className="rotate-180" /></button>
            </div>
         </div>
         <span className="text-zinc-600 mt-4">:</span>
         <div className="flex flex-col gap-1">
            <label className="text-[10px] text-zinc-500 uppercase font-bold text-center">Mins</label>
            <div className="flex items-center gap-2 bg-zinc-900 rounded-lg p-1 border border-white/5">
               <button onClick={() => setM(Math.max(0, m-5))} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded"><ChevronDown size={14} /></button>
               <span className="w-8 text-center font-mono font-bold text-xl">{m}</span>
               <button onClick={() => setM(Math.min(55, m+5))} className="w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 rounded"><ChevronDown size={14} className="rotate-180" /></button>
            </div>
         </div>
      </div>
   );
};

// --- 8. MONTH SWITCHER ---
const MonthSwitcher = () => {
   const [month, setMonth] = useState(0);
   return (
      <div className="relative w-48 h-12 bg-zinc-900 rounded-xl flex items-center justify-center overflow-hidden border border-white/10">
         <AnimatePresence mode="wait">
            <motion.span 
               key={month}
               initial={{ y: 20, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               exit={{ y: -20, opacity: 0 }}
               className="text-white font-bold"
            >
               {months[Math.abs(month) % 12]}
            </motion.span>
         </AnimatePresence>
         <button onClick={() => setMonth(month - 1)} className="absolute left-2 p-2 text-zinc-500 hover:text-white"><ChevronLeft size={16} /></button>
         <button onClick={() => setMonth(month + 1)} className="absolute right-2 p-2 text-zinc-500 hover:text-white"><ChevronRight size={16} /></button>
      </div>
   );
};

// --- 9. TIMELINE SCROLL (Horizontal) ---
const TimelineDate = () => {
   const [active, setActive] = useState(3);
   return (
      <div className="w-full max-w-md overflow-hidden relative">
         <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 mask-linear">
            {[...Array(10)].map((_, i) => (
               <div 
                  key={i} 
                  onClick={() => setActive(i)}
                  className={`flex flex-col items-center justify-center min-w-[60px] h-16 rounded-xl border cursor-pointer transition-all ${
                     active === i 
                     ? "bg-white text-black border-white scale-105" 
                     : "bg-zinc-900 border-white/10 text-zinc-500 hover:border-white/30 hover:text-zinc-300"
                  }`}
               >
                  <span className="text-[10px] uppercase font-bold">{days[i % 7]}</span>
                  <span className="text-xl font-black">{21 + i}</span>
               </div>
            ))}
         </div>
         <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none"></div>
      </div>
   );
};

// --- 10. FLIP CLOCK (Retro) ---
const FlipClock = () => {
   return (
      <div className="flex gap-2">
         <div className="bg-zinc-800 p-2 rounded-lg border border-white/10 shadow-lg">
            <div className="w-12 h-16 bg-[#0a0a0a] rounded flex items-center justify-center text-4xl font-mono font-bold text-white relative overflow-hidden">
               10
               <div className="absolute top-1/2 left-0 right-0 h-px bg-black/50"></div>
            </div>
         </div>
         <div className="flex flex-col justify-center gap-2"><div className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></div><div className="w-1.5 h-1.5 bg-zinc-600 rounded-full"></div></div>
         <div className="bg-zinc-800 p-2 rounded-lg border border-white/10 shadow-lg">
            <div className="w-12 h-16 bg-[#0a0a0a] rounded flex items-center justify-center text-4xl font-mono font-bold text-white relative overflow-hidden">
               24
               <div className="absolute top-1/2 left-0 right-0 h-px bg-black/50"></div>
            </div>
         </div>
      </div>
   );
};

// --- 11. RECURRING TOGGLE ---
const RecurringSelect = () => {
   return (
      <div className="w-full max-w-xs bg-zinc-900 border border-white/10 rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-zinc-800 transition-colors">
         <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg"><Repeat size={18} /></div>
            <div>
               <p className="text-white text-sm font-bold">Repeat</p>
               <p className="text-zinc-500 text-xs">Weekly on Mondays</p>
            </div>
         </div>
         <ChevronRight size={16} className="text-zinc-600" />
      </div>
   );
};

// --- 12. DATE INPUT FIELD ---
const DateInput = () => {
   return (
      <div className="relative group w-full max-w-xs">
         <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-zinc-500 group-focus-within:text-emerald-500 transition-colors">
            <CalendarDays size={18} />
         </div>
         <input 
            type="text" 
            placeholder="DD / MM / YYYY" 
            className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white font-mono text-sm outline-none focus:border-emerald-500 transition-colors placeholder:text-zinc-600"
         />
      </div>
   );
};

// --- MAIN PAGE ---
const DatePickersDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Date <span className="text-zinc-600">& Time.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Calendars, sliders, and clocks for scheduling interfaces.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Mini Calendar"><MiniCalendar /></Section>
           <Section title="02 — Time Slider"><TimeSlider /></Section>
           <Section title="03 — Range Picker"><RangePicker /></Section>
           <Section title="04 — Wheel Picker (iOS)"><WheelPicker /></Section>
           <Section title="05 — Quick Select Pills"><QuickSelect /></Section>
           <Section title="06 — Event List"><EventList /></Section>
           <Section title="07 — Duration Picker"><DurationPicker /></Section>
           <Section title="08 — Month Switcher"><MonthSwitcher /></Section>
           <Section title="09 — Timeline Scroll"><TimelineDate /></Section>
           <Section title="10 — Flip Clock"><FlipClock /></Section>
           <Section title="11 — Recurring Option"><RecurringSelect /></Section>
           <Section title="12 — Date Input"><DateInput /></Section>
        </div>
      </div>
    </div>
  );
};

export default DatePickersDemo;