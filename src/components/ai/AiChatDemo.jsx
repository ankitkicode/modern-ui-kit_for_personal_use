import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Bot, User, Send, Mic, Paperclip, Sparkles, Copy, 
  RefreshCw, ThumbsUp, ThumbsDown, StopCircle, 
  MoreHorizontal, Image as ImageIcon, Code, Zap,
  Wand2, Cpu, MessageSquare
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden flex flex-col items-center justify-center gap-6 ${className}`}>
    <h3 className="absolute top-6 left-6 text-zinc-500 text-xs font-mono uppercase tracking-widest flex items-center gap-2">
      <Bot size={12} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center pt-4">
      {children}
    </div>
  </div>
);

// --- 1. STREAMING CHAT BUBBLE (Typewriter) ---
const StreamingMessage = () => {
  const text = "Here is a breakdown of the quantum physics simulation you requested. It involves entangling two particles...";
  const [display, setDisplay] = useState("");
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplay(prev => prev + text.charAt(i));
        i++;
      } else {
        setIsDone(true);
        clearInterval(timer);
      }
    }, 30); // Speed of typing
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex gap-4 w-full max-w-md">
       <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shrink-0">
          <Sparkles size={16} className="text-white" />
       </div>
       <div className="flex-1 space-y-2">
          <p className="text-zinc-300 text-sm leading-relaxed">
             {display}
             {!isDone && <span className="inline-block w-1.5 h-4 bg-emerald-500 ml-1 align-middle animate-pulse"></span>}
          </p>
          {isDone && (
             <motion.div 
               initial={{ opacity: 0 }} animate={{ opacity: 1 }}
               className="flex gap-2 text-zinc-500"
             >
                <button className="hover:text-white"><Copy size={14} /></button>
                <button className="hover:text-white"><RefreshCw size={14} /></button>
             </motion.div>
          )}
       </div>
    </div>
  );
};

// --- 2. FLOATING PROMPT INPUT ---
const PromptInput = () => {
  return (
    <div className="w-full max-w-lg relative group">
       <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl opacity-20 group-hover:opacity-40 transition-opacity blur"></div>
       <div className="relative bg-[#0a0a0a] rounded-2xl border border-white/10 p-2 flex items-end gap-2">
          <button className="p-3 text-zinc-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors">
             <Paperclip size={20} />
          </button>
          <textarea 
             placeholder="Message AI..." 
             className="w-full bg-transparent text-white text-sm placeholder:text-zinc-600 outline-none resize-none py-3 max-h-32 min-h-[44px]" 
             rows={1}
          />
          <button className="p-3 bg-white text-black rounded-xl hover:bg-zinc-200 transition-colors">
             <ArrowUpIcon />
          </button>
       </div>
    </div>
  );
};
const ArrowUpIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg>;

// --- 3. THINKING STATE (Processing) ---
const ThinkingIndicator = () => {
  return (
    <div className="flex items-center gap-3 bg-zinc-900 border border-white/10 px-4 py-3 rounded-full w-fit">
       <div className="flex gap-1">
          <motion.div 
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} 
             transition={{ duration: 1, repeat: Infinity, delay: 0 }}
             className="w-2 h-2 bg-emerald-500 rounded-full"
          />
          <motion.div 
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} 
             transition={{ duration: 1, repeat: Infinity, delay: 0.2 }}
             className="w-2 h-2 bg-emerald-500 rounded-full"
          />
          <motion.div 
             animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} 
             transition={{ duration: 1, repeat: Infinity, delay: 0.4 }}
             className="w-2 h-2 bg-emerald-500 rounded-full"
          />
       </div>
       <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">Reasoning...</span>
    </div>
  );
};

// --- 4. SUGGESTION CHIPS (Starter Prompts) ---
const SuggestionGrid = () => {
   const prompts = [
      { icon: Code, text: "Refactor this code" },
         { icon: ImageIcon, text: "Generate an image" }, // ✅ FIXED
      { icon: Wand2, text: "Write a blog post" },
      { icon: Zap, text: "Brainstorm ideas" },
   ];

   return (
      <div className="grid grid-cols-2 gap-3 w-full max-w-md">
         {prompts.map((p, i) => (
            <button 
               key={i} 
               className="flex flex-col gap-2 p-4 bg-zinc-900 border border-white/5 rounded-xl hover:bg-zinc-800 hover:border-white/10 text-left transition-all group"
            >
               <p.icon size={18} className="text-zinc-500 group-hover:text-white transition-colors" />
               <span className="text-sm text-zinc-300 font-medium">{p.text}</span>
            </button>
         ))}
      </div>
   );
};

// --- 5. CODE BLOCK (With Syntax) ---
const CodeBlock = () => {
   const [copied, setCopied] = useState(false);
   
   return (
      <div className="w-full max-w-md bg-[#0d0d0d] border border-white/10 rounded-xl overflow-hidden font-mono text-sm">
         <div className="flex justify-between items-center px-4 py-2 bg-white/5 border-b border-white/5">
            <span className="text-xs text-zinc-500">script.js</span>
            <button 
               onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }}
               className="flex items-center gap-1.5 text-zinc-400 hover:text-white text-xs"
            >
               {copied ? <CheckIcon /> : <Copy size={12} />}
               {copied ? "Copied!" : "Copy code"}
            </button>
         </div>
         <div className="p-4 text-zinc-300 overflow-x-auto">
            <p><span className="text-purple-400">const</span> <span className="text-blue-400">ai</span> = <span className="text-yellow-300">new</span> <span className="text-emerald-400">Model</span>();</p>
            <p><span className="text-purple-400">await</span> ai.<span className="text-blue-400">generate</span>(<span className="text-orange-400">"Hello world"</span>);</p>
            <p className="text-zinc-500">// Returns a promise</p>
         </div>
      </div>
   );
};
const CheckIcon = () => <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="20 6 9 17 4 12"/></svg>;

// --- 6. VOICE MODE (Visualizer) ---
const VoiceMode = () => {
   return (
      <div className="flex flex-col items-center gap-6">
         <div className="flex items-center justify-center gap-1 h-12">
            {[...Array(5)].map((_, i) => (
               <motion.div 
                  key={i}
                  className="w-2 bg-white rounded-full"
                  animate={{ height: [10, Math.random() * 40 + 10, 10] }}
                  transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.1 }}
               />
            ))}
         </div>
         <button className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(239,68,68,0.4)] hover:scale-105 transition-transform">
            <StopCircle size={32} fill="white" />
         </button>
         <p className="text-zinc-500 text-xs uppercase tracking-widest">Listening...</p>
      </div>
   );
};

// --- 7. MODEL SWITCHER (Dropdown) ---
const ModelSwitcher = () => {
   return (
      <div className="flex items-center gap-2 bg-zinc-900 border border-white/10 rounded-lg p-1 pr-3 cursor-pointer hover:bg-zinc-800 transition-colors">
         <div className="p-1.5 bg-emerald-500/10 rounded text-emerald-500">
            <Zap size={16} fill="currentColor" />
         </div>
         <div className="flex flex-col">
            <span className="text-xs font-bold text-white leading-none">GPT-4o</span>
            <span className="text-[9px] text-zinc-500 leading-none mt-0.5">Fastest model</span>
         </div>
         <ChevronDownIcon />
      </div>
   );
};
const ChevronDownIcon = () => <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-zinc-500 ml-2"><path d="m6 9 6 6 6-6"/></svg>;

// --- 8. AI IMAGE GENERATION (Loading) ---
const ImageGenLoader = () => {
   return (
      <div className="w-48 h-48 bg-zinc-900 border border-white/10 rounded-2xl relative overflow-hidden flex items-center justify-center">
         <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/20 via-purple-500/20 to-pink-500/20 animate-pulse"></div>
         <div className="relative z-10 flex flex-col items-center gap-2">
            <Sparkles size={24} className="text-white animate-spin-slow" />
            <span className="text-xs font-bold text-zinc-400">Generating...</span>
         </div>
         {/* Shimmer line */}
         <div className="absolute top-0 -left-[100%] w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer"></div>
         <style jsx>{`
            .animate-spin-slow { animation: spin 3s linear infinite; }
            @keyframes spin { 100% { transform: rotate(360deg); } }
            .animate-shimmer { animation: shimmer 2s infinite; }
            @keyframes shimmer { 100% { transform: translateX(200%); } }
         `}</style>
      </div>
   );
};

// --- 9. SIDEBAR HISTORY ITEM ---
const HistoryItem = () => {
   return (
      <div className="w-full max-w-xs bg-zinc-900 border border-white/10 rounded-lg p-3 flex items-center justify-between group cursor-pointer hover:bg-zinc-800 transition-colors">
         <div className="flex items-center gap-3 overflow-hidden">
            <MessageSquare size={16} className="text-zinc-500 shrink-0" />
            <span className="text-sm text-zinc-300 truncate group-hover:text-white">React Component Help</span>
         </div>
         <button className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-white transition-opacity">
            <MoreHorizontal size={14} />
         </button>
      </div>
   );
};

// --- 10. REGENERATE CONTROLS ---
const ResponseControls = () => {
   return (
      <div className="flex gap-2">
         <button className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 border border-white/10 rounded-md text-xs text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
            <RefreshCw size={12} /> Regenerate
         </button>
         <div className="flex gap-1">
            <button className="p-1.5 bg-zinc-900 border border-white/10 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800">
               <ThumbsUp size={12} />
            </button>
            <button className="p-1.5 bg-zinc-900 border border-white/10 rounded-md text-zinc-400 hover:text-white hover:bg-zinc-800">
               <ThumbsDown size={12} />
            </button>
         </div>
      </div>
   );
};

// --- 11. CPU / TOKEN USAGE ---
const TokenUsage = () => {
   return (
      <div className="flex items-center gap-4 bg-zinc-900 border border-white/10 px-4 py-2 rounded-full">
         <div className="flex items-center gap-2">
            <Cpu size={14} className="text-blue-400" />
            <span className="text-xs text-zinc-300 font-mono">24ms</span>
         </div>
         <div className="w-px h-3 bg-zinc-700"></div>
         <div className="flex items-center gap-2">
            <Zap size={14} className="text-yellow-400" />
            <span className="text-xs text-zinc-300 font-mono">420 tokens</span>
         </div>
      </div>
   );
};

// --- 12. ATTACHMENT PILL ---
const Attachment = () => {
   return (
      <div className="group relative w-20 h-20 bg-zinc-800 rounded-xl border border-white/10 overflow-hidden cursor-pointer">
         <img src="https://images.unsplash.com/photo-1580927752452-89d86da3fa0a?q=80&w=200" className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
         <button className="absolute top-1 right-1 bg-black/50 rounded-full p-0.5 text-white opacity-0 group-hover:opacity-100 transition-opacity">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
         </button>
      </div>
   );
};

// --- MAIN PAGE ---
const AiChatDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        <div className="mb-20">
           <span className="text-emerald-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">AI <span className="text-zinc-600">& Chat UI.</span></h1>
           <p className="text-zinc-400 text-lg max-w-2xl">Streaming text bubbles, prompt inputs, and generative interfaces.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <Section title="01 — Streaming Text" className="lg:col-span-2"><StreamingMessage /></Section>
           <Section title="02 — Thinking State"><ThinkingIndicator /></Section>
           <Section title="03 — Floating Input" className="lg:col-span-2"><PromptInput /></Section>
           <Section title="04 — Model Switcher"><ModelSwitcher /></Section>
           <Section title="05 — Suggestion Grid" className="lg:col-span-2"><SuggestionGrid /></Section>
           <Section title="06 — Voice Mode"><VoiceMode /></Section>
           <Section title="07 — Code Block" className="lg:col-span-2"><CodeBlock /></Section>
           <Section title="08 — Image Gen Loader"><ImageGenLoader /></Section>
           <Section title="09 — History Item"><HistoryItem /></Section>
           <Section title="10 — Response Controls"><ResponseControls /></Section>
           <Section title="11 — Token Usage"><TokenUsage /></Section>
           <Section title="12 — Attachment"><Attachment /></Section>
        </div>
      </div>
    </div>
  );
};

export default AiChatDemo;