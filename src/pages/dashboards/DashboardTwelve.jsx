import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, MessageCircle, Share2, TrendingUp, 
  Users, Calendar, Image as ImageIcon, Video, 
  Settings, Plus, Search, Bell, MoreHorizontal,
  ArrowUpRight, Smartphone, Eye, BarChart3,
  Menu, X, Hash, Clock,
  ArrowRight
} from "lucide-react";

// --- MOCK DATA ---
const posts = [
  { id: 1, type: "Reel", views: "1.2M", likes: "84k", comments: "1.2k", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80" },
  { id: 2, type: "Post", views: "45k", likes: "12k", comments: "340", img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&q=80" },
  { id: 3, type: "Carousel", views: "89k", likes: "21k", comments: "890", img: "https://images.unsplash.com/photo-1529139574466-a302c27e3844?w=600&q=80" },
  { id: 4, type: "Reel", views: "2.1M", likes: "150k", comments: "4.5k", img: "https://images.unsplash.com/photo-1488161628813-99c974fc5bcd?w=600&q=80" },
  { id: 5, type: "Post", views: "12k", likes: "3k", comments: "120", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },
  { id: 6, type: "Story", views: "5k", likes: "800", comments: "45", img: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=600&q=80" },
];

const platforms = [
  { name: "Instagram", followers: "124.5K", growth: "+1.2%", color: "from-pink-500 via-red-500 to-yellow-500", icon: ImageIcon },
  { name: "TikTok", followers: "850.2K", growth: "+12.5%", color: "from-cyan-400 to-blue-600", icon: Video },
  { name: "YouTube", followers: "45.2K", growth: "+0.8%", color: "from-red-600 to-red-800", icon: PlayIcon },
];

const hashtags = ["#design", "#uiux", "#creative", "#viral", "#trending", "#art"];

// Dummy icon for YouTube
function PlayIcon(props) { return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"/></svg> }

// --- GLOBAL ASSETS ---
const BackgroundNoise = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
);

// --- COMPONENTS ---

// 1. RESPONSIVE SIDEBAR
const Sidebar = ({ isOpen, onClose }) => {
  const content = (
    <div className="h-full flex flex-col bg-black/95 backdrop-blur-xl border-r border-white/10 w-64">
      <div className="h-24 flex items-center px-8 border-b border-white/5">
        <div className="w-10 h-10 bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500 rounded-xl flex items-center justify-center shadow-lg shadow-pink-500/20">
          <TrendingUp size={20} className="text-white" />
        </div>
        <span className="ml-3 font-bold text-white text-xl tracking-tight">Creator<span className="text-pink-500">.io</span></span>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <NavItem icon={BarChart3} label="Overview" active />
        <NavItem icon={ImageIcon} label="Content" />
        <NavItem icon={Users} label="Audience" />
        <NavItem icon={MessageCircle} label="Messages" badge="12" />
        <NavItem icon={Calendar} label="Schedule" />
        <div className="pt-6 px-4 pb-2 text-xs font-bold text-zinc-500 uppercase tracking-wider">Tools</div>
        <NavItem icon={Search} label="Trend Finder" />
        <NavItem icon={Settings} label="Settings" />
      </nav>

      {/* Pro Card */}
      <div className="p-4">
         <div className="bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl p-4 text-center relative overflow-hidden">
            <h4 className="text-white font-bold text-sm relative z-10">Go Pro</h4>
            <p className="text-pink-100 text-xs mt-1 mb-3 relative z-10">Unlock advanced analytics</p>
            <button className="w-full py-2 bg-white text-pink-600 font-bold text-xs rounded-lg hover:bg-pink-50 transition-colors relative z-10">Upgrade</button>
            <div className="absolute top-0 right-0 w-20 h-20 bg-white/20 rounded-full blur-xl -mr-6 -mt-6"></div>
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
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/80 z-50 lg:hidden backdrop-blur-sm" />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "spring", damping: 25, stiffness: 200 }} className="fixed inset-y-0 left-0 z-50 lg:hidden">
              {content}
              <button onClick={onClose} className="absolute top-4 right-4 text-white"><X size={24} /></button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const NavItem = ({ icon: Icon, label, active, badge }) => (
  <button className={`w-full flex items-center gap-3 p-3.5 rounded-2xl transition-all group ${active ? "bg-white text-black font-bold" : "text-zinc-400 hover:bg-white/5 hover:text-white"}`}>
    <Icon size={20} />
    <span className="text-sm">{label}</span>
    {badge && <span className="ml-auto bg-pink-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{badge}</span>}
  </button>
);

// 2. HEADER
const Header = ({ onMenuClick }) => (
  <header className="h-20 lg:h-24 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40 bg-black/80 backdrop-blur-xl border-b border-white/5">
    <div className="flex items-center gap-4">
      <button onClick={onMenuClick} className="lg:hidden p-2 -ml-2 text-zinc-400 hover:text-white"><Menu size={24} /></button>
      <h1 className="text-xl lg:text-2xl font-bold text-white">Dashboard</h1>
      <div className="hidden md:flex items-center gap-2 bg-zinc-900/80 px-3 py-1.5 rounded-full border border-white/5">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
        <span className="text-xs font-medium text-zinc-300">Live: 1.2k viewing</span>
      </div>
    </div>
    
    <div className="flex items-center gap-4">
      <button className="h-10 px-6 bg-white text-black font-bold text-sm rounded-full hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.2)]">
        <Plus size={18} /> <span className="hidden sm:inline">Create Post</span>
      </button>
      <div className="w-10 h-10 rounded-full border-2 border-zinc-800 p-0.5 cursor-pointer hover:border-pink-500 transition-colors">
         <img src="https://i.pravatar.cc/100?img=32" className="w-full h-full rounded-full" alt="Profile" />
      </div>
    </div>
  </header>
);

// 3. STAT CARDS (3D Tilt)
const StatCards = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
    {platforms.map((p, i) => (
      <motion.div 
        key={i}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: i * 0.1 }}
        whileHover={{ y: -5, scale: 1.02 }}
        className={`relative overflow-hidden rounded-[2rem] p-6 lg:p-8 bg-gradient-to-br ${p.color} shadow-2xl group cursor-pointer`}
      >
        <div className="relative z-10 flex flex-col h-full justify-between">
           <div className="flex justify-between items-start mb-8">
              <div className="bg-white/20 backdrop-blur-md w-12 h-12 rounded-2xl flex items-center justify-center text-white border border-white/10">
                 <p.icon size={24} />
              </div>
              <div className="bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs font-bold flex items-center gap-1 border border-white/10">
                 <TrendingUp size={12} /> {p.growth}
              </div>
           </div>
           
           <div>
              <p className="text-white/80 text-sm font-medium mb-1">{p.name} Followers</p>
              <h3 className="text-4xl lg:text-5xl font-bold text-white tracking-tight">{p.followers}</h3>
           </div>
        </div>
        
        {/* Decorative Gloss */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 group-hover:bg-white/20 transition-colors"></div>
      </motion.div>
    ))}
  </div>
);

// 4. ENGAGEMENT CHART (Visual Bars)
const EngagementChart = () => (
   <div className="bg-[#0f0f11] rounded-[2rem] p-6 border border-white/5 relative overflow-hidden group">
      <div className="flex justify-between items-center mb-6 relative z-10">
         <h3 className="text-white font-bold text-lg">Engagement Rate</h3>
         <select className="bg-zinc-900 border border-white/10 text-zinc-400 text-xs rounded-lg px-2 py-1 outline-none"><option>Last 7 Days</option></select>
      </div>
      
      <div className="flex items-end justify-between h-40 gap-2 relative z-10">
         {[45, 60, 35, 80, 55, 90, 70].map((h, i) => (
            <div key={i} className="flex-1 bg-zinc-800/50 rounded-t-xl relative overflow-hidden group/bar h-full">
               <motion.div 
                  initial={{ height: 0 }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="absolute bottom-0 w-full bg-gradient-to-t from-pink-600 to-purple-500 rounded-t-xl"
               />
               <div className="absolute bottom-0 w-full h-full bg-white/10 opacity-0 group-hover/bar:opacity-100 transition-opacity"></div>
            </div>
         ))}
      </div>
      
      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-purple-500/10 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
   </div>
);

// 5. CONTENT GRID
const ContentGrid = ({ setActivePost }) => (
  <div>
    <div className="flex justify-between items-end mb-6">
       <div>
          <h3 className="text-xl font-bold text-white">Recent Posts</h3>
          <p className="text-zinc-500 text-sm mt-1">Your top performing content</p>
       </div>
       <button className="text-pink-500 text-sm font-bold hover:text-pink-400 flex items-center gap-1">View All <ArrowRight size={16} /></button>
    </div>
    
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
       {posts.map((post) => (
          <motion.div 
             key={post.id}
             layoutId={`post-${post.id}`}
             onClick={() => setActivePost(post)}
             whileHover={{ y: -5 }}
             className="group relative aspect-[4/5] bg-zinc-900 rounded-[1.5rem] overflow-hidden cursor-pointer border border-white/5 hover:border-pink-500/50 transition-all shadow-xl"
          >
             <img src={post.img} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
             
             {/* Type Badge */}
             <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-white uppercase tracking-wider border border-white/10">
                {post.type}
             </div>

             {/* Hover Stats */}
             <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4 text-white">
                <div className="flex items-center gap-2 font-bold text-lg"><Heart size={20} fill="white" className="text-pink-500" /> {post.likes}</div>
                <div className="flex items-center gap-2 font-bold text-lg"><MessageCircle size={20} fill="white" /> {post.comments}</div>
             </div>
             
             {/* Bottom Info */}
             <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black via-black/50 to-transparent opacity-100 group-hover:opacity-0 transition-opacity">
                <div className="flex items-center gap-1 text-xs text-white font-medium">
                   <Eye size={14} /> {post.views} Views
                </div>
             </div>
          </motion.div>
       ))}
    </div>
  </div>
);

// 6. PHONE PREVIEW WIDGET
const PhonePreview = ({ activePost }) => {
   if (!activePost) return (
      <div className="h-full flex flex-col items-center justify-center text-zinc-600 text-sm p-8 text-center border border-dashed border-zinc-800 rounded-3xl">
         <Smartphone size={48} className="mb-4 opacity-50" />
         <p>Select a post to see live preview</p>
      </div>
   );

   return (
      <div className="flex flex-col items-center sticky top-24">
         <div className="w-[300px] h-[600px] border-[8px] border-zinc-900 rounded-[3.5rem] bg-black relative overflow-hidden shadow-2xl ring-1 ring-white/10">
            {/* Dynamic Island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 h-7 w-24 bg-black rounded-full z-20"></div>
            
            <div className="relative w-full h-full">
               <img src={activePost.img} className="w-full h-full object-cover" />
               
               {/* UI Overlay */}
               <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-b from-black/20 via-transparent to-black/80">
                  <div className="pt-10 flex justify-between items-center text-white px-2">
                     <span className="text-sm font-bold drop-shadow-md">Reels</span>
                     <Video size={20} className="drop-shadow-md" />
                  </div>
                  
                  <div className="space-y-4 pb-4">
                     <div className="absolute right-4 bottom-24 flex flex-col gap-6 items-center">
                        <ActionIcon icon={Heart} label={activePost.likes} filled />
                        <ActionIcon icon={MessageCircle} label={activePost.comments} />
                        <ActionIcon icon={Share2} label="Share" />
                     </div>

                     <div className="pr-12 pl-2">
                        <div className="flex items-center gap-2 mb-3">
                           <img src="https://i.pravatar.cc/100?img=32" className="w-9 h-9 rounded-full border-2 border-white" />
                           <span className="text-white text-sm font-bold shadow-black drop-shadow-md">alex_creator</span>
                           <button className="text-white text-[10px] font-bold border border-white/50 px-2 py-1 rounded backdrop-blur-md">Follow</button>
                        </div>
                        <p className="text-white text-sm leading-snug drop-shadow-md line-clamp-2">Creating amazing content for you guys! 🔥 #creator #design</p>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         <p className="text-zinc-500 text-xs mt-6 font-medium uppercase tracking-widest">Live Preview</p>
      </div>
   );
};

const ActionIcon = ({ icon: Icon, label, filled }) => (
   <div className="flex flex-col items-center gap-1">
      <Icon size={28} className={`text-white drop-shadow-lg ${filled ? "fill-white" : ""}`} strokeWidth={2} />
      <span className="text-white text-xs font-bold drop-shadow-lg">{label}</span>
   </div>
);

// 7. HASHTAG CLOUD
const HashtagCloud = () => (
   <div className="bg-[#0f0f11] rounded-[2rem] p-6 border border-white/5 mt-6">
      <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Hash size={18} /> Top Hashtags</h3>
      <div className="flex flex-wrap gap-2">
         {hashtags.map((tag, i) => (
            <span key={i} className="px-3 py-1.5 bg-zinc-900 border border-white/5 rounded-full text-xs font-medium text-zinc-300 hover:text-white hover:border-pink-500/50 hover:bg-pink-500/10 transition-all cursor-pointer">
               {tag}
            </span>
         ))}
      </div>
   </div>
);

// 8. SCHEDULED POSTS
const ScheduledPosts = () => (
   <div className="bg-[#0f0f11] rounded-[2rem] p-6 border border-white/5 mt-6">
      <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Clock size={18} /> Up Next</h3>
      <div className="space-y-4">
         {[1, 2].map((i) => (
            <div key={i} className="flex gap-3 items-center">
               <div className="w-12 h-12 rounded-xl bg-zinc-800 relative overflow-hidden">
                  <img src={`https://images.unsplash.com/photo-${i===1 ? "151" : "152"}...`} className="w-full h-full object-cover opacity-50" /> 
               </div>
               <div>
                  <p className="text-white text-sm font-bold">New Vlog Teaser</p>
                  <p className="text-zinc-500 text-xs">Today, 5:00 PM</p>
               </div>
               <button className="ml-auto text-xs bg-white text-black font-bold px-2 py-1 rounded">Edit</button>
            </div>
         ))}
      </div>
   </div>
);

// --- MAIN PAGE ---
const DashboardTwelve = () => {
  const [activePost, setActivePost] = useState(posts[0]);
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500/30 overflow-x-hidden relative">
      <BackgroundNoise />
      
      <Sidebar isOpen={isSidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="lg:pl-64 flex min-h-screen relative z-10">
         <div className="flex-1 flex flex-col min-w-0">
            <Header onMenuClick={() => setSidebarOpen(true)} />
            
            <main className="p-4 md:p-8 max-w-[1600px] mx-auto w-full pb-20">
               {/* Main Grid Layout */}
               <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
                  
                  {/* Left Content (8 cols) */}
                  <div className="xl:col-span-8 space-y-8">
                     <StatCards />
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <EngagementChart />
                        <div className="space-y-6">
                           <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 rounded-[2rem] p-6 border border-white/10 h-full flex flex-col justify-center items-center text-center relative overflow-hidden">
                              <div className="relative z-10">
                                 <h3 className="text-2xl font-bold text-white mb-2">Viral Alert! 🚀</h3>
                                 <p className="text-purple-200 text-sm mb-4">Your last Reel is performing 3x better than usual.</p>
                                 <button className="px-4 py-2 bg-white text-purple-900 font-bold rounded-lg text-xs hover:bg-purple-50">Boost Post</button>
                              </div>
                              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
                           </div>
                        </div>
                     </div>
                     <ContentGrid setActivePost={setActivePost} />
                  </div>

                  {/* Right Sidebar (4 cols) */}
                  <div className="xl:col-span-4 space-y-6">
                     {/* Sticky Container for Phone */}
                     <div className="xl:sticky xl:top-28 space-y-6">
                        <div className="hidden xl:block">
                           <PhonePreview activePost={activePost} />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-1 gap-6">
                           <HashtagCloud />
                           <ScheduledPosts />
                        </div>
                     </div>
                  </div>

               </div>
            </main>
         </div>
      </div>
    </div>
  );
};

export default DashboardTwelve;