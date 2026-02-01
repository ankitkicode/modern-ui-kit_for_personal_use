import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  BookOpen, Trophy, Flame, Calendar, Layout, 
  Settings, Search, Bell, Play, CheckCircle2, 
  MoreVertical, Clock, Star, Medal, Target, 
  ChevronRight, ArrowRight, Zap, GraduationCap,
  Menu, X, Sparkles
} from "lucide-react";

// --- MOCK DATA ---
const courses = [
  { id: 1, title: "3D Web Animation", instructor: "Bruno Simon", level: "Advanced", progress: 75, total: 24, completed: 18, color: "from-orange-500 to-red-500", img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&q=80" },
  { id: 2, title: "Product Design Mastery", instructor: "Gary Simon", level: "Beginner", progress: 32, total: 40, completed: 12, color: "from-blue-600 to-cyan-500", img: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?w=600&q=80" },
  { id: 3, title: "React Server Components", instructor: "Sarah Drasner", level: "Intermediate", progress: 10, total: 55, completed: 5, color: "from-purple-600 to-pink-600", img: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80" },
  { id: 4, title: "Figma to Code Workflow", instructor: "Code Stack", level: "All Levels", progress: 0, total: 12, completed: 0, color: "from-emerald-500 to-green-500", img: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=600&q=80" },
];

const schedule = [
  { time: "10:00 AM", title: "Figma Workshop", type: "Live", duration: "1h 30m" },
  { time: "02:00 PM", title: "Team Mentorship", type: "Call", duration: "45m" },
  { time: "04:30 PM", title: "Project Submission", type: "Task", duration: "Deadline" },
];

const leaderboard = [
  { name: "Sarah Connor", points: "14,200", img: "32", rank: 1 },
  { name: "You", points: "12,450", img: "11", rank: 2, active: true },
  { name: "Alex Morgan", points: "11,200", img: "33", rank: 3 },
  { name: "John Wick", points: "9,800", img: "12", rank: 4 },
];

// --- GLOBAL ASSETS ---
const BackgroundNoise = () => (
  <div className="absolute inset-0 pointer-events-none opacity-[0.03] mix-blend-overlay z-0" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }}></div>
);

// --- COMPONENTS ---

// 1. MOBILE & DESKTOP SIDEBAR
const Sidebar = ({ isOpen, onClose }) => {
  const sidebarContent = (
    <div className="h-full flex flex-col bg-[#020617] border-r border-slate-800/60 w-72">
      <div className="h-24 flex items-center px-8 border-b border-white/5">
        <div className="w-10 h-10 bg-gradient-to-br from-violet-600 to-indigo-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)]">
          <GraduationCap size={22} className="text-white" />
        </div>
        <span className="ml-3 font-bold text-white text-xl tracking-tight">Skill<span className="text-violet-500">Flow</span></span>
      </div>

      <nav className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
        <NavItem icon={Layout} label="Dashboard" active />
        <NavItem icon={BookOpen} label="My Courses" />
        <NavItem icon={Calendar} label="Schedule" badge="3" />
        <NavItem icon={Trophy} label="Leaderboard" />
        <NavItem icon={Zap} label="Challenges" />
        <div className="pt-6">
           <p className="px-4 text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Settings</p>
           <NavItem icon={Settings} label="Preferences" />
        </div>
      </nav>

      {/* Pro Card */}
      <div className="p-6">
        <div className="bg-gradient-to-br from-violet-900/50 to-indigo-900/50 border border-violet-500/30 rounded-2xl p-4 text-center relative overflow-hidden">
           <div className="absolute top-0 right-0 w-20 h-20 bg-violet-500/20 blur-xl rounded-full"></div>
           <Star className="text-yellow-400 mx-auto mb-2 fill-yellow-400" size={20} />
           <h4 className="text-white font-bold text-sm">Upgrade to Pro</h4>
           <p className="text-violet-200 text-xs mt-1 mb-3">Unlock all 400+ courses</p>
           <button className="w-full py-2 bg-white text-violet-950 font-bold text-xs rounded-lg hover:bg-violet-50 transition-colors">View Plans</button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden xl:block fixed inset-y-0 z-50 w-72">
        {sidebarContent}
      </div>

      {/* Mobile Sidebar (Drawer) */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={onClose}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 xl:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }} 
              animate={{ x: 0 }} 
              exit={{ x: "-100%" }} 
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 left-0 z-50 xl:hidden"
            >
              {sidebarContent}
              <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white md:hidden">
                <X size={24} />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

const NavItem = ({ icon: Icon, label, active, badge }) => (
  <button className={`w-full flex items-center gap-3 p-3.5 rounded-2xl transition-all group relative overflow-hidden ${active ? "text-white" : "text-slate-400 hover:text-white hover:bg-white/5"}`}>
    {active && <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-transparent border-l-2 border-violet-500"></div>}
    <Icon size={20} className={active ? "text-violet-400" : ""} />
    <span className="text-sm font-medium relative z-10">{label}</span>
    {badge && <span className="ml-auto bg-violet-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">{badge}</span>}
  </button>
);

// 2. HEADER
const Header = ({ onMenuClick }) => (
  <header className="h-20 lg:h-24 flex items-center justify-between px-6 lg:px-10 sticky top-0 z-40 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
    <div className="flex items-center gap-4">
      <button onClick={onMenuClick} className="xl:hidden p-2 -ml-2 text-slate-400 hover:text-white">
        <Menu size={24} />
      </button>
      <div>
        <h1 className="text-xl lg:text-2xl font-bold text-white">Hello, Alex! 👋</h1>
        <p className="text-slate-400 text-xs lg:text-sm">You've learned <span className="text-white font-bold">42 minutes</span> today.</p>
      </div>
    </div>
    
    <div className="flex items-center gap-3 lg:gap-6">
      <div className="hidden md:flex items-center bg-[#0f172a] rounded-full p-1 pr-4 border border-white/5 gap-3">
         <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-500">
            <Flame size={16} fill="currentColor" />
         </div>
         <div className="text-xs">
            <span className="block text-white font-bold">12 Day Streak</span>
            <span className="block text-slate-500">Keep it up!</span>
         </div>
      </div>

      <div className="relative hidden lg:block">
         <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
         <input type="text" placeholder="Search courses..." className="bg-[#0f172a] border border-slate-800 rounded-full pl-10 pr-4 py-2.5 text-sm text-white outline-none focus:border-violet-500 transition-colors w-64" />
      </div>

      <button className="relative w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:bg-white/5 transition-colors">
        <Bell size={20} />
        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#020617]"></span>
      </button>
      
      <div className="w-10 h-10 rounded-full border-2 border-slate-800 p-0.5 cursor-pointer hover:border-violet-500 transition-colors">
         <img src="https://i.pravatar.cc/100?img=11" className="w-full h-full rounded-full" alt="Profile" />
      </div>
    </div>
  </header>
);

// 3. MAIN HERO (The "Island")
const HeroCard = () => (
  <div className="relative rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden bg-[#0f172a] border border-white/5 shadow-2xl group">
    {/* Animated Gradient Background */}
    <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-indigo-600/20 opacity-50 group-hover:opacity-70 transition-opacity duration-700"></div>
    <div className="absolute -top-24 -right-24 w-64 lg:w-96 h-64 lg:h-96 bg-violet-600/30 rounded-full blur-[80px] lg:blur-[100px]"></div>
    
    <div className="relative z-10 p-6 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-8 lg:gap-10">
      <div className="max-w-xl space-y-4 lg:space-y-6 text-center md:text-left">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/10 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-xs font-bold text-white uppercase tracking-wide">In Progress</span>
        </div>
        
        <div>
           <h2 className="text-3xl lg:text-5xl font-bold text-white leading-[1.1] mb-2">3D Web Animation</h2>
           <p className="text-slate-400 text-sm lg:text-lg">Chapter 4: Physics & Interactions with Three.js</p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
          <button className="h-12 px-8 bg-white text-black font-bold rounded-xl hover:scale-105 transition-transform flex items-center gap-2 shadow-[0_0_20px_rgba(255,255,255,0.3)] w-full sm:w-auto justify-center">
            <Play size={18} fill="black" /> Continue Lesson
          </button>
          <button className="h-12 w-12 rounded-xl border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-colors hidden sm:flex">
             <MoreVertical size={20} />
          </button>
        </div>
      </div>

      {/* Circular Progress (Responsive) */}
      <div className="relative w-40 h-40 lg:w-48 lg:h-48 flex items-center justify-center shrink-0">
         <div className="absolute inset-0 bg-white/5 rounded-full backdrop-blur-sm border border-white/5"></div>
         <svg className="w-full h-full -rotate-90 p-2">
            <circle cx="50%" cy="50%" r="45%" stroke="#1e293b" strokeWidth="8" fill="none" />
            <motion.circle 
               cx="50%" cy="50%" r="45%" stroke="url(#gradient)" strokeWidth="8" fill="none" 
               strokeDasharray="283" initial={{ strokeDashoffset: 283 }} animate={{ strokeDashoffset: 283 - (283 * 0.75) }} 
               transition={{ duration: 1.5, delay: 0.5 }} strokeLinecap="round"
            />
            <defs>
               <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
               </linearGradient>
            </defs>
         </svg>
         <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
            <span className="text-3xl lg:text-4xl font-bold">75%</span>
            <span className="text-[10px] lg:text-xs text-slate-400 uppercase tracking-widest mt-1">Complete</span>
         </div>
      </div>
    </div>
  </div>
);

// 4. STATS STRIP
const StatsStrip = () => (
  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
    {[
      { label: "Hours Spent", value: "24.5h", icon: Clock, color: "text-blue-400", bg: "bg-blue-400/10" },
      { label: "Skills Gained", value: "12", icon: Target, color: "text-orange-400", bg: "bg-orange-400/10" },
      { label: "Certificates", value: "04", icon: Medal, color: "text-emerald-400", bg: "bg-emerald-400/10" },
    ].map((stat, i) => (
      <div key={i} className="p-5 lg:p-6 rounded-3xl bg-[#0f172a] border border-slate-800 flex items-center gap-5 hover:border-slate-700 transition-colors">
        <div className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center ${stat.bg} ${stat.color} shrink-0`}>
          <stat.icon size={24} className="lg:w-7 lg:h-7" />
        </div>
        <div>
          <h3 className="text-2xl lg:text-3xl font-bold text-white">{stat.value}</h3>
          <p className="text-slate-500 text-xs lg:text-sm font-medium">{stat.label}</p>
        </div>
      </div>
    ))}
  </div>
);

// 5. COURSE GRID
const CourseGrid = () => (
   <div>
      <div className="flex justify-between items-end mb-6">
         <div>
            <h3 className="text-xl lg:text-2xl font-bold text-white">My Courses</h3>
            <p className="text-slate-500 text-xs lg:text-sm mt-1">Pick up where you left off</p>
         </div>
         <button className="text-xs lg:text-sm font-bold text-violet-400 hover:text-violet-300 flex items-center gap-1">View All <ArrowRight size={16} /></button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
         {courses.map(course => (
            <motion.div 
               key={course.id}
               whileHover={{ y: -5 }}
               className="group p-4 rounded-3xl bg-[#0f172a] border border-slate-800 hover:border-violet-500/30 transition-all shadow-xl relative overflow-hidden"
            >
               {/* Image Container */}
               <div className="relative h-40 lg:h-48 rounded-2xl overflow-hidden mb-5">
                  <img src={course.img} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                  
                  <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] lg:text-xs font-bold text-white border border-white/10">
                     {course.level}
                  </div>
                  
                  {/* Play Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                     <div className="w-12 h-12 lg:w-14 lg:h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center text-white border border-white/20">
                        <Play size={20} className="lg:w-6 lg:h-6" fill="currentColor" />
                     </div>
                  </div>
               </div>
               
               <div className="px-2">
                  <h3 className="text-white font-bold text-base lg:text-lg mb-1 truncate">{course.title}</h3>
                  <p className="text-slate-500 text-xs lg:text-sm mb-4">by <span className="text-slate-300">{course.instructor}</span></p>
                  
                  {/* Progress */}
                  <div className="flex items-center gap-4">
                     <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div 
                           initial={{ width: 0 }} 
                           whileInView={{ width: `${course.progress}%` }} 
                           transition={{ duration: 1 }}
                           className={`h-full bg-gradient-to-r ${course.color} rounded-full shadow-[0_0_10px_currentColor]`}
                        ></motion.div>
                     </div>
                     <span className="text-xs font-bold text-white w-8 text-right">{course.progress}%</span>
                  </div>
               </div>
            </motion.div>
         ))}
      </div>
   </div>
);

// 6. RIGHT PANEL (Timeline & Leaderboard)
const RightPanel = () => (
  <div className="w-full xl:w-96 xl:border-l border-slate-800/60 bg-[#020617] flex flex-col p-6 lg:p-8 xl:h-screen xl:sticky xl:top-0">
    
    {/* Schedule */}
    <div className="mb-10">
       <h3 className="text-white font-bold mb-6 text-lg flex items-center gap-2">
          Today's Schedule <span className="text-xs bg-slate-800 px-2 py-0.5 rounded text-slate-400">3</span>
       </h3>
       <div className="relative space-y-8 pl-4 before:absolute before:left-[5px] before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
          {schedule.map((item, i) => (
             <div key={i} className="relative pl-6">
                <div className={`absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#020617] ${i === 0 ? "bg-violet-500 shadow-[0_0_10px_#8b5cf6]" : "bg-slate-600"}`}></div>
                
                <div className="p-4 rounded-2xl bg-[#0f172a] border border-slate-800 hover:border-slate-700 transition-colors group">
                   <div className="flex justify-between items-start mb-2">
                      <span className="text-xs font-bold text-slate-400">{item.time}</span>
                      <MoreVertical size={14} className="text-slate-600 group-hover:text-white cursor-pointer" />
                   </div>
                   <h4 className="text-white font-bold text-sm mb-1">{item.title}</h4>
                   <div className="flex items-center gap-2">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                         item.type === "Live" ? "bg-red-500/10 text-red-400" : "bg-blue-500/10 text-blue-400"
                      }`}>{item.type}</span>
                      <span className="text-[10px] text-slate-500">• {item.duration}</span>
                   </div>
                </div>
             </div>
          ))}
       </div>
    </div>

    {/* Leaderboard */}
    <div>
       <div className="flex justify-between items-center mb-6">
          <h3 className="text-white font-bold text-lg">Top Students</h3>
          <button className="text-xs font-bold text-violet-400">View All</button>
       </div>
       
       <div className="space-y-3">
          {leaderboard.map((user, i) => (
             <div key={i} className={`flex items-center gap-4 p-3 rounded-2xl transition-all ${user.active ? "bg-white/5 border border-white/10" : "hover:bg-white/5 border border-transparent"}`}>
                <div className={`w-6 h-6 flex items-center justify-center text-xs font-bold rounded-full ${
                   i === 0 ? "bg-yellow-500 text-black" : 
                   i === 1 ? "bg-slate-300 text-black" : 
                   i === 2 ? "bg-orange-700 text-white" : "bg-slate-800 text-slate-500"
                }`}>
                   {user.rank}
                </div>
                
                <img src={`https://i.pravatar.cc/100?img=${user.img}`} className="w-10 h-10 rounded-full border-2 border-slate-800" />
                
                <div className="flex-1">
                   <p className={`text-sm font-bold ${user.active ? "text-white" : "text-slate-300"}`}>{user.name} {user.active && "(You)"}</p>
                   <p className="text-xs text-slate-500">{user.points} XP</p>
                </div>
                
                {i < 3 && <Trophy size={16} className={i === 0 ? "text-yellow-500" : i === 1 ? "text-slate-300" : "text-orange-700"} />}
             </div>
          ))}
       </div>
       
       {/* Motivation Card */}
       <div className="mt-8 p-5 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 text-center relative overflow-hidden">
          <div className="relative z-10">
             <h4 className="text-white font-bold mb-1">Keep it up! 🔥</h4>
             <p className="text-violet-100 text-xs mb-3">You are in the top 5% this week.</p>
             <button className="w-full py-2 bg-white text-violet-700 font-bold text-xs rounded-lg hover:bg-violet-50">Join Challenge</button>
          </div>
          <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full blur-2xl -mr-8 -mt-8"></div>
       </div>
    </div>
  </div>
);

// --- MAIN LAYOUT ---
const DashboardTen = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-violet-500/30 overflow-x-hidden relative">
      <BackgroundNoise />
      
      {/* Responsive Sidebar */}
      <Sidebar isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
      
      <div className="xl:pl-72 flex flex-col xl:flex-row min-h-screen relative z-10">
         
         {/* Main Content Area */}
         <div className="flex-1 flex flex-col min-w-0">
            <Header onMenuClick={() => setIsMobileMenuOpen(true)} />
            
            <main className="p-4 md:p-8 max-w-6xl mx-auto w-full space-y-8 lg:space-y-10 pb-20">
               <HeroCard />
               <StatsStrip />
               <CourseGrid />
               
               {/* Mobile-only view of Right Panel content if needed, currently hidden on mobile for cleaner look or could be placed here */}
               <div className="xl:hidden">
                  <RightPanel />
               </div>
            </main>
         </div>
         
         {/* Desktop Right Panel */}
         <div className="hidden xl:block">
            <RightPanel />
         </div>
      </div>
    </div>
  );
};

export default DashboardTen;