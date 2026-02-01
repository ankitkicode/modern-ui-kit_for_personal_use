import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Twitch, Calendar, Trophy, Crosshair, Map, ChevronRight } from "lucide-react";

// --- MOCK DATA ---
const matches = [
  {
    id: 1,
    game: "Valorant",
    tournament: "Champions Tour 2025",
    team1: "NEXUS",
    team2: "CLOUD9",
    score: "1 - 1",
    status: "LIVE",
    time: "NOW",
    logo1: "bg-red-600",
    logo2: "bg-blue-600"
  },
  {
    id: 2,
    game: "CS:GO 2",
    tournament: "Major Stockholm",
    team1: "NEXUS",
    team2: "NAVI",
    score: "2 - 0",
    status: "RESULT",
    time: "Yesterday",
    logo1: "bg-red-600",
    logo2: "bg-yellow-500"
  },
  {
    id: 3,
    game: "League of Legends",
    tournament: "World Championship",
    team1: "NEXUS",
    team2: "T1",
    score: "VS",
    status: "UPCOMING",
    time: "Oct 24, 20:00 EST",
    logo1: "bg-red-600",
    logo2: "bg-slate-800"
  },
  {
    id: 4,
    game: "Rocket League",
    tournament: "RLCS Winter Major",
    team1: "NEXUS",
    team2: "G2",
    score: "VS",
    status: "UPCOMING",
    time: "Oct 26, 14:00 EST",
    logo1: "bg-red-600",
    logo2: "bg-gray-600"
  },
];

const tabs = ["Upcoming", "Results", "Bracket"];

// --- COMPONENT: Match Ticket ---
const MatchTicket = ({ match }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative w-full h-32 md:h-24 bg-[#111] border-l-4 border-[#ff003c] flex flex-col md:flex-row items-center overflow-hidden hover:bg-[#161616] transition-colors cursor-pointer"
    >
      {/* Background Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#ff003c]/10 to-transparent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 skew-x-12"></div>

      {/* --- Date & Game Info (Left) --- */}
      <div className="w-full md:w-1/4 h-full flex flex-col justify-center px-6 border-b md:border-b-0 md:border-r border-white/5 relative z-10">
         <div className="flex items-center gap-2 mb-1">
            {match.game === "Valorant" ? <Crosshair size={14} className="text-zinc-500" /> : <Trophy size={14} className="text-zinc-500" />}
            <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 group-hover:text-white transition-colors">{match.game}</span>
         </div>
         <div className="font-bold text-sm text-zinc-300">{match.tournament}</div>
         
         {/* Live Indicator */}
         {match.status === "LIVE" && (
            <div className="absolute top-2 right-2 md:top-auto md:bottom-2 md:right-auto flex items-center gap-1.5 px-2 py-0.5 bg-red-500/20 rounded text-[10px] font-bold text-red-500 animate-pulse">
               <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> LIVE
            </div>
         )}
      </div>

      {/* --- Teams (Center) --- */}
      <div className="flex-1 h-full flex items-center justify-center gap-4 md:gap-12 px-4 relative z-10 py-4 md:py-0">
         
         {/* Team 1 */}
         <div className="flex items-center gap-4 w-1/3 justify-end">
            <span className="text-xl font-black italic tracking-tighter hidden md:block">{match.team1}</span>
            <div className={`w-10 h-10 ${match.logo1} rounded-sm transform -skew-x-12 flex items-center justify-center font-bold text-xs`}>NX</div>
         </div>

         {/* Score / VS */}
         <div className="w-20 text-center">
            {match.status === "UPCOMING" ? (
               <div className="text-2xl font-black italic text-zinc-600 group-hover:text-[#ff003c] transition-colors glitch-text" data-text="VS">VS</div>
            ) : (
               <div className="text-2xl font-black text-white bg-zinc-800 px-3 py-1 rounded transform -skew-x-12 border border-zinc-700">
                  <span className="block transform skew-x-12">{match.score}</span>
               </div>
            )}
         </div>

         {/* Team 2 */}
         <div className="flex items-center gap-4 w-1/3 justify-start">
            <div className={`w-10 h-10 ${match.logo2} rounded-sm transform -skew-x-12 flex items-center justify-center font-bold text-xs`}>OP</div>
            <span className="text-xl font-black italic tracking-tighter text-zinc-500 group-hover:text-white transition-colors hidden md:block">{match.team2}</span>
         </div>

      </div>

      {/* --- Action / Time (Right) --- */}
      <div className="w-full md:w-1/5 h-full flex items-center justify-between md:justify-center px-6 border-t md:border-t-0 md:border-l border-white/5 relative z-10 bg-[#0a0a0a] md:bg-transparent">
         <div className="text-right mr-4">
            <span className="block font-bold text-white text-sm">{match.time}</span>
            <span className="block text-[10px] text-zinc-500 uppercase tracking-wider">Start Time</span>
         </div>
         <button className="w-10 h-10 bg-[#ff003c] flex items-center justify-center text-white transform -skew-x-12 hover:scale-110 transition-transform">
            {match.status === "LIVE" ? <Twitch size={20} className="transform skew-x-12" /> : <ChevronRight size={24} className="transform skew-x-12" />}
         </button>
      </div>

    </motion.div>
  );
};

// --- MAIN SECTION ---
const Schedule5 = () => {
  const [activeTab, setActiveTab] = useState("Upcoming");

  return (
    <section className="bg-[#050505] py-32 px-4 relative overflow-hidden">
      
      {/* Background Map Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] border-2 border-white/20 rounded-full opacity-20"></div>
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] border border-dashed border-white/20 rounded-full opacity-20 animate-spin-slow"></div>
         <Map className="absolute top-10 right-10 text-white w-96 h-96 opacity-10" />
      </div>

      <div className="max-w-[1200px] mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
           <div>
              <h2 className="text-5xl md:text-7xl font-black italic uppercase text-white tracking-tighter mb-2">
                 Battle <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#ff003c] to-purple-600">Logs</span>
              </h2>
              <div className="h-1 w-32 bg-[#ff003c] transform -skew-x-12"></div>
           </div>

           {/* Tactical Tabs */}
           <div className="flex gap-2 bg-[#111] p-1 transform -skew-x-12 border border-zinc-800">
              {tabs.map(tab => (
                 <button 
                   key={tab}
                   onClick={() => setActiveTab(tab)}
                   className={`px-6 py-2 font-bold uppercase text-sm tracking-wider transition-all ${
                      activeTab === tab 
                      ? "bg-white text-black shadow-[0_0_15px_rgba(255,255,255,0.5)]" 
                      : "text-zinc-500 hover:text-white hover:bg-zinc-800"
                   }`}
                 >
                    <span className="block transform skew-x-12">{tab}</span>
                 </button>
              ))}
           </div>
        </div>

        {/* Schedule List */}
        <div className="flex flex-col gap-4">
           {matches.map((match) => (
              <MatchTicket key={match.id} match={match} />
           ))}
        </div>

        {/* Full Schedule Link */}
        <div className="mt-12 text-center">
           <a href="#" className="inline-block text-zinc-500 font-bold uppercase tracking-widest text-sm hover:text-[#ff003c] transition-colors group">
              View Full Season Schedule 
              <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
           </a>
        </div>

      </div>

      <style jsx>{`
         .glitch-text:hover {
            animation: glitch 0.3s cubic-bezier(.25, .46, .45, .94) both infinite;
            color: #ff003c;
         }
         @keyframes glitch {
            0% { transform: translate(0); }
            20% { transform: translate(-2px, 2px); }
            40% { transform: translate(-2px, -2px); }
            60% { transform: translate(2px, 2px); }
            80% { transform: translate(2px, -2px); }
            100% { transform: translate(0); }
         }
         @keyframes spin-slow {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
         }
         .animate-spin-slow {
            animation: spin-slow 20s linear infinite;
         }
      `}</style>
    </section>
  );
};

export default Schedule5;