import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Sparkles, Send, Image as ImageIcon, MessageSquare, 
  Settings, History, Plus, MoreHorizontal, Zap, 
  Maximize2, Download, Copy, Wand2, Bot, User
} from "lucide-react";

// --- 1. GLASS SIDEBAR (History) ---
const Sidebar = ({ activeTab, setActiveTab }) => {
  const history = [
    { title: "Cyberpunk Cityscape", type: "image", time: "2m ago" },
    { title: "React Component Logic", type: "text", time: "1h ago" },
    { title: "Marketing Copy V2", type: "text", time: "3h ago" },
    { title: "Abstract 3D Shape", type: "image", time: "5h ago" },
    { title: "Email Sequence", type: "text", time: "1d ago" },
  ];

  return (
    <div className="w-72 h-screen flex flex-col border-r border-white/10 bg-black/40 backdrop-blur-xl relative z-20 hidden md:flex">
      {/* Logo */}
      <div className="p-6 flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.5)]">
          <Sparkles className="text-white w-5 h-5" />
        </div>
        <span className="text-white font-bold text-lg tracking-tight">Nexus<span className="text-purple-400">AI</span></span>
      </div>

      {/* New Chat Button */}
      <div className="px-4 mb-6">
        <button className="w-full py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-medium flex items-center justify-center gap-2 transition-all hover:shadow-[0_0_20px_rgba(255,255,255,0.1)]">
          <Plus size={18} /> New Generation
        </button>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto px-2 space-y-1">
        <div className="px-4 py-2 text-xs font-bold text-zinc-500 uppercase tracking-wider">Recent</div>
        {history.map((item, i) => (
          <button key={i} className="w-full p-3 rounded-lg flex items-center gap-3 hover:bg-white/5 text-left group transition-colors">
            {item.type === "text" ? <MessageSquare size={16} className="text-zinc-500 group-hover:text-indigo-400" /> : <ImageIcon size={16} className="text-zinc-500 group-hover:text-purple-400" />}
            <div className="flex-1 overflow-hidden">
              <p className="text-sm text-zinc-300 truncate group-hover:text-white">{item.title}</p>
              <p className="text-[10px] text-zinc-600">{item.time}</p>
            </div>
          </button>
        ))}
      </div>

      {/* User Profile */}
      <div className="p-4 border-t border-white/10 bg-black/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-pink-500 to-orange-500"></div>
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Pro User</p>
            <div className="flex items-center gap-1 text-[10px] text-zinc-400">
              <Zap size={10} className="text-yellow-500 fill-yellow-500" />
              1,240 tokens left
            </div>
          </div>
          <Settings size={16} className="text-zinc-500 hover:text-white cursor-pointer" />
        </div>
      </div>
    </div>
  );
};

// --- 2. CHAT INTERFACE (Streaming Text) ---
const ChatArea = () => {
  const [messages, setMessages] = useState([
    { role: "ai", content: "Hello! I am Nexus AI. How can I help you create today?", type: "text" }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Auto-scroll dummy
  const endRef = useRef(null);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages]);

  return (
    <div className="flex-1 flex flex-col relative overflow-hidden">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-10 space-y-8 scrollbar-hide">
        {messages.map((msg, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10 }} 
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${msg.role === "ai" ? "bg-indigo-600" : "bg-zinc-700"}`}>
              {msg.role === "ai" ? <Bot size={18} className="text-white" /> : <User size={18} className="text-white" />}
            </div>
            
            <div className={`max-w-2xl p-4 rounded-2xl text-sm leading-relaxed shadow-lg ${
                msg.role === "ai" 
                ? "bg-zinc-900/80 border border-white/10 text-zinc-200" 
                : "bg-indigo-600 text-white"
            }`}>
              {msg.content}
              {/* Generated Image Mockup */}
              {msg.type === "image" && (
                 <div className="mt-4 grid grid-cols-2 gap-2">
                    {[1,2,3,4].map(img => (
                       <div key={img} className="aspect-square rounded-lg bg-zinc-800 relative group overflow-hidden cursor-pointer">
                          <img src={`https://picsum.photos/400?random=${img}`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
                          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity">
                             <Download size={16} className="text-white" />
                             <Maximize2 size={16} className="text-white" />
                          </div>
                       </div>
                    ))}
                 </div>
              )}
            </div>
          </motion.div>
        ))}
        {isTyping && (
           <div className="flex gap-4">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0"><Bot size={18} className="text-white" /></div>
              <div className="flex gap-1 items-center h-8 bg-zinc-900/50 px-4 rounded-full border border-white/5">
                 <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce"></span>
                 <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce delay-100"></span>
                 <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce delay-200"></span>
              </div>
           </div>
        )}
        <div ref={endRef} />
      </div>

      {/* Input Area (Floating) */}
      <div className="p-6">
        <div className="max-w-3xl mx-auto relative group">
           {/* Glow Effect behind input */}
           <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-40 blur transition-opacity duration-500"></div>
           
           <div className="relative bg-[#0a0a0a] border border-white/10 rounded-xl p-2 flex items-end gap-2 shadow-2xl">
              <button className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                 <ImageIcon size={20} />
              </button>
              <textarea 
                 placeholder="Describe what you want to create..." 
                 className="w-full bg-transparent text-white text-sm p-2 outline-none resize-none max-h-32 placeholder:text-zinc-600"
                 rows={1}
              />
              <button 
                 onClick={() => {
                    setMessages([...messages, { role: "user", content: "Generate a futuristic city", type: "text" }]);
                    setIsTyping(true);
                    setTimeout(() => {
                       setIsTyping(false);
                       setMessages(prev => [...prev, { role: "ai", content: "Here are 4 variations of a futuristic cyberpunk city with neon lights and flying cars.", type: "image" }]);
                    }, 2000);
                 }}
                 className="p-2 bg-white text-black rounded-lg hover:bg-zinc-200 transition-colors"
              >
                 <Send size={18} />
              </button>
           </div>
           <div className="text-center mt-3 text-[10px] text-zinc-600 flex items-center justify-center gap-2">
              <Sparkles size={10} /> Powered by Vault LLM v4.0
           </div>
        </div>
      </div>
    </div>
  );
};

// --- 3. RIGHT SETTINGS PANEL ---
const SettingsPanel = () => {
   return (
      <div className="w-80 h-screen bg-black/40 border-l border-white/10 backdrop-blur-xl p-6 hidden lg:flex flex-col">
         <div className="flex justify-between items-center mb-8">
            <h3 className="text-white font-bold">Parameters</h3>
            <button className="text-zinc-500 hover:text-white"><MoreHorizontal size={16} /></button>
         </div>

         {/* Model Selector */}
         <div className="mb-8">
            <label className="text-xs text-zinc-500 uppercase font-bold mb-3 block">Model</label>
            <div className="bg-white/5 border border-white/10 rounded-xl p-1 flex">
               <button className="flex-1 py-1.5 text-xs font-medium text-white bg-white/10 rounded-lg shadow-sm">Fast</button>
               <button className="flex-1 py-1.5 text-xs font-medium text-zinc-400 hover:text-white transition-colors">Quality</button>
            </div>
         </div>

         {/* Sliders */}
         <div className="space-y-6 flex-1">
            <div>
               <div className="flex justify-between text-xs mb-2"><span className="text-zinc-300">Creativity</span><span className="text-zinc-500">0.8</span></div>
               <input type="range" className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
            </div>
            <div>
               <div className="flex justify-between text-xs mb-2"><span className="text-zinc-300">Detail Level</span><span className="text-zinc-500">High</span></div>
               <input type="range" className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-indigo-500" />
            </div>
            
            <div className="pt-6 border-t border-white/10">
               <label className="text-xs text-zinc-500 uppercase font-bold mb-3 block">Dimensions</label>
               <div className="grid grid-cols-3 gap-2">
                  <div className="aspect-square border border-indigo-500 bg-indigo-500/20 rounded hover:border-indigo-400 cursor-pointer"></div>
                  <div className="aspect-[4/3] border border-white/10 rounded hover:border-white/30 cursor-pointer bg-white/5"></div>
                  <div className="aspect-[3/4] border border-white/10 rounded hover:border-white/30 cursor-pointer bg-white/5"></div>
               </div>
               <p className="text-center text-xs text-zinc-500 mt-2">1024 x 1024</p>
            </div>
         </div>

         {/* Generate Button (Redundant but cool UI element) */}
         <div className="mt-auto">
            <div className="p-4 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-white/10 rounded-xl">
               <div className="flex items-center gap-3 mb-2">
                  <Wand2 size={16} className="text-indigo-400" />
                  <span className="text-sm font-bold text-white">Magic Prompt</span>
               </div>
               <p className="text-xs text-zinc-400 mb-3">Enhance your prompts automatically using AI.</p>
               <div className="w-full h-6 bg-zinc-800 rounded-full relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 bg-indigo-500 w-2/3"></div>
               </div>
            </div>
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const DashboardThree = () => {
  return (
    <div className="min-h-screen bg-[#020205] text-zinc-200 font-sans selection:bg-purple-500/30 overflow-hidden relative">
      {/* Animated Background Gradients */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -z-10 animate-pulse-slow delay-1000"></div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>

      <div className="flex h-screen overflow-hidden">
         <Sidebar />
         <ChatArea />
         <SettingsPanel />
      </div>
    </div>
  );
};

export default DashboardThree;