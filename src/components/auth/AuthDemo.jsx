import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Lock, Mail, ArrowRight, Github, Twitter, Chrome, 
  Fingerprint, Smartphone, User, ShieldCheck, Check, 
  Eye, EyeOff, KeyRound, RefreshCw
} from "lucide-react";

// --- HELPERS ---
const Section = ({ title, children, className = "" }) => (
  <div className={`p-8 rounded-[2rem] border border-white/10 relative bg-zinc-950/50 overflow-hidden ${className}`}>
    <h3 className="text-zinc-500 text-xs font-mono uppercase tracking-widest mb-8 border-b border-white/5 pb-4 flex items-center gap-2">
      <Lock size={14} /> {title}
    </h3>
    <div className="w-full flex items-center justify-center relative">
      {children}
    </div>
  </div>
);

// --- 1. GLASS LOGIN CARD ---
const GlassLogin = () => {
  return (
    <div className="w-full max-w-sm bg-zinc-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 relative overflow-hidden group">
      {/* Glow Effect */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-[50px] pointer-events-none"></div>
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 text-white border border-white/5">
           <Lock size={20} />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Welcome Back</h3>
        <p className="text-zinc-400 text-sm mb-8">Enter your credentials to access your vault.</p>
        
        <div className="space-y-4">
           <input type="email" placeholder="Email" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-purple-500 transition-colors" />
           <input type="password" placeholder="Password" className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-purple-500 transition-colors" />
           <button className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-zinc-200 transition-colors">Sign In</button>
        </div>
        
        <div className="mt-6 text-center">
           <a href="#" className="text-xs text-zinc-500 hover:text-white transition-colors">Forgot Password?</a>
        </div>
      </div>
    </div>
  );
};

// --- 2. SOCIAL AUTH ROW ---
const SocialAuth = () => {
  return (
    <div className="flex flex-col gap-3 w-full max-w-xs">
       <button className="w-full flex items-center justify-center gap-3 bg-zinc-900 border border-white/10 hover:bg-white hover:text-black hover:border-transparent text-white py-2.5 rounded-xl transition-all duration-300 group">
          <Chrome size={18} />
          <span className="text-sm font-medium">Continue with Google</span>
       </button>
       <button className="w-full flex items-center justify-center gap-3 bg-zinc-900 border border-white/10 hover:bg-white hover:text-black hover:border-transparent text-white py-2.5 rounded-xl transition-all duration-300 group">
          <Github size={18} />
          <span className="text-sm font-medium">Continue with GitHub</span>
       </button>
       <button className="w-full flex items-center justify-center gap-3 bg-zinc-900 border border-white/10 hover:bg-[#1DA1F2] hover:text-white hover:border-transparent text-white py-2.5 rounded-xl transition-all duration-300 group">
          <Twitter size={18} />
          <span className="text-sm font-medium">Continue with Twitter</span>
       </button>
    </div>
  );
};

// --- 3. SPLIT SCREEN PREVIEW ---
const SplitScreen = () => {
  return (
    <div className="w-full max-w-2xl h-80 flex rounded-2xl overflow-hidden border border-white/10">
       {/* Left: Form */}
       <div className="w-1/2 bg-[#0a0a0a] p-8 flex flex-col justify-center">
          <h4 className="text-white font-bold text-xl mb-4">Create Account</h4>
          <div className="space-y-3">
             <input className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-xs text-white" placeholder="Name" />
             <input className="w-full bg-zinc-900 border border-white/10 rounded-lg px-3 py-2 text-xs text-white" placeholder="Email" />
             <button className="w-full bg-emerald-500 text-black text-xs font-bold py-2 rounded-lg">Sign Up</button>
          </div>
       </div>
       {/* Right: Visual */}
       <div className="w-1/2 bg-zinc-900 relative">
          <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=600" className="w-full h-full object-cover opacity-50 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-6">
             <div>
                <p className="text-white font-bold text-sm">"The future is here."</p>
                <p className="text-zinc-500 text-xs">Join 10k+ users</p>
             </div>
          </div>
       </div>
    </div>
  );
};

// --- 4. OTP / 2FA INPUT ---
const OtpVerify = () => {
  return (
    <div className="text-center">
       <div className="w-12 h-12 bg-zinc-800 rounded-full flex items-center justify-center text-white mx-auto mb-4 border border-white/10">
          <Smartphone size={20} />
       </div>
       <h4 className="text-white font-bold mb-1">2-Step Verification</h4>
       <p className="text-zinc-500 text-xs mb-6">Enter the code sent to +1 234 *** **89</p>
       
       <div className="flex gap-2 justify-center mb-6">
          {[1,2,3,4].map(i => (
             <div key={i} className="w-10 h-12 bg-zinc-900 border border-white/10 rounded-lg flex items-center justify-center text-lg font-bold text-white focus-within:border-emerald-500 transition-colors">
                <span className={i === 1 ? "animate-pulse" : ""}>{i === 1 ? "|" : ""}</span>
             </div>
          ))}
       </div>
       <button className="text-xs text-emerald-500 hover:text-emerald-400 font-medium">Resend Code</button>
    </div>
  );
};

// --- 5. ROLE SELECTOR ---
const RoleSelect = () => {
   const [selected, setSelected] = useState("creator");
   return (
      <div className="grid grid-cols-2 gap-4 w-full max-w-md">
         {[
            { id: "creator", label: "Creator", icon: User, desc: "I want to share content" },
            { id: "brand", label: "Brand", icon: ShieldCheck, desc: "I want to hire creators" }
         ].map((role) => (
            <div 
               key={role.id}
               onClick={() => setSelected(role.id)}
               className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  selected === role.id 
                  ? "bg-zinc-800 border-emerald-500 ring-1 ring-emerald-500" 
                  : "bg-zinc-900 border-white/10 hover:bg-zinc-800"
               }`}
            >
               <div className={`w-8 h-8 rounded-full flex items-center justify-center mb-3 ${selected === role.id ? "bg-emerald-500 text-black" : "bg-zinc-800 text-zinc-400"}`}>
                  <role.icon size={16} />
               </div>
               <h4 className="text-white font-bold text-sm">{role.label}</h4>
               <p className="text-zinc-500 text-xs mt-1">{role.desc}</p>
            </div>
         ))}
      </div>
   );
};

// --- 6. BIOMETRIC SCAN (Visual) ---
const BiometricLogin = () => {
   return (
      <div className="w-full max-w-xs flex flex-col items-center">
         <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
            <motion.div 
               className="absolute inset-0 bg-emerald-500/20 rounded-full"
               animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
               transition={{ duration: 2, repeat: Infinity }}
            />
            <div className="relative z-10 w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center border border-emerald-500/50 text-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
               <Fingerprint size={32} />
               <motion.div 
                  className="absolute top-0 w-full h-1 bg-emerald-500/50 blur-[2px]"
                  animate={{ top: ["0%", "100%", "0%"] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
               />
            </div>
         </div>
         <h4 className="text-white font-bold">Touch ID</h4>
         <p className="text-zinc-500 text-xs mt-1">Place your finger on the sensor</p>
      </div>
   );
};

// --- 7. TOGGLE AUTH (Sign In / Sign Up) ---
const AuthToggle = () => {
   const [mode, setMode] = useState("signin");
   return (
      <div className="bg-zinc-900 p-1 rounded-full border border-white/10 flex relative w-64">
         <motion.div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-zinc-700 rounded-full shadow-sm z-0"
            animate={{ left: mode === "signin" ? "4px" : "50%" }}
            transition={{ type: "spring", stiffness: 400, damping: 30 }}
         />
         <button onClick={() => setMode("signin")} className="flex-1 relative z-10 py-2 text-xs font-bold text-white text-center">Sign In</button>
         <button onClick={() => setMode("signup")} className="flex-1 relative z-10 py-2 text-xs font-bold text-white text-center">Sign Up</button>
      </div>
   );
};

// --- 8. MAGIC LINK SENT ---
const MagicLink = () => {
   return (
      <div className="text-center w-full max-w-xs">
         <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center text-white mx-auto mb-6 border border-white/10 rotate-3 group hover:rotate-6 transition-transform">
            <Mail size={28} />
            <div className="absolute -top-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full flex items-center justify-center border-4 border-black">
               <Check size={12} className="text-black stroke-[4px]" />
            </div>
         </div>
         <h3 className="text-xl font-bold text-white mb-2">Check your inbox</h3>
         <p className="text-zinc-400 text-sm mb-6">We sent a magic link to <span className="text-white font-bold">user@example.com</span></p>
         <button className="flex items-center justify-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors">
            <RefreshCw size={14} /> Resend Email
         </button>
      </div>
   );
};

// --- 9. PASSWORD REVEAL INPUT ---
const PasswordField = () => {
   const [visible, setVisible] = useState(false);
   return (
      <div className="relative w-full max-w-xs">
         <div className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">
            <KeyRound size={16} />
         </div>
         <input 
            type={visible ? "text" : "password"} 
            value="supersecret123" 
            readOnly
            className="w-full bg-zinc-900 border border-white/10 rounded-xl py-3 pl-10 pr-10 text-white text-sm outline-none focus:border-white/30"
         />
         <button 
            onClick={() => setVisible(!visible)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-white"
         >
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
         </button>
      </div>
   );
};

// --- 10. AVATAR UPLOAD (Onboarding) ---
const AvatarUpload = () => {
   return (
      <div className="flex flex-col items-center gap-4">
         <div className="relative group cursor-pointer">
            <div className="w-24 h-24 rounded-full bg-zinc-800 border-2 border-dashed border-zinc-600 flex items-center justify-center overflow-hidden group-hover:border-white transition-colors">
               <User size={32} className="text-zinc-500 group-hover:text-white" />
            </div>
            <div className="absolute bottom-0 right-0 p-1.5 bg-emerald-500 rounded-full text-black border-4 border-[#0a0a0a]">
               <RefreshCw size={12} />
            </div>
         </div>
         <div className="text-center">
            <button className="text-xs font-bold text-white bg-zinc-800 px-3 py-1.5 rounded-lg hover:bg-zinc-700">Upload Photo</button>
         </div>
      </div>
   );
};

// --- MAIN PAGE ---
const AuthDemo = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20">
      <div className="max-w-7xl mx-auto">
        
        <div className="mb-20">
           <span className="text-purple-500 font-mono text-xs uppercase tracking-widest mb-2 block">Component Library</span>
           <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
             Auth <span className="text-zinc-600">& Access.</span>
           </h1>
           <p className="text-zinc-400 text-lg max-w-2xl">
             Login screens, onboarding flows, and security verification UI.
           </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          <Section title="01 — Glass Login Card">
             <GlassLogin />
          </Section>

          <Section title="02 — Social Buttons">
             <SocialAuth />
          </Section>

          <Section title="03 — Split Screen" className="lg:col-span-2">
             <SplitScreen />
          </Section>

          <Section title="04 — OTP Verify">
             <OtpVerify />
          </Section>

          <Section title="05 — Role Selection" className="lg:col-span-2">
             <RoleSelect />
          </Section>

          <Section title="06 — Biometric Scan">
             <BiometricLogin />
          </Section>

          <Section title="07 — Auth Toggle">
             <AuthToggle />
          </Section>

          <Section title="08 — Magic Link Sent">
             <MagicLink />
          </Section>

          <Section title="09 — Password Reveal">
             <PasswordField />
          </Section>

          <Section title="10 — Avatar Upload">
             <AvatarUpload />
          </Section>

        </div>
      </div>
    </div>
  );
};

export default AuthDemo;