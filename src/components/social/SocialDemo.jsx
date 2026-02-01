import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Users, MessageCircle, Heart, Share2, MoreHorizontal, 
  Send, Image, Smile, ThumbsUp, Bell, UserPlus, 
  Check, X, Mic, Video, Globe, Shield
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Users size={14} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. PROFILE CARD (Hover Effect) ---
const ProfileCard = () => {
  return (
    <div className="group w-72 bg-zinc-900 border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all">
       <div className="h-24 bg-gradient-to-r from-blue-600 to-purple-600 relative">
          <div className="absolute -bottom-8 left-6 w-16 h-16 rounded-full border-4 border-zinc-900 overflow-hidden">
             <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200" className="w-full h-full object-cover" />
          </div>
       </div>
       <div className="pt-10 px-6 pb-6">
          <div className="flex justify-between items-start mb-2">
             <div>
                <h3 className="text-white font-bold text-lg">Sarah Jenkins</h3>
                <p className="text-zinc-500 text-sm">@sarah_design</p>
             </div>
             <button className="px-4 py-1.5 bg-white text-black text-xs font-bold rounded-full hover:bg-zinc-200 transition-colors">Follow</button>
          </div>
          <p className="text-zinc-400 text-sm mb-4">Building digital experiences. 🎨 UI/UX Designer at TechFlow.</p>
          <div className="flex gap-4 text-xs font-bold text-white">
             <span>1.2k <span className="text-zinc-500 font-normal">Following</span></span>
             <span>8.5k <span className="text-zinc-500 font-normal">Followers</span></span>
          </div>
       </div>
    </div>
  );
};

// --- 2. STORIES RING (Instagram Style) ---
const StoryCircle = () => {
  const [viewed, setViewed] = useState(false);
  return (
    <div className="flex flex-col items-center gap-2 cursor-pointer group" onClick={() => setViewed(true)}>
       <div className={`p-[3px] rounded-full transition-all ${viewed ? "bg-zinc-700" : "bg-gradient-to-tr from-yellow-500 via-red-500 to-purple-500 group-hover:scale-105"}`}>
          <div className="p-0.5 bg-black rounded-full">
             <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" className="w-14 h-14 rounded-full object-cover border-2 border-black" />
          </div>
       </div>
       <span className={`text-xs ${viewed ? "text-zinc-500" : "text-white font-medium"}`}>Your Story</span>
    </div>
  );
};

// --- 3. CHAT BUBBLES ---
const ChatInterface = () => {
  return (
    <div className="w-full max-w-sm flex flex-col gap-3">
       {/* Received */}
       <div className="flex items-end gap-2">
          <img src="https://i.pravatar.cc/100?img=3" className="w-6 h-6 rounded-full mb-1" />
          <div className="bg-zinc-800 text-zinc-200 px-4 py-2 rounded-2xl rounded-bl-none text-sm max-w-[80%]">
             Hey! Did you see the new update? 🚀
          </div>
       </div>
       {/* Sent */}
       <div className="flex items-end gap-2 justify-end">
          <div className="bg-blue-600 text-white px-4 py-2 rounded-2xl rounded-br-none text-sm max-w-[80%]">
             Yeah, the new UI looks sick!
          </div>
       </div>
       {/* Typing Indicator */}
       <div className="flex items-center gap-1 ml-8">
          <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce"></div>
          <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce delay-100"></div>
          <div className="w-1.5 h-1.5 bg-zinc-600 rounded-full animate-bounce delay-200"></div>
       </div>
    </div>
  );
};

// --- 4. INTERACTIVE FOLLOW BUTTON ---
const FollowButton = () => {
   const [state, setState] = useState("follow"); // follow, following, unfollow
   
   return (
      <button 
         onClick={() => setState(state === "follow" ? "following" : "follow")}
         onMouseEnter={() => state === "following" && setState("unfollow")}
         onMouseLeave={() => state === "unfollow" && setState("following")}
         className={`w-32 h-10 rounded-full text-sm font-bold transition-all duration-200 flex items-center justify-center gap-2 ${
            state === "follow" ? "bg-white text-black hover:bg-zinc-200" :
            state === "unfollow" ? "bg-red-500/10 text-red-500 border border-red-500/20" :
            "bg-zinc-900 text-white border border-white/10"
         }`}
      >
         {state === "follow" && <><UserPlus size={16} /> Follow</>}
         {state === "following" && "Following"}
         {state === "unfollow" && "Unfollow"}
      </button>
   );
};

// --- 5. REACTION DOCK (Facebook Style) ---
const ReactionDock = () => {
   return (
      <div className="group relative">
         <button className="flex items-center gap-2 text-zinc-400 hover:text-blue-500 transition-colors font-medium text-sm">
            <ThumbsUp size={18} /> Like
         </button>
         
         <div className="absolute bottom-full left-0 mb-2 p-2 bg-zinc-800 border border-white/10 rounded-full flex gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 pointer-events-none group-hover:pointer-events-auto shadow-xl">
            {["👍", "❤️", "😂", "😮", "😢", "😡"].map((emoji, i) => (
               <button key={i} className="w-8 h-8 flex items-center justify-center text-xl hover:scale-125 transition-transform origin-bottom">
                  {emoji}
               </button>
            ))}
         </div>
      </div>
   );
};

// --- 6. NESTED COMMENT THREAD ---
const CommentThread = () => {
   return (
      <div className="w-full max-w-md">
         {/* Parent Comment */}
         <div className="flex gap-3">
            <img src="https://i.pravatar.cc/100?img=12" className="w-8 h-8 rounded-full" />
            <div>
               <div className="bg-zinc-900 p-3 rounded-xl rounded-tl-none border border-white/5">
                  <div className="flex items-center gap-2 mb-1">
                     <span className="text-sm font-bold text-white">Alex Chen</span>
                     <span className="text-xs text-zinc-500">2h ago</span>
                  </div>
                  <p className="text-sm text-zinc-300">This design system is incredibly flexible. Love the dark mode default.</p>
               </div>
               <div className="flex gap-4 mt-1 ml-1 text-xs font-bold text-zinc-500">
                  <button className="hover:text-white">Like</button>
                  <button className="hover:text-white">Reply</button>
               </div>
               
               {/* Nested Reply */}
               <div className="flex gap-3 mt-4 relative">
                  <div className="absolute -left-5 -top-6 bottom-4 w-4 border-l-2 border-b-2 border-zinc-800 rounded-bl-xl"></div>
                  <img src="https://i.pravatar.cc/100?img=5" className="w-6 h-6 rounded-full" />
                  <div className="flex-1">
                     <div className="bg-zinc-900 p-3 rounded-xl rounded-tl-none border border-white/5">
                         <span className="text-sm font-bold text-white block mb-1">Dev Team</span>
                        <p className="text-sm text-zinc-300">Thanks Alex! We spent a lot of time on the color tokens.</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

// --- 7. AVATAR STACK (Overlap) ---
const AvatarStack = () => {
   return (
      <div className="flex items-center -space-x-3">
         {[1,2,3,4].map(i => (
            <img 
               key={i} 
               src={`https://i.pravatar.cc/100?img=${i+20}`} 
               className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] hover:-translate-y-1 transition-transform cursor-pointer"
            />
         ))}
         <div className="w-10 h-10 rounded-full border-2 border-[#0a0a0a] bg-zinc-800 flex items-center justify-center text-xs font-bold text-white hover:bg-zinc-700 cursor-pointer">
            +42
         </div>
      </div>
   );
};

// --- 8. ACTIVITY FEED ITEM ---
const ActivityItem = () => {
   return (
      <div className="w-full flex gap-4 p-4 hover:bg-white/5 rounded-xl transition-colors cursor-pointer group">
         <div className="relative">
            <img src="https://i.pravatar.cc/100?img=8" className="w-10 h-10 rounded-full" />
            <div className="absolute -bottom-1 -right-1 bg-black p-0.5 rounded-full">
               <div className="bg-blue-500 p-1 rounded-full"><MessageCircle size={10} fill="white" className="text-white" /></div>
            </div>
         </div>
         <div className="flex-1">
            <p className="text-sm text-zinc-300">
               <span className="font-bold text-white">Jason Derulo</span> commented on <span className="font-bold text-white">Project X</span>
            </p>
            <p className="text-xs text-zinc-500 mt-1">"Looks great, let's ship it!" • 2m ago</p>
         </div>
         <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 opacity-100 group-hover:opacity-0 transition-opacity"></div>
      </div>
   );
};

// --- 9. POLL WIDGET ---
const PollWidget = () => {
   const [voted, setVoted] = useState(null);
   const options = [
      { id: 1, label: "React", percent: 45 },
      { id: 2, label: "Vue", percent: 20 },
      { id: 3, label: "Svelte", percent: 35 },
   ];

   return (
      <div className="w-full max-w-xs bg-zinc-900 border border-white/10 rounded-xl p-4">
         <h4 className="text-sm font-bold text-white mb-4">Favorite Framework?</h4>
         <div className="space-y-2">
            {options.map((opt) => (
               <button 
                  key={opt.id}
                  onClick={() => setVoted(opt.id)}
                  className="w-full relative h-10 rounded-lg overflow-hidden border border-white/5 hover:border-white/20 transition-colors"
               >
                  {/* Background Bar */}
                  {voted && (
                     <motion.div 
                        initial={{ width: 0 }} 
                        animate={{ width: `${opt.percent}%` }}
                        className={`absolute inset-y-0 left-0 ${voted === opt.id ? "bg-emerald-500/20" : "bg-zinc-800"}`} 
                     />
                  )}
                  {/* Text Layer */}
                  <div className="absolute inset-0 flex items-center justify-between px-3 text-sm z-10">
                     <span className={voted === opt.id ? "text-emerald-400 font-bold" : "text-zinc-300"}>{opt.label}</span>
                     {voted && <span className="text-xs text-zinc-500">{opt.percent}%</span>}
                  </div>
               </button>
            ))}
         </div>
         <p className="text-xs text-zinc-600 mt-3 text-center">1,240 votes • 2 hours left</p>
      </div>
   );
};

// --- 10. FRIEND REQUEST CARD ---
const FriendRequest = () => {
   return (
      <div className="flex items-center gap-3 p-3 bg-zinc-900 border border-white/10 rounded-xl w-full max-w-sm">
         <img src="https://i.pravatar.cc/100?img=33" className="w-12 h-12 rounded-full" />
         <div className="flex-1">
            <h4 className="text-sm font-bold text-white">David Miller</h4>
            <p className="text-xs text-zinc-500">12 mutual friends</p>
         </div>
         <div className="flex gap-2">
            <button className="p-2 bg-emerald-500 text-black rounded-full hover:bg-emerald-400"><Check size={16} /></button>
            <button className="p-2 bg-zinc-800 text-zinc-400 rounded-full hover:bg-zinc-700 hover:text-white"><X size={16} /></button>
         </div>
      </div>
   );
};

// --- 11. ONLINE STATUS ---
const StatusIndicator = () => {
   return (
      <div className="flex gap-4">
         <div className="relative">
            <img src="https://i.pravatar.cc/100?img=1" className="w-10 h-10 rounded-full" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 border-2 border-black rounded-full"></div>
         </div>
         <div className="relative">
            <img src="https://i.pravatar.cc/100?img=2" className="w-10 h-10 rounded-full grayscale opacity-50" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-zinc-500 border-2 border-black rounded-full"></div>
         </div>
         <div className="relative">
            <img src="https://i.pravatar.cc/100?img=3" className="w-10 h-10 rounded-full" />
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-yellow-500 border-2 border-black rounded-full flex items-center justify-center">
               <div className="w-1 h-1 bg-black rounded-full"></div>
            </div>
         </div>
      </div>
   );
};

// --- 12. LIVE BADGE ---
const LiveBadge = () => {
   return (
      <div className="relative inline-flex items-center justify-center px-4 py-1.5 bg-red-600 rounded-full overflow-hidden">
         <div className="absolute inset-0 bg-red-500 animate-pulse"></div>
         <div className="relative z-10 flex items-center gap-2 text-white text-xs font-bold uppercase tracking-widest">
            <div className="w-2 h-2 bg-white rounded-full"></div>
            Live
         </div>
      </div>
   );
};

// --- 13. SHARE GRID ---
const ShareModal = () => {
   const apps = [
      { color: "bg-blue-500", label: "Twitter" },
      { color: "bg-blue-700", label: "Facebook" },
      { color: "bg-pink-600", label: "Instagram" },
      { color: "bg-green-500", label: "WhatsApp" },
   ];
   return (
      <div className="w-64 bg-zinc-900 border border-white/10 rounded-xl p-4">
         <h4 className="text-sm font-bold text-white mb-4">Share to</h4>
         <div className="grid grid-cols-4 gap-4 mb-4">
            {apps.map((app, i) => (
               <div key={i} className="flex flex-col items-center gap-2 cursor-pointer group">
                  <div className={`w-10 h-10 rounded-full ${app.color} flex items-center justify-center text-white group-hover:scale-110 transition-transform`}>
                     <Share2 size={16} />
                  </div>
               </div>
            ))}
         </div>
         <div className="flex bg-black border border-white/10 rounded-lg p-2 items-center">
            <span className="text-xs text-zinc-500 truncate flex-1">vault.ui/share/x8d...</span>
            <button className="text-xs font-bold text-white hover:text-emerald-400">Copy</button>
         </div>
      </div>
   );
};

// --- 14. STATUS UPDATE INPUT ---
const ComposeInput = () => {
   return (
      <div className="w-full bg-zinc-900 border border-white/10 rounded-xl p-4 focus-within:border-white/30 transition-colors">
         <div className="flex gap-3">
            <img src="https://i.pravatar.cc/100?img=11" className="w-10 h-10 rounded-full" />
            <div className="flex-1">
               <textarea placeholder="What's on your mind?" className="w-full bg-transparent text-white outline-none resize-none h-16 text-sm placeholder:text-zinc-600" />
               <div className="flex justify-between items-center pt-2 border-t border-white/5">
                  <div className="flex gap-2 text-zinc-400">
                     <button className="hover:text-emerald-400 p-1.5 hover:bg-white/5 rounded-lg"><Image size={18} /></button>
                     <button className="hover:text-blue-400 p-1.5 hover:bg-white/5 rounded-lg"><Smile size={18} /></button>
                  </div>
                  <button className="px-4 py-1.5 bg-white text-black text-sm font-bold rounded-full hover:bg-zinc-200">Post</button>
               </div>
            </div>
         </div>
      </div>
   );
};

// --- 15. VERIFIED BADGE (Tooltip) ---
const VerifiedBadge = () => {
   return (
      <div className="flex items-center gap-1 group relative cursor-help">
         <h4 className="text-white font-bold text-lg">Elon Musk</h4>
         <Shield size={16} className="text-blue-400 fill-blue-400/20" />
         
         <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 px-3 py-1 bg-black border border-white/10 rounded text-xs text-zinc-300 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Verified Account
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const SocialDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">Social <span className="text-zinc-600">& Community.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">User profiles, activity feeds, messaging, and engagement tools.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Profile Card"><ProfileCard /></Section>
           <Section title="02 — Story Circle"><StoryCircle /></Section>
           <Section title="03 — Chat Bubbles"><ChatInterface /></Section>
           <Section title="04 — Reaction Dock"><ReactionDock /></Section>
           <Section title="05 — Follow Button"><FollowButton /></Section>
           <Section title="06 — Comment Thread" className="lg:col-span-2"><CommentThread /></Section>
           <Section title="07 — Avatar Stack"><AvatarStack /></Section>
           <Section title="08 — Activity Feed"><div className="w-full space-y-2"><ActivityItem /><ActivityItem /></div></Section>
           <Section title="09 — Poll Widget"><PollWidget /></Section>
           <Section title="10 — Friend Request"><FriendRequest /></Section>
           <Section title="11 — Status Indicators"><StatusIndicator /></Section>
           <Section title="12 — Live Badge"><LiveBadge /></Section>
           <Section title="13 — Share Modal"><ShareModal /></Section>
           <Section title="14 — Compose Input" className="lg:col-span-2"><ComposeInput /></Section>
           <Section title="15 — Verified Badge"><VerifiedBadge /></Section>
        </div>
      </div>
    </div>
  );
};

export default SocialDemo;