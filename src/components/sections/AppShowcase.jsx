import React from "react";
import { motion } from "framer-motion";
import { 
  Smartphone, Wifi, Battery, Signal, Bell, 
  ArrowUpRight, ArrowDownLeft, Wallet, 
  Music, ShoppingCart, Coffee 
} from "lucide-react";

// --- HELPER: Floating Notification Card ---
const FloatingNotification = ({ icon: Icon, title, time, className, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ delay: delay, duration: 0.6 }}
    animate={{ y: [0, -10, 0] }}
    transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: delay }}
    className={`absolute z-20 bg-zinc-900/90 backdrop-blur-md border border-white/10 p-4 rounded-2xl shadow-2xl flex items-center gap-4 w-64 ${className}`}
  >
    <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
      <Icon size={18} />
    </div>
    <div>
      <h4 className="text-white text-sm font-bold">{title}</h4>
      <p className="text-xs text-zinc-500">{time}</p>
    </div>
  </motion.div>
);

const AppShowcase = () => {
  return (
    <section className="py-32 px-6 overflow-hidden bg-[#02040a] relative">
      
      {/* Background Ambience */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-20">
        
        {/* 1. LEFT: TEXT CONTENT */}
        <div className="flex-1 z-10">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-xs font-mono text-zinc-400 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              Mobile First Architecture
           </div>
           
           <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight text-white tracking-tight">
              Your entire net worth, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
                 in your pocket.
              </span>
           </h2>
           
           <p className="text-zinc-400 text-lg mb-10 leading-relaxed max-w-lg">
              Manage crypto, stocks, and fiat in one unified interface. 
              Get real-time notifications, AI-driven spending insights, and instant peer-to-peer transfers.
           </p>
           
           <div className="space-y-8">
              {[
                 { title: "Smart Notifications", desc: "Get alerted when stocks hit your target price." },
                 { title: "Vault Cards", desc: "Create disposable virtual cards for safe online shopping." },
                 { title: "Biometric Login", desc: "FaceID integration for seamless and secure access." }
              ].map((item, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-5 group"
                 >
                    <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10 transition-colors">
                       <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                    </div>
                    <div>
                       <h4 className="text-white font-bold text-lg">{item.title}</h4>
                       <p className="text-sm text-zinc-500 leading-relaxed">{item.desc}</p>
                    </div>
                 </motion.div>
              ))}
           </div>
        </div>

        {/* 2. RIGHT: PHONE MOCKUP */}
        <div className="flex-1 flex justify-center relative w-full">
           
           {/* Floating Elements */}
           <FloatingNotification 
              icon={ArrowDownLeft} 
              title="Payment Received" 
              time="Just now" 
              className="top-20 -left-12 lg:-left-24"
              delay={0.5} 
           />
           <FloatingNotification 
              icon={Wallet} 
              title="Stock Dividend" 
              time="2m ago" 
              className="bottom-32 -right-4 lg:-right-12" 
              delay={0.8}
           />

           {/* Glow behind phone */}
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[600px] bg-emerald-500/20 rounded-full blur-[80px]"></div>
           
           {/* THE PHONE CONTAINER */}
           <motion.div 
              initial={{ y: 60, opacity: 0, rotate: -5 }}
              whileInView={{ y: 0, opacity: 1, rotate: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="relative z-10 w-[320px] h-[680px] bg-[#050505] rounded-[3.5rem] border-[8px] border-[#1a1a1a] shadow-2xl overflow-hidden ring-1 ring-white/10"
           >
              {/* Inner Bezel */}
              <div className="absolute inset-0 border-[4px] border-black rounded-[3rem] pointer-events-none z-50"></div>

              {/* Dynamic Island */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-50 flex items-center justify-center gap-2">
                 <div className="w-2 h-2 bg-zinc-800 rounded-full"></div>
              </div>
              
              {/* Status Bar */}
              <div className="flex justify-between px-8 pt-5 text-white text-[10px] font-medium opacity-80">
                 <span>9:41</span>
                 <div className="flex gap-1.5">
                    <Signal size={12} />
                    <Wifi size={12} />
                    <Battery size={12} />
                 </div>
              </div>

              {/* --- APP SCREEN CONTENT --- */}
              <div className="p-6 pt-8 h-full flex flex-col relative">
                 
                 {/* Header */}
                 <div className="flex justify-between items-center mb-8 mt-4">
                    <div className="flex items-center gap-3">
                       <div className="w-10 h-10 bg-zinc-800 rounded-full border border-white/10 overflow-hidden">
                          <img src="https://i.pravatar.cc/100?img=33" alt="Profile" className="w-full h-full object-cover" />
                       </div>
                       <div>
                          <p className="text-zinc-500 text-[10px] uppercase tracking-wider">Welcome back</p>
                          <p className="text-white text-sm font-bold">Alex Morgan</p>
                       </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white relative">
                       <Bell size={18} />
                       <div className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-black"></div>
                    </div>
                 </div>

                 {/* Balance Card */}
                 <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl p-6 text-white shadow-lg shadow-emerald-500/20 mb-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                    <p className="text-emerald-100 text-xs font-medium mb-1">Total Balance</p>
                    <h3 className="text-3xl font-bold mb-6">$24,500.00</h3>
                    
                    <div className="flex gap-3">
                       <button className="flex-1 bg-white/20 backdrop-blur-md py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-white/30 transition-colors">
                          <ArrowUpRight size={14} /> Send
                       </button>
                       <button className="flex-1 bg-black/20 backdrop-blur-md py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1 hover:bg-black/30 transition-colors">
                          <ArrowDownLeft size={14} /> Request
                       </button>
                    </div>
                 </div>

                 {/* Recent Activity */}
                 <div className="flex-1">
                    <div className="flex justify-between items-end mb-4">
                       <h4 className="text-white font-bold text-lg">Activity</h4>
                       <span className="text-emerald-500 text-xs cursor-pointer">View All</span>
                    </div>

                    <div className="space-y-4">
                       {[
                          { name: "Spotify Premium", cat: "Subscription", price: "-$14.99", icon: Music, color: "bg-green-500" },
                          { name: "Starbucks", cat: "Food & Drink", price: "-$8.50", icon: Coffee, color: "bg-orange-500" },
                          { name: "Apple Store", cat: "Electronics", price: "-$299.00", icon: ShoppingCart, color: "bg-zinc-200 text-black" },
                          { name: "Salary Deposit", cat: "Transfer", price: "+$4,200.00", icon: Wallet, color: "bg-blue-500", positive: true }
                       ].map((t, i) => (
                          <div key={i} className="flex items-center justify-between group cursor-pointer">
                             <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-2xl ${t.color} bg-opacity-20 flex items-center justify-center text-white`}>
                                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${t.color} bg-opacity-20`}>
                                      <t.icon size={18} className={t.color.includes("text-black") ? "text-black" : "text-white"} />
                                   </div>
                                </div>
                                <div>
                                   <p className="text-white font-bold text-sm">{t.name}</p>
                                   <p className="text-zinc-500 text-xs">{t.cat}</p>
                                </div>
                             </div>
                             <span className={`text-sm font-mono font-bold ${t.positive ? "text-emerald-400" : "text-white"}`}>
                                {t.price}
                             </span>
                          </div>
                       ))}
                    </div>
                 </div>

                 {/* Bottom Nav Indicator */}
                 <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-white/50 rounded-full"></div>
              </div>
           </motion.div>
        </div>

      </div>
    </section>
  );
};

export default AppShowcase;