import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation, AnimatePresence } from "framer-motion";
import { 
  Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, 
  Maximize2, Cast, Mic2, ListMusic, Heart, MessageCircle, 
  Share2, MoreHorizontal, Repeat, Shuffle, X, Disc, 
  Settings, Radio, Airplay, Clock, Music
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Play size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

const formatTime = (seconds) => {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
};

// --- 1. MODERN VIDEO PLAYER (Glass Controls) ---
const ModernVideoPlayer = () => {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(35);

  return (
    <div className="w-full max-w-lg aspect-video bg-zinc-900 rounded-2xl overflow-hidden relative group">
       <img 
         src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=800&auto=format&fit=crop" 
         className="w-full h-full object-cover opacity-80" 
         alt="Cover"
       />
       
       {/* Big Play Button Overlay */}
       {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
             <button 
               onClick={() => setPlaying(true)}
               className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/30 text-white hover:scale-110 transition-transform"
             >
                <Play size={24} fill="white" className="ml-1" />
             </button>
          </div>
       )}

       {/* Bottom Controls */}
       <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {/* Progress Bar */}
          <div className="w-full h-1 bg-white/20 rounded-full mb-4 cursor-pointer relative group/bar">
             <div className="absolute top-0 left-0 h-full bg-emerald-500 rounded-full" style={{ width: `${progress}%` }}></div>
             <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover/bar:opacity-100 transition-opacity shadow-lg" style={{ left: `${progress}%` }}></div>
          </div>

          <div className="flex justify-between items-center text-white">
             <div className="flex items-center gap-4">
                <button onClick={() => setPlaying(!playing)}>
                   {playing ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" />}
                </button>
                <div className="flex items-center gap-2 group/vol">
                   <Volume2 size={20} />
                   <div className="w-0 overflow-hidden group-hover/vol:w-20 transition-all duration-300">
                      <div className="h-1 bg-white/30 rounded-full w-16 ml-2">
                         <div className="h-full bg-white w-[60%] rounded-full"></div>
                      </div>
                   </div>
                </div>
                <span className="text-xs font-medium">04:20 / 12:45</span>
             </div>
             <div className="flex items-center gap-4">
                <Settings size={20} className="cursor-pointer hover:text-emerald-400 transition-colors" />
                <Maximize2 size={20} className="cursor-pointer hover:text-emerald-400 transition-colors" />
             </div>
          </div>
       </div>
    </div>
  );
};

// --- 2. SPOTIFY STYLE BOTTOM BAR ---
const StickyMusicBar = () => {
   const [playing, setPlaying] = useState(true);
   return (
      <div className="w-full bg-black border border-white/10 rounded-xl p-3 flex items-center justify-between gap-4">
         {/* Info */}
         <div className="flex items-center gap-3 w-1/3">
            <div className="w-12 h-12 bg-zinc-800 rounded-md overflow-hidden relative group">
               <img src="https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?q=80&w=200" className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <Maximize2 size={16} className="text-white" />
               </div>
            </div>
            <div className="overflow-hidden">
               <h4 className="text-sm font-bold text-white truncate">Starboy</h4>
               <p className="text-xs text-zinc-500 truncate">The Weeknd, Daft Punk</p>
            </div>
            <Heart size={16} className="text-emerald-500 hidden sm:block cursor-pointer" fill="currentColor" />
         </div>

         {/* Controls */}
         <div className="flex flex-col items-center gap-1 w-1/3">
            <div className="flex items-center gap-4 text-zinc-400">
               <Shuffle size={14} className="hover:text-white cursor-pointer" />
               <SkipBack size={18} className="hover:text-white cursor-pointer fill-current" />
               <button onClick={() => setPlaying(!playing)} className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform">
                  {playing ? <Pause size={16} fill="black" /> : <Play size={16} fill="black" className="ml-0.5" />}
               </button>
               <SkipForward size={18} className="hover:text-white cursor-pointer fill-current" />
               <Repeat size={14} className="hover:text-white cursor-pointer" />
            </div>
            <div className="w-full max-w-[200px] h-1 bg-zinc-800 rounded-full mt-1 relative group cursor-pointer">
               <div className="absolute top-0 left-0 h-full bg-white rounded-full" style={{ width: '60%' }}></div>
               <div className="absolute top-1/2 right-[40%] -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100"></div>
            </div>
         </div>

         {/* Extra */}
         <div className="flex items-center justify-end gap-2 w-1/3 text-zinc-400">
            <Mic2 size={16} className="hover:text-white cursor-pointer hidden sm:block" />
            <ListMusic size={16} className="hover:text-white cursor-pointer hidden sm:block" />
            <div className="flex items-center gap-2 w-24">
               <Volume2 size={16} />
               <div className="h-1 bg-zinc-800 rounded-full flex-1 overflow-hidden">
                  <div className="h-full bg-white w-[80%]"></div>
               </div>
            </div>
         </div>
      </div>
   );
};

// --- 3. WAVEFORM VISUALIZER (Voice Note) ---
const WaveformPlayer = () => {
   const [playing, setPlaying] = useState(false);
   
   return (
      <div className="flex items-center gap-4 p-4 bg-zinc-900 rounded-2xl border border-white/10 w-full max-w-sm">
         <button 
            onClick={() => setPlaying(!playing)}
            className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center text-black shrink-0 hover:bg-emerald-400 transition-colors"
         >
            {playing ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" className="ml-1" />}
         </button>
         
         <div className="flex-1 flex items-center gap-0.5 h-8">
            {[...Array(30)].map((_, i) => (
               <motion.div 
                  key={i}
                  className="w-1 bg-zinc-600 rounded-full"
                  animate={playing ? { 
                     height: [8, Math.random() * 24 + 8, 8],
                     backgroundColor: i < 12 ? "#10b981" : "#52525b"
                  } : { 
                     height: i % 2 === 0 ? 12 : 8,
                     backgroundColor: i < 12 ? "#10b981" : "#52525b"
                  }}
                  transition={playing ? { duration: 0.5, repeat: Infinity, delay: i * 0.05 } : {}}
               />
            ))}
         </div>
         <span className="text-xs font-mono text-zinc-400">0:14</span>
      </div>
   );
};

// --- 4. TIKTOK / REELS VERTICAL PLAYER ---
const VerticalPlayer = () => {
   const [liked, setLiked] = useState(false);
   
   return (
      <div className="w-64 h-96 bg-black rounded-2xl overflow-hidden relative border border-white/10 group cursor-pointer">
         <img src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover opacity-80" />
         
         {/* Play Overlay */}
         <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
             <Play size={40} fill="white" className="text-white drop-shadow-lg" />
         </div>

         {/* Right Actions */}
         <div className="absolute bottom-4 right-2 flex flex-col items-center gap-4 z-20">
            <div className="flex flex-col items-center gap-1">
               <button onClick={() => setLiked(!liked)} className="w-10 h-10 bg-black/20 backdrop-blur rounded-full flex items-center justify-center transition-transform active:scale-90">
                  <Heart size={24} fill={liked ? "#ef4444" : "white"} className={liked ? "text-red-500" : "text-white"} />
               </button>
               <span className="text-xs font-bold text-white shadow-black drop-shadow-md">24K</span>
            </div>
            <div className="flex flex-col items-center gap-1">
               <button className="w-10 h-10 bg-black/20 backdrop-blur rounded-full flex items-center justify-center">
                  <MessageCircle size={24} className="text-white" fill="white" />
               </button>
               <span className="text-xs font-bold text-white shadow-black drop-shadow-md">102</span>
            </div>
            <button className="w-10 h-10 bg-black/20 backdrop-blur rounded-full flex items-center justify-center">
               <Share2 size={24} className="text-white" />
            </button>
         </div>

         {/* Bottom Info */}
         <div className="absolute bottom-0 left-0 right-12 p-4 bg-gradient-to-t from-black/80 to-transparent">
            <h4 className="text-white font-bold text-sm mb-1">@nature_lover</h4>
            <p className="text-zinc-200 text-xs line-clamp-2">The sunset in California is just different 🌅 #travel #vibes</p>
            <div className="flex items-center gap-2 mt-2 text-xs text-white">
               <Music size={12} />
               <div className="w-20 overflow-hidden">
                  <div className="whitespace-nowrap animate-marquee">Original Sound - Nature Vibes</div>
               </div>
            </div>
         </div>
      </div>
   );
};

// --- 5. VINYL RECORD PLAYER ---
const VinylPlayer = () => {
   const [playing, setPlaying] = useState(false);
   
   return (
      <div className="w-64 p-4 bg-zinc-900 border border-white/10 rounded-2xl flex flex-col items-center gap-4">
         <div className="relative w-48 h-48 flex items-center justify-center">
            {/* Vinyl Disc */}
            <motion.div 
               animate={{ rotate: playing ? 360 : 0 }}
               transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
               className="w-full h-full rounded-full bg-black border-4 border-zinc-800 relative shadow-xl overflow-hidden flex items-center justify-center"
            >
               {/* Grooves */}
               <div className="absolute inset-1 rounded-full border border-zinc-800/50"></div>
               <div className="absolute inset-4 rounded-full border border-zinc-800/50"></div>
               <div className="absolute inset-8 rounded-full border border-zinc-800/50"></div>
               {/* Album Art Center */}
               <div className="w-16 h-16 rounded-full bg-red-500 overflow-hidden border-2 border-white/20">
                  <img src="https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?q=80&w=200" className="w-full h-full object-cover" />
               </div>
            </motion.div>
            
            {/* Tone Arm (Stylized) */}
            <motion.div 
               animate={{ rotate: playing ? 25 : 0 }}
               className="absolute -top-4 -right-4 w-4 h-24 bg-zinc-400 origin-top rounded-full border-2 border-zinc-600 z-10 shadow-lg"
               style={{ transformOrigin: "top center" }}
            >
               <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-8 bg-zinc-300 rounded-sm"></div>
            </motion.div>
         </div>

         <div className="text-center w-full">
            <h4 className="text-white font-bold truncate">Retro Vibes</h4>
            <div className="flex justify-center gap-4 mt-4">
               <button onClick={() => setPlaying(!playing)} className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform">
                  {playing ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-1" />}
               </button>
            </div>
         </div>
      </div>
   );
};

// --- 6. MINI FLOATING PIP (Picture in Picture) ---
const PipPlayer = () => {
   return (
      <div className="w-48 bg-black rounded-xl overflow-hidden border border-white/20 shadow-2xl relative group cursor-move">
         <div className="aspect-video bg-zinc-800 relative">
            <img src="https://images.unsplash.com/photo-1536240478700-b869070f9279?q=80&w=200" className="w-full h-full object-cover" />
            <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="p-1 bg-black/50 rounded text-white hover:bg-red-500"><X size={12} /></button>
            </div>
            <div className="absolute bottom-2 left-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
               <button className="p-1 bg-black/50 rounded text-white"><Pause size={12} fill="white" /></button>
            </div>
         </div>
      </div>
   );
};

// --- 7. PODCAST CHAPTER PLAYER ---
const PodcastPlayer = () => {
   const chapters = [
      { time: "00:00", title: "Intro & Welcome", active: false },
      { time: "04:20", title: "The Tech Stack", active: true },
      { time: "12:45", title: "Design Challenges", active: false },
      { time: "25:00", title: "Q&A Session", active: false },
   ];

   return (
      <div className="w-full max-w-sm bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden">
         <div className="p-4 bg-gradient-to-r from-indigo-900 to-purple-900 flex gap-4 items-center">
            <img src="https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?q=80&w=100" className="w-16 h-16 rounded-lg shadow-lg" />
            <div>
               <span className="text-[10px] font-bold bg-white/10 px-2 py-0.5 rounded text-white">EPISODE 42</span>
               <h4 className="text-white font-bold text-lg leading-tight mt-1">Future of AI</h4>
               <p className="text-indigo-200 text-xs">ft. Sam Altman</p>
            </div>
         </div>
         
         <div className="p-4">
            <h5 className="text-zinc-500 text-xs font-bold uppercase tracking-widest mb-3">Chapters</h5>
            <div className="space-y-1">
               {chapters.map((chap, i) => (
                  <div key={i} className={`flex gap-3 p-2 rounded-lg cursor-pointer ${chap.active ? "bg-white/10 border border-white/5" : "hover:bg-white/5 border border-transparent"}`}>
                     <span className={`text-xs font-mono ${chap.active ? "text-emerald-400" : "text-zinc-500"}`}>{chap.time}</span>
                     <span className={`text-xs font-medium ${chap.active ? "text-white" : "text-zinc-400"}`}>{chap.title}</span>
                     {chap.active && <div className="ml-auto w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>}
                  </div>
               ))}
            </div>
         </div>
      </div>
   );
};

// --- 8. CIRCULAR VOLUME KNOB ---
const VolumeKnob = () => {
   const [val, setVal] = useState(75);
   const radius = 40;
   const circumference = 2 * Math.PI * radius;
   const strokeDashoffset = circumference - (val / 100) * circumference;

   return (
      <div className="flex flex-col items-center gap-4">
         <div className="relative w-32 h-32 flex items-center justify-center cursor-pointer group">
            {/* Track */}
            <svg className="w-full h-full -rotate-90">
               <circle cx="64" cy="64" r={radius} stroke="#27272a" strokeWidth="8" fill="transparent" />
               <circle 
                  cx="64" cy="64" r={radius} 
                  stroke="#10b981" strokeWidth="8" fill="transparent" 
                  strokeDasharray={circumference} 
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  className="transition-all duration-300"
               />
            </svg>
            {/* Center Knob */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
               <Volume2 size={24} className="text-zinc-500 mb-1" />
               <span className="text-xl font-bold text-white">{val}%</span>
            </div>
            {/* Interaction Layer (Simulated) */}
            <input 
               type="range" min="0" max="100" value={val} 
               onChange={(e) => setVal(e.target.value)}
               className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
            />
         </div>
         <p className="text-xs text-zinc-500 uppercase tracking-widest">Master Volume</p>
      </div>
   );
};

// --- 9. EQUALIZER BARS ---
const Equalizer = () => {
   return (
      <div className="flex items-end gap-1 h-16 p-4 bg-zinc-900 rounded-xl border border-white/10 w-fit">
         {[...Array(8)].map((_, i) => (
            <motion.div 
               key={i}
               className="w-2 bg-emerald-500 rounded-t-sm"
               animate={{ height: [10, Math.random() * 40 + 10, 10] }}
               transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
            />
         ))}
      </div>
   );
};

// --- 10. LIVE STREAM PLAYER UI ---
const LiveStreamUI = () => {
   return (
      <div className="w-full max-w-md aspect-video bg-black rounded-xl relative overflow-hidden group border border-white/10">
         <img src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=400" className="w-full h-full object-cover opacity-60" />
         
         <div className="absolute top-4 left-4 flex gap-2">
            <div className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
               <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div> LIVE
            </div>
            <div className="bg-black/50 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
               <div className="w-3 h-3 bg-red-500 rounded-full flex items-center justify-center text-[8px]">👁</div> 12.4k
            </div>
         </div>

         <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/50 to-transparent flex items-end justify-between">
             <div className="flex items-center gap-3">
                <img src="https://i.pravatar.cc/100?img=33" className="w-8 h-8 rounded-full border border-white/50" />
                <div>
                   <p className="text-white text-xs font-bold">GamerPro_99</p>
                   <p className="text-zinc-300 text-[10px]">Playing Cyberpunk 2077</p>
                </div>
             </div>
             <button className="bg-emerald-500 text-black text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-emerald-400">Follow</button>
         </div>
      </div>
   );
};

// --- 11. HOVER PREVIEW CARD ---
const HoverPreview = () => {
   const [hovering, setHovering] = useState(false);
   return (
      <div 
         className="w-48 aspect-video bg-zinc-900 rounded-lg overflow-hidden border border-white/10 relative cursor-pointer"
         onMouseEnter={() => setHovering(true)}
         onMouseLeave={() => setHovering(false)}
      >
         <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?q=80&w=300" className="w-full h-full object-cover transition-opacity duration-300" style={{ opacity: hovering ? 0 : 1 }} />
         
         {/* Video simulation */}
         <div className={`absolute inset-0 bg-black flex items-center justify-center transition-opacity duration-300 ${hovering ? "opacity-100" : "opacity-0"}`}>
             <motion.div 
               animate={hovering ? { scale: [1, 1.2, 1] } : {}}
               transition={{ duration: 1, repeat: Infinity }}
               className="text-white"
             >
                <Play size={24} fill="white" />
             </motion.div>
             <div className="absolute bottom-0 h-1 bg-red-600 left-0 animate-[width_2s_linear]" style={{ width: hovering ? '100%' : '0%' }}></div>
         </div>
         
         <div className="absolute bottom-1 right-1 bg-black/80 px-1 rounded text-[10px] text-white font-mono">10:24</div>
      </div>
   );
};

// --- MAIN PAGE ---
const MediaPlayersDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-red-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Media <span className="text-zinc-600">& Playback.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Custom video players, audio visualizers, and stream controls.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Modern Video Player" className="lg:col-span-2"><ModernVideoPlayer /></Section>
           <Section title="02 — Vertical Reel"><VerticalPlayer /></Section>
           <Section title="03 — Sticky Music Bar" className="lg:col-span-3"><StickyMusicBar /></Section>
           <Section title="04 — Waveform Audio"><WaveformPlayer /></Section>
           <Section title="05 — Vinyl Record"><VinylPlayer /></Section>
           <Section title="06 — Podcast Chapters"><PodcastPlayer /></Section>
           <Section title="07 — Volume Knob"><VolumeKnob /></Section>
           <Section title="08 — Live Stream UI"><LiveStreamUI /></Section>
           <Section title="09 — Equalizer"><Equalizer /></Section>
           <Section title="10 — PiP Mode"><PipPlayer /></Section>
           <Section title="11 — Hover Preview"><HoverPreview /></Section>
        </div>
      </div>
    </div>
  );
};

export default MediaPlayersDemo;