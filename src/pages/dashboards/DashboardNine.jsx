import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Inbox, MessageSquare, Users, Phone, Star, 
  Search, Bell, MoreHorizontal, Paperclip, Send, 
  Smile, Sparkles, Clock, CheckCircle2, Tag, 
  AlertCircle, ChevronRight, CornerUpLeft, User,
  Command, History, LayoutGrid, X
} from "lucide-react";

// --- MOCK DATA ---
const tickets = [
  { id: 1, user: "Alice Freeman", subject: "Login issues on mobile", time: "2m", status: "Open", priority: "High", channel: "Email", sentiment: "Neutral", preview: "I've tried resetting my password but...", avatar: "32" },
  { id: 2, user: "Bob Smith", subject: "Feature request: Dark Mode", time: "15m", status: "Open", priority: "Low", channel: "Chat", sentiment: "Positive", preview: "Hey team! Loving the app so far...", avatar: "11" },
  { id: 3, user: "Charlie Davis", subject: "Billing discrepancy", time: "1h", status: "Pending", priority: "High", channel: "Email", sentiment: "Negative", preview: "I was charged twice for the...", avatar: "5" },
  { id: 4, user: "Dana Lee", subject: "API Documentation broken", time: "3h", status: "Resolved", priority: "Medium", channel: "Twitter", sentiment: "Neutral", preview: "The link to v2 docs gives 404.", avatar: "65" },
];

const messages = [
  { id: 1, sender: "customer", text: "Hi, I'm having trouble logging into the mobile app. It keeps saying 'Network Error' even though I have full signal.", time: "10:23 AM" },
  { id: 2, sender: "agent", text: "Hello Alice! Thanks for reaching out. I can certainly help with that. Are you on iOS or Android?", time: "10:25 AM" },
  { id: 3, sender: "customer", text: "I'm using an iPhone 13 Pro on iOS 17.", time: "10:26 AM" },
  { id: 4, sender: "agent", text: "Got it. We just pushed an update (v4.2) that fixes some connectivity issues. Can you check if an update is available in the App Store?", time: "10:28 AM" },
];

const customerInfo = {
  name: "Alice Freeman",
  email: "alice.f@example.com",
  company: "Design Co.",
  plan: "Pro ($29/mo)",
  ltv: "$450",
  tags: ["VIP", "Early Adopter", "High Risk"],
  lastSeen: "2 min ago"
};

// --- COMPONENTS ---

// 1. NAVIGATION RAIL (Slim)
const NavRail = () => (
  <div className="w-20 bg-[#0f172a] border-r border-slate-800 flex flex-col items-center py-8 gap-8 z-50">
    <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center text-white shadow-[0_0_20px_rgba(99,102,241,0.5)]">
      <div className="w-5 h-5 border-2 border-white rounded-md border-t-transparent animate-spin-slow" />
    </div>
    
    <nav className="flex-1 flex flex-col gap-2 w-full px-4">
      <NavIcon icon={Inbox} active label="Inbox" />
      <NavIcon icon={Users} label="Contacts" />
      <NavIcon icon={LayoutGrid} label="Reports" />
      <NavIcon icon={SettingsButton} label="Settings" />
    </nav>

    <div className="mt-auto">
      <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center hover:bg-slate-700 cursor-pointer transition-colors">
         <User size={18} className="text-slate-400" />
      </div>
    </div>
  </div>
);

// Dummy icon wrapper to avoid error
const SettingsButton = (props) => <MoreHorizontal {...props} />;

const NavIcon = ({ icon: Icon, active, label }) => (
  <button className={`w-full aspect-square rounded-2xl flex items-center justify-center transition-all relative group ${active ? "text-indigo-400 bg-indigo-500/10" : "text-slate-500 hover:text-slate-200 hover:bg-slate-800/50"}`}>
    <Icon size={22} strokeWidth={active ? 2.5 : 2} />
    {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-indigo-500 rounded-r-full shadow-[0_0_10px_#6366f1]"></div>}
    
    {/* Tooltip */}
    <div className="absolute left-14 bg-slate-900 text-white text-xs font-medium px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none border border-slate-800 shadow-xl z-50 translate-x-2 group-hover:translate-x-0 duration-200">
       {label}
    </div>
  </button>
);

// 2. TICKET LIST (Modern List)
const TicketList = ({ activeId, setActiveId }) => {
  return (
    <div className="w-96 bg-[#0f172a] border-r border-slate-800 flex flex-col">
      <div className="h-20 flex items-center px-6 justify-between shrink-0">
        <h2 className="font-bold text-slate-100 text-lg">Inbox <span className="text-slate-500 text-sm font-normal ml-2">12 pending</span></h2>
        <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"><Search size={16} /></button>
      </div>
      
      <div className="px-4 pb-2">
         <div className="flex bg-slate-900 p-1 rounded-lg mb-4">
            <button className="flex-1 text-xs font-medium text-white bg-slate-700 rounded py-1.5 shadow-sm">Assigned to me</button>
            <button className="flex-1 text-xs font-medium text-slate-500 hover:text-slate-300 py-1.5">All Open</button>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-4 space-y-2">
        {tickets.map((ticket) => (
          <div 
            key={ticket.id}
            onClick={() => setActiveId(ticket.id)}
            className={`p-4 rounded-2xl cursor-pointer transition-all border group relative ${
               activeId === ticket.id 
               ? "bg-slate-800/80 border-indigo-500/30 shadow-lg shadow-black/20" 
               : "bg-transparent border-transparent hover:bg-slate-800/50 hover:border-slate-800"
            }`}
          >
            <div className="flex justify-between items-start mb-2">
               <div className="flex items-center gap-3">
                  <div className="relative">
                     <img src={`https://i.pravatar.cc/100?img=${ticket.avatar}`} className="w-8 h-8 rounded-full" />
                     {ticket.channel === 'Email' && <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-slate-900 rounded-full flex items-center justify-center border border-slate-700"><div className="w-2 h-2 bg-blue-400 rounded-full"></div></div>}
                  </div>
                  <div>
                     <span className={`text-sm font-bold block ${activeId === ticket.id ? "text-white" : "text-slate-200"}`}>{ticket.user}</span>
                     <span className="text-[10px] text-slate-500">{ticket.channel} • {ticket.time} ago</span>
                  </div>
               </div>
               {ticket.priority === "High" && <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.5)]"></div>}
            </div>
            
            <h4 className={`text-sm font-medium mb-1 truncate ${activeId === ticket.id ? "text-indigo-200" : "text-slate-400"}`}>{ticket.subject}</h4>
            <p className="text-xs text-slate-500 truncate line-clamp-2 leading-relaxed">{ticket.preview}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// 3. CHAT AREA (Floating Island)
const ChatArea = () => {
   const [reply, setReply] = useState("");

   return (
      <div className="flex-1 flex flex-col bg-[#020617] relative p-4">
         {/* Background Glow */}
         <div className="absolute top-0 left-0 w-full h-96 bg-indigo-900/10 blur-[100px] pointer-events-none"></div>

         <div className="flex-1 bg-[#0f172a]/60 backdrop-blur-2xl border border-slate-800 rounded-3xl flex flex-col overflow-hidden shadow-2xl relative z-10">
            {/* Header */}
            <div className="h-16 border-b border-slate-800 flex items-center justify-between px-6 shrink-0 bg-[#0f172a]/80">
               <div>
                  <h3 className="font-bold text-slate-100">Login issues on mobile</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                     <span>Ticket #1024</span>
                     <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                     <span className="text-emerald-400">Online now</span>
                  </div>
               </div>
               <div className="flex items-center gap-3">
                  <button className="h-8 px-3 rounded-lg border border-slate-700 text-slate-400 text-xs hover:text-white hover:border-slate-500 transition-colors">Mark as Spam</button>
                  <button className="h-8 px-3 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-500 transition-colors flex items-center gap-2 shadow-lg shadow-emerald-900/20">
                     <CheckCircle2 size={14} /> Resolve
                  </button>
               </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8">
               <div className="flex justify-center">
                  <span className="text-[10px] uppercase font-bold text-slate-500 bg-slate-900/50 px-3 py-1 rounded-full border border-slate-800">Today, Oct 24</span>
               </div>
               
               {messages.map((msg) => (
                  <div key={msg.id} className={`flex gap-4 ${msg.sender === "agent" ? "flex-row-reverse" : ""}`}>
                     {msg.sender !== "agent" && (
                        <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center shrink-0 border border-slate-700">
                           <span className="text-xs font-bold text-slate-300">AF</span>
                        </div>
                     )}
                     
                     <div className={`max-w-lg p-4 text-sm leading-relaxed shadow-lg ${
                        msg.sender === "agent" 
                           ? "bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-2xl rounded-tr-sm" 
                           : "bg-slate-800 text-slate-200 border border-slate-700 rounded-2xl rounded-tl-sm"
                     }`}>
                        {msg.text}
                     </div>
                     <div className="self-end text-[10px] text-slate-600 font-medium">{msg.time}</div>
                  </div>
               ))}
            </div>

            {/* AI Bar */}
            <div className="px-6 pb-4">
               <motion.div 
                  initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }}
                  className="bg-slate-900/80 border border-indigo-500/30 p-1 pl-4 rounded-xl flex items-center justify-between shadow-lg shadow-indigo-900/10 backdrop-blur-md"
               >
                  <div className="flex items-center gap-3">
                     <div className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-md flex items-center justify-center">
                        <Sparkles size={12} className="text-white fill-white" />
                     </div>
                     <span className="text-xs text-indigo-100 font-medium">Suggestion: Ask for screenshot of error.</span>
                  </div>
                  <div className="flex gap-1">
                     <button className="p-2 hover:bg-white/5 rounded-lg text-slate-400 hover:text-white transition-colors"><X size={14} /></button>
                     <button className="p-2 bg-indigo-500 hover:bg-indigo-400 rounded-lg text-white font-bold text-xs transition-colors px-3">Use</button>
                  </div>
               </motion.div>
            </div>

            {/* Input Area */}
            <div className="p-6 pt-0 bg-transparent">
               <div className="bg-slate-900 border border-slate-700 rounded-2xl overflow-hidden focus-within:border-indigo-500/50 transition-colors shadow-inner">
                  <textarea 
                     value={reply}
                     onChange={(e) => setReply(e.target.value)}
                     placeholder="Reply to Alice..." 
                     className="w-full bg-transparent p-4 text-sm text-white placeholder:text-slate-500 outline-none resize-none h-24"
                  />
                  <div className="flex justify-between items-center px-3 py-2 bg-slate-950/30 border-t border-slate-800">
                     <div className="flex gap-1">
                        <IconButton icon={Paperclip} />
                        <IconButton icon={Smile} />
                        <IconButton icon={Clock} />
                     </div>
                     <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500 font-mono hidden sm:block">⌘ + Enter</span>
                        <button className="h-8 px-4 bg-white text-black text-xs font-bold rounded-lg flex items-center gap-2 hover:bg-slate-200 transition-colors">
                           Send <Send size={12} />
                        </button>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>
   );
};

const IconButton = ({ icon: Icon }) => (
   <button className="p-2 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors">
      <Icon size={18} />
   </button>
);

// 4. CUSTOMER PROFILE (Clean Sidebar)
const CustomerPanel = () => {
   return (
      <div className="w-80 bg-[#0f172a] border-l border-slate-800 hidden xl:flex flex-col">
         {/* Header */}
         <div className="p-8 pb-4 text-center">
            <div className="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-indigo-500 to-purple-500 mx-auto mb-4">
               <img src="https://i.pravatar.cc/100?img=32" className="w-full h-full rounded-full border-4 border-[#0f172a]" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">{customerInfo.name}</h3>
            <div className="flex items-center justify-center gap-2 text-sm text-slate-400">
               <span className="truncate max-w-[150px]">{customerInfo.company}</span>
               <span>•</span>
               <span className="text-emerald-400 font-medium">98% Health</span>
            </div>
            
            <div className="grid grid-cols-3 gap-2 mt-6">
               <QuickAction icon={Phone} label="Call" />
               <QuickAction icon={MessageSquare} label="Chat" />
               <QuickAction icon={History} label="Log" />
            </div>
         </div>

         <div className="flex-1 overflow-y-auto px-6 space-y-6">
            {/* Info Cards */}
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 space-y-3">
               <InfoItem label="Email" value={customerInfo.email} />
               <InfoItem label="Plan" value={customerInfo.plan} />
               <InfoItem label="LTV" value={customerInfo.ltv} highlight />
            </div>

            {/* Tags */}
            <div>
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Tags</h4>
               <div className="flex flex-wrap gap-2">
                  {customerInfo.tags.map(tag => (
                     <span key={tag} className={`px-2.5 py-1 rounded-md text-xs font-medium border ${
                        tag === "High Risk" ? "bg-red-500/10 text-red-400 border-red-500/20" 
                        : tag === "VIP" ? "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        : "bg-slate-800 text-slate-300 border-slate-700"
                     }`}>
                        {tag}
                     </span>
                  ))}
                  <button className="px-2 py-1 border border-dashed border-slate-700 rounded-md text-xs text-slate-500 hover:text-white hover:border-slate-500 transition-colors">+</button>
               </div>
            </div>

            {/* Previous Tickets */}
            <div>
               <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">History</h4>
               <div className="space-y-1">
                  {[1, 2, 3].map(i => (
                     <div key={i} className="flex gap-3 items-start p-3 hover:bg-slate-900 rounded-lg cursor-pointer transition-colors group">
                        <div className="mt-1 w-2 h-2 rounded-full bg-slate-600 group-hover:bg-indigo-500 transition-colors"></div>
                        <div>
                           <p className="text-xs text-slate-300 font-medium group-hover:text-indigo-300">Payment failed for Oct...</p>
                           <p className="text-[10px] text-slate-600">2 weeks ago • Resolved</p>
                        </div>
                     </div>
                  ))}
               </div>
            </div>
         </div>
      </div>
   );
};

const QuickAction = ({ icon: Icon, label }) => (
   <button className="flex flex-col items-center justify-center gap-1 p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 rounded-lg transition-all">
      <Icon size={16} className="text-slate-400" />
      <span className="text-[10px] text-slate-500 font-medium">{label}</span>
   </button>
);

const InfoItem = ({ label, value, highlight }) => (
   <div className="flex justify-between items-center text-sm">
      <span className="text-slate-500">{label}</span>
      <span className={`font-medium ${highlight ? "text-emerald-400" : "text-slate-200"}`}>{value}</span>
   </div>
);

// --- MAIN PAGE ---
const DashboardNine = () => {
  const [activeTicketId, setActiveTicketId] = useState(1);

  return (
    <div className="flex h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30 overflow-hidden">
      <NavRail />
      <TicketList activeId={activeTicketId} setActiveId={setActiveTicketId} />
      <ChatArea />
      <CustomerPanel />
    </div>
  );
};

export default DashboardNine;