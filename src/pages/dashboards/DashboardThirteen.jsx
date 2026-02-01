import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, Disc, Mic2, Radio, Heart, Play, Pause, 
  SkipBack, SkipForward, Repeat, Shuffle, ListMusic, 
  Volume2, Search, Plus, MoreHorizontal, Clock,
  Headphones, Cast, Menu, X, ArrowLeft, Music2,
  Library, Mic, Layers, User,
  ArrowRight
} from "lucide-react";

// --- MOCK DATA ---
const tracks = [
  { id: 1, title: "Blinding Lights", artist: "The Weeknd", album: "After Hours", duration: "3:20", plays: "2.4B", liked: true, cover: "https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?w=600&q=80", color: "#f43f5e" },
  { id: 2, title: "Starboy", artist: "The Weeknd", album: "Starboy", duration: "3:50", plays: "1.8B", liked: true, cover: "https://images.unsplash.com/photo-1619983081563-430f63602796?w=600&q=80", color: "#e11d48" },
  { id: 3, title: "Midnight City", artist: "M83", album: "Hurry Up", duration: "4:03", plays: "980M", liked: false, cover: "https://images.unsplash.com/photo-1493225255756-d9584f8606e9?w=600&q=80", color: "#8b5cf6" },
  { id: 4, title: "Instant Crush", artist: "Daft Punk", album: "RAM", duration: "5:37", plays: "450M", liked: true, cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80", color: "#06b6d4" },
  { id: 5, title: "Nightcall", artist: "Kavinsky", album: "OutRun", duration: "4:18", plays: "320M", liked: false, cover: "https://images.unsplash.com/photo-1514525253440-b393452e8d26?w=600&q=80", color: "#3b82f6" },
  { id: 6, title: "Resonance", artist: "Home", album: "Odyssey", duration: "3:32", plays: "210M", liked: true, cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80", color: "#10b981" },
];

const genres = ["Chill", "Workout", "Focus", "Sleep", "Party", "Romance", "Travel", "Gaming"];

const lyrics = [
  "I've been on my own for long enough",
  "Maybe you can show me how to love, maybe",
  "I'm going through withdrawals",
  "You don't even have to do too much",
  "You can turn me on with just a touch, baby"
];

// --- GLOBAL ASSETS ---
const AudioBars = ({ playing }) => (
  <div className="flex items-end gap-[2px] h-4">
    {[...Array(4)].map((_, i) => (
      <motion.div
        key={i}
        animate={playing ? { height: [4, 16, 8, 12, 4] } : { height: 4 }}
        transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
        className="w-1 bg-green-500 rounded-full"
      />
    ))}
  </div>
);

// --- COMPONENTS ---

// 1. SIDEBAR (Desktop)
const Sidebar = () => (
  <div className="hidden lg:flex w-64 h-full flex-col p-6 bg-black/40 backdrop-blur-xl border-r border-white/5 relative z-20">
    <div className="flex items-center gap-3 mb-10 px-2">
      <div className="w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        <Music2 size={20} fill="currentColor" />
      </div>
      <span className="text-xl font-bold text-white tracking-tight">Sonic<span className="text-zinc-500">OS</span></span>
    </div>

    <nav className="space-y-1 mb-8">
      <NavItem icon={Home} label="Home" active />
      <NavItem icon={Search} label="Discover" />
      <NavItem icon={Radio} label="Radio" />
      <NavItem icon={Layers} label="Albums" />
    </nav>

    <div className="flex items-center justify-between px-2 mb-4 text-zinc-500">
      <span className="text-xs font-bold uppercase tracking-wider">Your Library</span>
      <Plus size={16} className="cursor-pointer hover:text-white transition-colors" />
    </div>
    
    <div className="flex-1 overflow-y-auto space-y-1 -mx-2 px-2 scrollbar-hide">
      <NavItem icon={Heart} label="Liked Songs" />
      <NavItem icon={Mic} label="Podcasts" />
      <NavItem icon={Library} label="Local Files" />
      <div className="pt-4 space-y-3">
         {["Late Night Drive", "Gym Phonk", "Coding Mode", "Sad Hours"].map((p,i) => (
            <div key={i} className="group flex items-center gap-3 px-4 py-2 text-sm text-zinc-400 hover:text-white cursor-pointer transition-colors">
               <div className="w-8 h-8 rounded bg-zinc-800 group-hover:bg-zinc-700 flex items-center justify-center text-xs font-bold">
                  {p[0]}
               </div>
               {p}
            </div>
         ))}
      </div>
    </div>
  </div>
);

const NavItem = ({ icon: Icon, label, active }) => (
  <button className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${active ? "bg-white/10 text-white shadow-inner" : "text-zinc-400 hover:text-white hover:bg-white/5"}`}>
    <Icon size={20} className={active ? "text-white" : ""} />
    {label}
  </button>
);

// 2. HEADER
const Header = () => (
   <div className="sticky top-0 z-30 flex items-center justify-between px-8 py-6 bg-gradient-to-b from-black/60 to-transparent backdrop-blur-sm">
      <div className="flex gap-4 items-center">
         <div className="flex gap-2">
            <button className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-white/20 text-white transition-colors"><ArrowLeft size={16} /></button>
            <button className="w-8 h-8 rounded-full bg-black/50 flex items-center justify-center hover:bg-white/20 text-white transition-colors rotate-180"><ArrowLeft size={16} /></button>
         </div>
         {/* Search Bar */}
         <div className="relative group">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400 group-hover:text-white transition-colors" />
            <input type="text" placeholder="Search for songs, artists..." className="bg-white/5 border border-white/5 rounded-full pl-10 pr-4 py-2 text-sm text-white w-64 focus:w-80 transition-all outline-none focus:bg-black/80 focus:border-white/20" />
         </div>
      </div>

      <div className="flex items-center gap-4">
         <button className="h-9 px-4 bg-white text-black rounded-full text-xs font-bold hover:scale-105 transition-transform">Explore Premium</button>
         <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center cursor-pointer hover:ring-2 hover:ring-white transition-all">
            <User size={16} className="text-zinc-400" />
         </div>
      </div>
   </div>
);

// 3. MAIN HERO
const AlbumHero = ({ track, isPlaying, setIsPlaying }) => (
  <div className="px-8 mb-8">
     <div className="relative rounded-[3rem] overflow-hidden group">
        {/* Background Image */}
        <div className="absolute inset-0">
           <img src={track.cover} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-[1.5s]" />
           <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 p-10 lg:p-14 flex flex-col md:flex-row items-end gap-10">
           <div className="w-52 h-52 lg:w-60 lg:h-60 shadow-[0_20px_50px_rgba(0,0,0,0.5)] rounded-2xl overflow-hidden relative group/cover">
              <img src={track.cover} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20 group-hover/cover:bg-black/0 transition-colors"></div>
           </div>
           
           <div className="flex-1 mb-2">
              <div className="flex items-center gap-2 mb-4">
                 <span className="bg-black/40 backdrop-blur-md border border-white/10 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">Featured Album</span>
                 <span className="text-zinc-300 text-xs font-medium">Nov 2024</span>
              </div>
              <h1 className="text-5xl lg:text-8xl font-black text-white mb-6 tracking-tighter leading-none drop-shadow-2xl">{track.album}</h1>
              
              <div className="flex items-center gap-6">
                 <button 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="h-14 px-8 rounded-full bg-green-500 hover:bg-green-400 text-black font-bold text-lg flex items-center gap-2 hover:scale-105 transition-all shadow-[0_0_30px_rgba(34,197,94,0.4)]"
                 >
                    {isPlaying ? <Pause fill="black" /> : <Play fill="black" />} Listen Now
                 </button>
                 <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm">
                    <Heart size={24} />
                 </button>
                 <button className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 hover:border-white transition-all backdrop-blur-sm">
                    <MoreHorizontal size={24} />
                 </button>
              </div>
           </div>
        </div>
     </div>
  </div>
);

// 4. FILTER PILLS
const FilterPills = () => (
   <div className="px-8 mb-8 overflow-x-auto scrollbar-hide">
      <div className="flex gap-3">
         <button className="px-6 py-2 bg-white text-black rounded-full text-sm font-bold">All</button>
         {genres.map((g, i) => (
            <button key={i} className="px-6 py-2 bg-white/5 border border-white/5 hover:bg-white/10 text-white rounded-full text-sm font-medium transition-colors whitespace-nowrap">
               {g}
            </button>
         ))}
      </div>
   </div>
);

// 5. TRACK LIST
const TrackList = ({ activeTrackId, setActiveTrackId, isPlaying }) => (
  <div className="px-8 pb-32">
    <div className="flex justify-between items-center mb-4 text-zinc-400 text-xs font-bold uppercase tracking-wider px-4">
       <span># Title</span>
       <span className="hidden md:block">Album</span>
       <span className="hidden lg:block">Date Added</span>
       <Clock size={16} />
    </div>
    
    <div className="space-y-1">
      {tracks.map((track, i) => {
        const isActive = activeTrackId === track.id;
        return (
          <div 
            key={track.id}
            onClick={() => setActiveTrackId(track.id)}
            className={`group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_1fr_1fr_auto] gap-4 px-4 py-3 rounded-2xl items-center cursor-pointer transition-all ${isActive ? "bg-white/10" : "hover:bg-white/5"}`}
          >
            <div className="w-8 text-center text-sm text-zinc-500 font-medium group-hover:text-white relative flex justify-center">
              {isActive && isPlaying ? <AudioBars playing={true} /> : <span className="group-hover:hidden">{i + 1}</span>}
              {!isActive && <Play size={14} className="hidden group-hover:block text-white" fill="currentColor" />}
              {isActive && !isPlaying && <Pause size={14} className="text-green-500" fill="currentColor" />}
            </div>
            
            <div className="flex items-center gap-4">
              <img src={track.cover} className="w-12 h-12 rounded-lg object-cover shadow-lg" />
              <div>
                <p className={`text-base font-bold ${isActive ? "text-green-500" : "text-white"}`}>{track.title}</p>
                <p className="text-xs text-zinc-400 group-hover:text-zinc-300">{track.artist}</p>
              </div>
            </div>
            
            <div className="hidden md:block text-sm text-zinc-400 group-hover:text-zinc-300 truncate">{track.album}</div>
            <div className="hidden lg:block text-sm text-zinc-500">2 days ago</div>
            
            <div className="text-right text-sm text-zinc-500 font-mono flex items-center justify-end gap-6">
              <Heart size={18} className={`opacity-0 group-hover:opacity-100 transition-opacity ${track.liked ? "text-green-500 fill-green-500 opacity-100" : "hover:text-white"}`} />
              <span>{track.duration}</span>
              <MoreHorizontal size={18} className="opacity-0 group-hover:opacity-100 transition-opacity text-white" />
            </div>
          </div>
        )
      })}
    </div>
  </div>
);

// 6. RIGHT SIDEBAR (Lyrics/Queue)
const RightPanel = ({ track }) => {
   const [mode, setMode] = useState("lyrics"); // lyrics | queue

   return (
      <div className="hidden xl:flex w-96 h-full flex-col bg-[#050505] border-l border-white/5 relative z-20">
         <div className="p-6">
            <h3 className="text-lg font-bold text-white mb-6">{track.title}</h3>
            
            <div className="bg-zinc-900/50 p-1 rounded-xl flex mb-8">
               <button onClick={() => setMode("queue")} className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors ${mode === "queue" ? "bg-zinc-700 text-white" : "text-zinc-500 hover:text-zinc-300"}`}>Queue</button>
               <button onClick={() => setMode("lyrics")} className={`flex-1 py-1.5 text-xs font-bold rounded-lg transition-colors ${mode === "lyrics" ? "bg-zinc-700 text-white" : "text-zinc-500 hover:text-zinc-300"}`}>Lyrics</button>
            </div>

            {mode === "lyrics" ? (
               <div className="space-y-6 overflow-y-auto h-[calc(100vh-300px)] mask-linear">
                  {lyrics.map((line, i) => (
                     <p key={i} className={`text-2xl font-bold leading-relaxed transition-all cursor-pointer hover:text-white ${i === 1 ? "text-white scale-105 origin-left" : "text-zinc-600 hover:text-zinc-400"}`}>
                        {line}
                     </p>
                  ))}
                  <div className="h-20"></div>
               </div>
            ) : (
               <div className="space-y-4">
                  <p className="text-zinc-500 text-xs font-bold uppercase">Up Next</p>
                  {tracks.slice(0,3).map((t, i) => (
                     <div key={i} className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative">
                           <img src={t.cover} className="w-10 h-10 rounded-md opacity-60 group-hover:opacity-100 transition-opacity" />
                           <Play size={12} className="absolute inset-0 m-auto text-white opacity-0 group-hover:opacity-100" fill="white" />
                        </div>
                        <div className="flex-1 min-w-0">
                           <p className="text-white text-sm font-medium truncate">{t.title}</p>
                           <p className="text-zinc-500 text-xs">{t.artist}</p>
                        </div>
                     </div>
                  ))}
               </div>
            )}
         </div>

         {/* Mini Card at Bottom */}
         <div className="mt-auto p-6 bg-gradient-to-t from-black to-transparent">
            <div className="rounded-2xl overflow-hidden relative aspect-square shadow-2xl">
               <img src={track.cover} className="w-full h-full object-cover" />
               <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex flex-col justify-end p-4">
                  <div className="flex justify-between items-end">
                     <div>
                        <p className="text-white font-bold text-lg">About the Artist</p>
                        <p className="text-zinc-300 text-xs line-clamp-2">The Weeknd is a Canadian singer, songwriter, and record producer.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

// 7. FLOATING PLAYER (The "Island")
const FloatingPlayer = ({ track, isPlaying, setIsPlaying }) => (
  <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl bg-black/80 backdrop-blur-2xl border border-white/10 rounded-[2rem] p-3 flex items-center justify-between shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 transition-all hover:scale-[1.01]">
     
     <div className="flex items-center gap-4 pl-2">
        <div className="relative group cursor-pointer">
           <img src={track.cover} className="w-14 h-14 rounded-full border-2 border-zinc-800 animate-spin-slow" style={{ animationPlayState: isPlaying ? 'running' : 'paused' }} />
           <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowRight size={18} className="text-white" />
           </div>
        </div>
        <div className="hidden sm:block">
           <h4 className="text-white font-bold text-sm">{track.title}</h4>
           <p className="text-zinc-400 text-xs">{track.artist}</p>
        </div>
        <button className="text-zinc-500 hover:text-green-500 transition-colors"><Heart size={20} /></button>
     </div>

     <div className="flex flex-col items-center gap-1 flex-1 max-w-md px-8">
        <div className="flex items-center gap-6">
           <button className="text-zinc-400 hover:text-white transition-colors"><Shuffle size={18} /></button>
           <button className="text-zinc-200 hover:text-white transition-colors"><SkipBack size={24} fill="currentColor" /></button>
           <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-white/20"
           >
              {isPlaying ? <Pause size={18} fill="black" /> : <Play size={18} fill="black" className="ml-1" />}
           </button>
           <button className="text-zinc-200 hover:text-white transition-colors"><SkipForward size={24} fill="currentColor" /></button>
           <button className="text-zinc-400 hover:text-white transition-colors"><Repeat size={18} /></button>
        </div>
        {/* Progress Bar */}
        <div className="w-full flex items-center gap-2 text-[10px] font-mono text-zinc-500">
           <span>1:12</span>
           <div className="flex-1 h-1 bg-zinc-800 rounded-full relative group cursor-pointer">
              <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-white rounded-full group-hover:bg-green-500 transition-colors"></div>
              <div className="absolute left-1/3 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full opacity-0 group-hover:opacity-100 shadow transition-opacity"></div>
           </div>
           <span>{track.duration}</span>
        </div>
     </div>

     <div className="flex items-center gap-3 pr-4">
        <Mic2 size={18} className="text-zinc-400 hover:text-white cursor-pointer" />
        <div className="w-20 hidden sm:flex items-center gap-2 group">
           <Volume2 size={18} className="text-zinc-400 group-hover:text-white" />
           <div className="flex-1 h-1 bg-zinc-800 rounded-full">
              <div className="w-2/3 h-full bg-zinc-400 group-hover:bg-white rounded-full"></div>
           </div>
        </div>
        <Cast size={18} className="text-zinc-400 hover:text-white cursor-pointer" />
     </div>
  </div>
);

// 6. MOBILE NAV (Bottom)
const MobileNav = () => (
   <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-black/90 border-t border-white/10 flex justify-around items-center px-4 z-40 backdrop-blur-xl">
      <div className="flex flex-col items-center gap-1 text-white"><Home size={20} /><span className="text-[10px]">Home</span></div>
      <div className="flex flex-col items-center gap-1 text-zinc-500"><Search size={20} /><span className="text-[10px]">Search</span></div>
      <div className="flex flex-col items-center gap-1 text-zinc-500"><Library size={20} /><span className="text-[10px]">Library</span></div>
   </div>
);

// --- MAIN PAGE ---
const DashboardThirteen = () => {
  const [activeTrackId, setActiveTrackId] = useState(1);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentTrack = tracks.find(t => t.id === activeTrackId);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-indigo-500/30 overflow-hidden relative">
      
      {/* Background Ambience */}
      <div className="fixed inset-0 z-0 pointer-events-none">
         <div className="absolute inset-0 bg-black/60 z-10 backdrop-blur-[100px]"></div>
         <img src={currentTrack.cover} className="w-full h-full object-cover opacity-50 scale-110 transition-all duration-[2s]" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay z-20"></div>
      </div>

      <div className="flex h-screen relative z-10">
         <Sidebar />
         
         <div className="flex-1 flex flex-col min-w-0 h-full">
            <Header />
            <main className="flex-1 overflow-y-auto pb-40 scrollbar-thin scrollbar-thumb-zinc-800">
               <AlbumHero track={currentTrack} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
               <FilterPills />
               <TrackList activeTrackId={activeTrackId} setActiveTrackId={setActiveTrackId} isPlaying={isPlaying} />
            </main>
         </div>

         <RightPanel track={currentTrack} />
      </div>

      <FloatingPlayer track={currentTrack} isPlaying={isPlaying} setIsPlaying={setIsPlaying} />
      <MobileNav />
    </div>
  );
};

export default DashboardThirteen;