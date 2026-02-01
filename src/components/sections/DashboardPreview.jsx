import React from "react";
import { motion } from "framer-motion";
import { 
  Search, Bell, Menu, TrendingUp, Users, DollarSign, 
  Activity, MoreHorizontal, ArrowUpRight 
} from "lucide-react";

// --- Sub-Components for the Dashboard ---

// 1. Stat Card
const StatCard = ({ title, value, change, icon, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 hover:border-[#d946ef]/30 transition-colors group"
  >
    <div className="flex justify-between items-start mb-4">
      <div className="p-3 bg-white/5 rounded-xl text-white group-hover:text-[#d946ef] group-hover:bg-[#d946ef]/10 transition-colors">
        {icon}
      </div>
      <span className={`text-xs font-medium px-2 py-1 rounded-full ${change.startsWith('+') ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
        {change}
      </span>
    </div>
    <h3 className="text-neutral-400 text-sm font-medium">{title}</h3>
    <p className="text-3xl font-bold text-white mt-1">{value}</p>
  </motion.div>
);

// 2. Custom SVG Chart
const ChartCard = ({ delay }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.6, delay }}
    viewport={{ once: true }}
    className="col-span-1 md:col-span-2 bg-[#1a1a1a] p-6 rounded-2xl border border-white/5 relative overflow-hidden"
  >
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-white font-bold text-lg">Revenue Overview</h3>
      <div className="flex gap-2">
        <span className="w-3 h-3 bg-[#d946ef] rounded-full"></span>
        <span className="w-3 h-3 bg-neutral-600 rounded-full"></span>
      </div>
    </div>
    
    {/* Animated SVG Chart */}
    <div className="h-[200px] w-full flex items-end justify-between gap-2">
      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 95, 75, 50].map((h, i) => (
        <motion.div
          key={i}
          initial={{ height: 0 }}
          whileInView={{ height: `${h}%` }}
          transition={{ duration: 0.8, delay: delay + (i * 0.05), type: "spring" }}
          viewport={{ once: true }}
          className="w-full bg-[#d946ef]/20 rounded-t-sm relative group"
        >
          <div className="absolute bottom-0 left-0 w-full bg-[#d946ef] h-0 group-hover:h-full transition-all duration-300 opacity-80" />
        </motion.div>
      ))}
    </div>
  </motion.div>
);

// 3. Activity List
const ActivityList = ({ delay }) => (
  <motion.div 
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.5, delay }}
    viewport={{ once: true }}
    className="bg-[#1a1a1a] p-6 rounded-2xl border border-white/5"
  >
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-white font-bold">Recent Activity</h3>
      <MoreHorizontal className="text-neutral-500" size={20} />
    </div>
    <div className="space-y-6">
      {[1, 2, 3].map((_, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d946ef] to-blue-500 opacity-80" />
          <div className="flex-1">
            <h4 className="text-white text-sm font-medium">New Project Created</h4>
            <p className="text-neutral-500 text-xs">2 mins ago</p>
          </div>
          <span className="text-green-400 text-xs font-bold">+$240</span>
        </div>
      ))}
    </div>
  </motion.div>
);

// --- Main Component ---
const DashboardPreview = () => {
  return (
    <section className="py-32 px-4 bg-[#0a0a0a] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-[#d946ef] font-bold tracking-widest uppercase text-sm"
          >
            Powerful Platforms
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl font-bold mt-4 mb-6"
          >
            NOT JUST WEBSITES. <br />
            WE BUILD <span className="text-neutral-500">SYSTEMS.</span>
          </motion.h2>
        </div>

        {/* Browser Window Mockup */}
        <motion.div 
          initial={{ opacity: 0, y: 50, rotateX: 10 }}
          whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative max-w-6xl mx-auto bg-[#0f0f0f] border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-[#d946ef]/10 perspective-1000"
        >
          {/* Browser Header */}
          <div className="h-12 bg-[#1a1a1a] border-b border-white/5 flex items-center px-4 gap-2">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
              <div className="w-3 h-3 rounded-full bg-green-500/50" />
            </div>
            <div className="mx-auto bg-[#0a0a0a] px-32 py-1 rounded-md text-[10px] text-neutral-600 hidden md:block border border-white/5">
              app.modern-ui.com/dashboard
            </div>
          </div>

          {/* Dashboard Layout */}
          <div className="flex h-[800px] md:h-[600px]">
            {/* Sidebar */}
            <div className="w-20 md:w-64 bg-[#111] border-r border-white/5 p-4 hidden md:flex flex-col gap-2">
              <div className="h-8 w-8 bg-[#d946ef] rounded-lg mb-8" />
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className={`h-10 w-full rounded-lg ${item === 1 ? 'bg-white/10' : 'bg-transparent'} flex items-center px-3 gap-3`}>
                  <div className="w-5 h-5 bg-white/20 rounded-sm" />
                  <div className={`h-2 w-20 bg-white/10 rounded-full ${item === 1 ? 'bg-white/40' : ''}`} />
                </div>
              ))}
            </div>

            {/* Main Content Area */}
            <div className="flex-1 bg-[#0a0a0a] p-6 md:p-8 overflow-y-auto">
              
              {/* Header */}
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h1 className="text-2xl font-bold">Dashboard</h1>
                  <p className="text-neutral-500 text-sm">Welcome back, Alex.</p>
                </div>
                <div className="flex gap-4">
                   <div className="p-2 bg-[#1a1a1a] rounded-full border border-white/10"><Search size={20} /></div>
                   <div className="p-2 bg-[#1a1a1a] rounded-full border border-white/10"><Bell size={20} /></div>
                </div>
              </div>

              {/* Bento Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Stats */}
                <StatCard 
                  title="Total Revenue" 
                  value="$124,500" 
                  change="+12.5%" 
                  icon={<DollarSign size={20} />} 
                  delay={0.2} 
                />
                <StatCard 
                  title="Active Users" 
                  value="14,203" 
                  change="+4.2%" 
                  icon={<Users size={20} />} 
                  delay={0.3} 
                />
                <StatCard 
                  title="Bounce Rate" 
                  value="24.5%" 
                  change="-2.1%" 
                  icon={<Activity size={20} />} 
                  delay={0.4} 
                />

                {/* Big Chart */}
                <ChartCard delay={0.5} />

                {/* Right Panel List */}
                <ActivityList delay={0.6} />

              </div>
            </div>
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default DashboardPreview;