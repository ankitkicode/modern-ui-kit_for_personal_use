import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, Mail, Lock, Eye, EyeOff, AtSign, 
  Command, ArrowRight, User, Check, AlertCircle, 
  CornerDownLeft, Mic , X
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4">{title}</h3>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
      {children}
    </div>
  </div>
);
// --- HELPER: Upload Simulation ---
const UploadZoneDemo = () => {
  const [status, setStatus] = useState("idle"); // idle, uploading, success
  const [progress, setProgress] = useState(0);

  const handleUpload = () => {
    if (status !== "idle") return;
    setStatus("uploading");
    let curr = 0;
    const interval = setInterval(() => {
      curr += 5;
      setProgress(curr);
      if (curr >= 100) {
        clearInterval(interval);
        setStatus("success");
        setTimeout(() => {
          setStatus("idle");
          setProgress(0);
        }, 3000);
      }
    }, 100);
  };

  return (
    <div 
      onClick={handleUpload}
      className={`relative h-32 w-full rounded-xl border-2 border-dashed transition-all duration-300 flex flex-col items-center justify-center cursor-pointer overflow-hidden group
      ${status === "idle" ? "border-zinc-700 bg-zinc-900/50 hover:bg-zinc-800 hover:border-zinc-500" : ""}
      ${status === "uploading" ? "border-blue-500/50 bg-blue-500/5" : ""}
      ${status === "success" ? "border-green-500/50 bg-green-500/5" : ""}
      `}
    >
      
      {/* Idle State */}
      {status === "idle" && (
         <div className="flex flex-col items-center text-zinc-500 group-hover:text-zinc-300 transition-colors">
            <div className="p-3 bg-zinc-800 rounded-full mb-3 group-hover:scale-110 transition-transform duration-300">
               <CornerDownLeft size={20} />
            </div>
            <p className="text-sm font-medium">Click or drop to upload</p>
         </div>
      )}

      {/* Uploading State */}
      {status === "uploading" && (
         <div className="w-full px-8 text-center">
            <p className="text-sm text-blue-400 font-bold mb-2 font-mono">Uploading... {progress}%</p>
            <div className="w-full h-1 bg-blue-900 rounded-full overflow-hidden">
               <motion.div 
                  className="h-full bg-blue-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
               />
            </div>
         </div>
      )}

      {/* Success State */}
      {status === "success" && (
         <motion.div 
            initial={{ scale: 0.5, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center text-green-500"
         >
            <div className="p-2 bg-green-500/20 rounded-full mb-2">
               <Check size={24} />
            </div>
            <p className="text-sm font-bold">Upload Complete</p>
         </motion.div>
      )}
    </div>
  );
};

const InputsDemo = () => {
  const [showPass, setShowPass] = useState(false);
  const [focused, setFocused] = useState(false);

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-blue-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Input <span className="text-zinc-600">Fields.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             From accessible forms to futuristic search bars. Designed for interaction.
           </p>
        </div>

        <div className="space-y-20">

          {/* 1. MODERN SAAS (Clean, Linear) */}
          <Section title="01 — Modern SaaS (Utility)" className="bg-[#0a0a0a]">
            
            {/* Standard Input */}
            <div className="space-y-2">
               <label className="text-sm font-medium text-zinc-400">Email Address</label>
               <div className="relative group">
                  <input 
                    type="email" 
                    placeholder="name@company.com" 
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all"
                  />
               </div>
            </div>

            {/* Input with Icon */}
            <div className="space-y-2">
               <label className="text-sm font-medium text-zinc-400">Search Team</label>
               <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={18} />
                  <input 
                    type="text" 
                    placeholder="Search members..." 
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg pl-12 pr-4 py-3 text-white focus:outline-none focus:border-white transition-colors"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 flex gap-1">
                     <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">⌘</span>
                     <span className="text-[10px] bg-zinc-800 text-zinc-400 px-1.5 py-0.5 rounded border border-zinc-700">K</span>
                  </div>
               </div>
            </div>

            {/* Password Toggle */}
            <div className="space-y-2">
               <label className="text-sm font-medium text-zinc-400">Password</label>
               <div className="relative">
                  <input 
                    type={showPass ? "text" : "password"}
                    placeholder="••••••••" 
                    className="w-full bg-zinc-900/50 border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all"
                  />
                  <button 
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white transition-colors"
                  >
                     {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
               </div>
            </div>

            {/* Validation State */}
            <div className="space-y-2">
               <label className="text-sm font-medium text-red-400 flex items-center gap-2">
                  <AlertCircle size={14} /> Error State
               </label>
               <input 
                 type="text" 
                 value="Invalid Input"
                 readOnly
                 className="w-full bg-red-500/10 border border-red-500/50 rounded-lg px-4 py-3 text-red-500 focus:outline-none"
               />
            </div>

          </Section>

          {/* 2. NEO-BRUTALISM (Retro Pop) */}
          <Section title="02 — Retro Pop (Brutalist)" className="bg-white text-black">
            
            {/* Hard Shadow Input */}
            <div className="space-y-2">
               <label className="font-black uppercase text-sm">Username</label>
               <input 
                 type="text" 
                 placeholder="@awesome_dev" 
                 className="w-full bg-[#FFDE59] border-4 border-black px-4 py-4 font-bold placeholder:text-black/40 focus:outline-none shadow-[4px_4px_0px_0px_#000] focus:shadow-none focus:translate-x-[4px] focus:translate-y-[4px] transition-all"
               />
            </div>

            {/* Minimal Brutalist */}
            <div className="space-y-2">
               <label className="font-bold font-mono text-sm">COMMAND_LINE</label>
               <div className="flex border-4 border-black bg-white">
                  <span className="p-4 bg-black text-white font-mono border-r-4 border-black">{`>`}</span>
                  <input 
                    type="text" 
                    className="w-full px-4 py-4 font-mono font-bold focus:outline-none"
                    placeholder="Enter command..."
                  />
               </div>
            </div>

            {/* Newsletter Box */}
            <div className="relative">
               <input 
                 type="email" 
                 placeholder="YOUR EMAIL" 
                 className="w-full border-b-4 border-black px-0 py-4 text-3xl font-black placeholder:text-gray-300 focus:outline-none"
               />
               <button className="absolute right-0 top-1/2 -translate-y-1/2 bg-[#FF5757] text-white p-2 border-2 border-black hover:scale-110 transition-transform shadow-[4px_4px_0px_0px_#000]">
                  <ArrowRight strokeWidth={4} />
               </button>
            </div>

          </Section>

          {/* 3. AI / HOLOGRAPHIC (Neon) */}
          <Section title="03 — AI Holographic (Glass)" className="bg-[#050505] relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 blur-[80px] rounded-full pointer-events-none"></div>

             {/* Neon Glow Input */}
             <div className="relative group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-lg blur opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-black rounded-lg leading-none">
                   <div className="pl-4 text-gray-400">
                      <AtSign size={18} />
                   </div>
                   <input 
                     type="text" 
                     className="w-full bg-transparent text-white p-4 focus:outline-none placeholder:text-gray-600 font-mono" 
                     placeholder="ai_prompt" 
                   />
                </div>
             </div>

             {/* Glass Search Bar */}
             <div className="relative">
                <div className="absolute inset-0 bg-white/5 rounded-full blur-md"></div>
                <div className="relative bg-white/10 backdrop-blur-md border border-white/10 rounded-full px-6 py-4 flex items-center gap-4 transition-all focus-within:bg-white/15 focus-within:border-white/30 focus-within:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                   <Search className="text-cyan-400" />
                   <input 
                     type="text" 
                     placeholder="Ask the AI anything..." 
                     className="w-full bg-transparent text-white placeholder:text-white/40 focus:outline-none text-lg"
                   />
                   <Mic className="text-white/50 hover:text-white cursor-pointer transition-colors" />
                </div>
             </div>

             {/* Terminal Input */}
             <div className="bg-black/50 border border-green-500/30 p-4 rounded-lg font-mono text-sm shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                <div className="flex gap-2 text-green-500">
                   <span>$</span>
                   <input 
                     type="text" 
                     className="w-full bg-transparent focus:outline-none text-green-400 placeholder:text-green-900"
                     placeholder="init_system" 
                   />
                   <span className="animate-pulse">_</span>
                </div>
             </div>

          </Section>

          {/* 4. LUXURY / EDITORIAL (Minimalist) */}
          <Section title="04 — Luxury Editorial" className="bg-[#1a1a1a]">
            
            {/* Underline Input */}
            <div className="relative group">
               <input 
                 type="text" 
                 placeholder="Your Name" 
                 className="w-full bg-transparent border-b border-white/20 py-4 text-2xl font-serif italic text-white placeholder:text-white/20 focus:outline-none focus:border-white transition-colors"
               />
            </div>

            {/* Floating Label (Material Style Elevated) */}
            <div className="relative mt-4">
               <input 
                 type="text" 
                 id="floating" 
                 className="peer w-full bg-transparent border border-white/20 rounded-none px-4 py-4 text-white focus:outline-none focus:border-white transition-colors placeholder-transparent"
                 placeholder="Company"
               />
               <label 
                 htmlFor="floating" 
                 className="absolute left-4 -top-3 bg-[#1a1a1a] px-2 text-xs uppercase tracking-widest text-neutral-500 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-neutral-500 peer-placeholder-shown:top-4 peer-focus:-top-3 peer-focus:text-white peer-focus:text-xs"
               >
                  Company
               </label>
            </div>

            {/* Newsletter Minimal */}
            <div className="flex items-end gap-4">
               <div className="flex-1 border-b border-white/20 pb-2 hover:border-white transition-colors">
                  <span className="block text-xs uppercase tracking-widest text-neutral-500 mb-2">Newsletter</span>
                  <input 
                    type="email" 
                    placeholder="email@address.com" 
                    className="w-full bg-transparent text-white focus:outline-none font-light"
                  />
               </div>
               <button className="text-white hover:opacity-70 transition-opacity">
                  <ArrowRight size={20} />
               </button>
            </div>

          </Section>

       {/* 5. FUNCTIONAL / UX (Advanced) */}
          <Section title="05 — Functional & Interactive UX" className="bg-[#0f0f0f]">
             
             {/* 1. Command Palette (CMDK Style) */}
             <div className="relative group w-full z-20">
                <label className="text-xs font-mono text-zinc-500 mb-2 block uppercase tracking-widest">Global Search</label>
                <div className="relative">
                   <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-white transition-colors" size={18} />
                   <input 
                     type="text" 
                     placeholder="Search commands..."
                     className="peer w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-12 pr-12 py-4 text-white focus:outline-none focus:ring-2 focus:ring-zinc-700/50 focus:border-zinc-700 transition-all shadow-xl"
                   />
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1 pointer-events-none opacity-50 peer-focus:opacity-100 transition-opacity">
                      <kbd className="hidden sm:inline-block border border-zinc-700 rounded px-1.5 py-0.5 text-[10px] font-mono text-zinc-400 bg-zinc-800">⌘K</kbd>
                   </div>

                   {/* Animated Dropdown on Focus */}
                   <div className="absolute top-full left-0 w-full mt-2 bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-xl p-2 opacity-0 -translate-y-2 scale-95 pointer-events-none peer-focus:opacity-100 peer-focus:translate-y-0 peer-focus:scale-100 peer-focus:pointer-events-auto transition-all duration-200 origin-top shadow-2xl">
                      <div className="px-2 py-2 text-[10px] font-bold text-zinc-500 uppercase tracking-wider">Suggestions</div>
                      {["Go to Dashboard", "Create New Team", "Invite Members"].map((item, i) => (
                         <button key={i} className="w-full flex items-center justify-between group/item p-2 rounded-lg hover:bg-white/10 transition-colors text-left text-sm text-zinc-400 hover:text-white">
                            <span className="flex items-center gap-3">
                               <Command size={14} /> {item}
                            </span>
                            <ArrowRight size={14} className="opacity-0 group-hover/item:opacity-100 -translate-x-2 group-hover/item:translate-x-0 transition-all" />
                         </button>
                      ))}
                   </div>
                </div>
             </div>

             {/* 2. Smart Upload Zone (State Simulation) */}
             <div className="w-full">
                <label className="text-xs font-mono text-zinc-500 mb-2 block uppercase tracking-widest">File Upload</label>
                {/* We use a self-contained component logic here for demo purposes, 
                    typically you'd extract this to a separate component file */}
                <UploadZoneDemo />
             </div>

             {/* 3. Interactive Tag Input */}
             <div className="w-full md:col-span-2">
                <label className="text-xs font-mono text-zinc-500 mb-2 block uppercase tracking-widest">Tags (Press Enter)</label>
                <div className="flex flex-wrap items-center gap-2 p-2 bg-zinc-900 border border-zinc-800 rounded-xl focus-within:border-zinc-600 focus-within:ring-1 focus-within:ring-zinc-600 transition-all">
                   {["Design", "Development", "Marketing"].map(tag => (
                      <span key={tag} className="flex items-center gap-1 px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-zinc-300">
                         {tag}
                         <button className="hover:text-white"><X size={12} /></button>
                      </span>
                   ))}
                   <input 
                     type="text" 
                     placeholder="Add tag..." 
                     className="bg-transparent px-2 py-1 text-sm text-white focus:outline-none placeholder:text-zinc-600 min-w-[80px] flex-1"
                   />
                </div>
             </div>

          </Section>


        </div>
      </div>
    </div>
  );
};

export default InputsDemo;