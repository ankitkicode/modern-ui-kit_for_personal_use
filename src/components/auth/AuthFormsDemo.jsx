import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mail, Lock, User, ArrowRight, Github, Twitter, Chrome, 
  Eye, EyeOff, CheckCircle2, ChevronLeft, KeyRound, Smartphone 
} from "lucide-react";

// --- REUSABLE COMPONENTS ---

// 1. Input Field Wrapper
const InputGroup = ({ icon: Icon, type = "text", placeholder, value, onChange, error }) => {
  const [showPass, setShowPass] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="space-y-1">
      <div className={`relative group flex items-center bg-zinc-900/50 border rounded-xl transition-all duration-300 ${error ? "border-red-500/50" : "border-white/10 focus-within:border-emerald-500 focus-within:bg-zinc-900"}`}>
        <div className="pl-4 text-zinc-500 group-focus-within:text-emerald-500 transition-colors">
          {Icon && <Icon size={18} />}
        </div>
        <input 
          type={isPassword ? (showPass ? "text" : "password") : type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          className="w-full bg-transparent p-4 text-sm text-white placeholder:text-zinc-600 outline-none"
        />
        {isPassword && (
          <button 
            type="button"
            onClick={() => setShowPass(!showPass)}
            className="pr-4 text-zinc-500 hover:text-white transition-colors"
          >
            {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {error && <p className="text-xs text-red-500 px-1">{error}</p>}
    </div>
  );
};

// 2. Primary Button
const AuthButton = ({ children, onClick, loading, variant = "primary" }) => (
  <button 
    onClick={onClick}
    disabled={loading}
    className={`w-full py-3.5 rounded-xl font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 ${
      variant === "primary" 
      ? "bg-white text-black hover:bg-zinc-200" 
      : "bg-zinc-800 text-white hover:bg-zinc-700"
    }`}
  >
    {loading ? (
      <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
    ) : children}
  </button>
);

// 3. Social Divider
const SocialDivider = () => (
  <div className="flex items-center gap-4 my-6">
    <div className="h-[1px] bg-white/10 flex-1"></div>
    <span className="text-xs text-zinc-500 uppercase font-medium">Or continue with</span>
    <div className="h-[1px] bg-white/10 flex-1"></div>
  </div>
);

// 4. Social Grid
const SocialGrid = () => (
  <div className="grid grid-cols-3 gap-3">
    {[
      { icon: Chrome, label: "Google" },
      { icon: Github, label: "GitHub" },
      { icon: Twitter, label: "Twitter" }
    ].map((item, i) => (
      <button key={i} className="flex items-center justify-center h-12 rounded-xl bg-zinc-900 border border-white/10 hover:bg-zinc-800 hover:border-white/20 text-white transition-all">
        <item.icon size={20} />
      </button>
    ))}
  </div>
);

// --- FORMS ---

// A. LOGIN FORM
const LoginForm = ({ setView }) => {
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: 20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
        <p className="text-zinc-400 text-sm">Enter your credentials to access your account.</p>
      </div>

      <form onSubmit={handleLogin} className="space-y-4">
        <InputGroup icon={Mail} type="email" placeholder="name@example.com" />
        <div className="space-y-1">
          <InputGroup icon={Lock} type="password" placeholder="Enter password" />
          <div className="flex justify-end">
            <button type="button" onClick={() => setView("forgot")} className="text-xs text-zinc-500 hover:text-white transition-colors">
              Forgot password?
            </button>
          </div>
        </div>
        <AuthButton loading={loading} onClick={handleLogin}>Sign In</AuthButton>
      </form>

      <SocialDivider />
      <SocialGrid />

      <p className="text-center text-xs text-zinc-500 mt-8">
        Don't have an account?{" "}
        <button onClick={() => setView("register")} className="text-emerald-400 hover:text-emerald-300 font-bold ml-1 transition-colors">
          Sign up
        </button>
      </p>
    </motion.div>
  );
};

// B. REGISTER FORM
const RegisterForm = ({ setView }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }} 
      animate={{ opacity: 1, x: 0 }} 
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-2">Create account</h2>
        <p className="text-zinc-400 text-sm">Start your 14-day free trial. No credit card required.</p>
      </div>

      <form className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
           <InputGroup icon={User} placeholder="First name" />
           <InputGroup icon={User} placeholder="Last name" />
        </div>
        <InputGroup icon={Mail} type="email" placeholder="name@example.com" />
        <InputGroup icon={Lock} type="password" placeholder="Create password" />
        
        <div className="flex items-start gap-3 p-1">
           <input type="checkbox" className="mt-1 rounded bg-zinc-800 border-zinc-700 accent-emerald-500" />
           <p className="text-xs text-zinc-500 leading-relaxed">
              I agree to the <a href="#" className="underline hover:text-white">Terms of Service</a> and <a href="#" className="underline hover:text-white">Privacy Policy</a>.
           </p>
        </div>

        <AuthButton onClick={() => setView("otp")}>Create Account</AuthButton>
      </form>

      <SocialDivider />
      <SocialGrid />

      <p className="text-center text-xs text-zinc-500 mt-8">
        Already have an account?{" "}
        <button onClick={() => setView("login")} className="text-emerald-400 hover:text-emerald-300 font-bold ml-1 transition-colors">
          Log in
        </button>
      </p>
    </motion.div>
  );
};

// C. FORGOT PASSWORD
const ForgotForm = ({ setView }) => {
  const [sent, setSent] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }} 
      animate={{ opacity: 1, scale: 1 }} 
      exit={{ opacity: 0, scale: 0.95 }}
      className="space-y-6"
    >
      <button onClick={() => setView("login")} className="flex items-center gap-2 text-xs text-zinc-500 hover:text-white mb-4 transition-colors">
         <ChevronLeft size={14} /> Back to Login
      </button>

      <div className="text-center mb-8">
        <div className="w-16 h-16 bg-zinc-900 rounded-2xl flex items-center justify-center mx-auto mb-6 border border-white/10">
           <KeyRound size={32} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">Reset Password</h2>
        <p className="text-zinc-400 text-sm">Enter your email and we'll send you instructions to reset your password.</p>
      </div>

      {!sent ? (
         <div className="space-y-4">
            <InputGroup icon={Mail} type="email" placeholder="Enter your email" />
            <AuthButton onClick={() => setSent(true)}>Send Instructions</AuthButton>
         </div>
      ) : (
         <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4 flex items-start gap-3">
            <CheckCircle2 className="text-emerald-500 shrink-0" size={20} />
            <div>
               <h4 className="text-emerald-500 font-bold text-sm mb-1">Email Sent</h4>
               <p className="text-zinc-400 text-xs">Check your inbox for the reset link. If you don't see it, check spam.</p>
            </div>
         </div>
      )}
    </motion.div>
  );
};

// D. OTP VERIFICATION
const OtpForm = ({ setView }) => {
   return (
     <motion.div 
       initial={{ opacity: 0, x: 20 }} 
       animate={{ opacity: 1, x: 0 }} 
       exit={{ opacity: 0, x: -20 }}
       className="text-center"
     >
       <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center text-white mx-auto mb-6 border border-white/10">
          <Smartphone size={28} />
       </div>
       <h4 className="text-2xl font-bold text-white mb-2">Verify Email</h4>
       <p className="text-zinc-400 text-sm mb-8">We've sent a 4-digit code to <span className="text-white">user@example.com</span></p>
       
       <div className="flex gap-3 justify-center mb-8">
          {[1,2,3,4].map(i => (
             <input 
               key={i} 
               maxLength={1}
               className="w-14 h-16 bg-zinc-900 border border-white/10 rounded-xl text-center text-2xl font-bold text-white outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all caret-emerald-500"
             />
          ))}
       </div>
       
       <AuthButton onClick={() => setView("login")}>Verify & Continue</AuthButton>
       
       <div className="mt-6">
          <button className="text-xs text-zinc-500 hover:text-white">Didn't receive code? Resend</button>
       </div>
     </motion.div>
   );
 };

// --- MAIN DEMO PAGE ---
const AuthFormsDemo = () => {
  const [view, setView] = useState("login"); // login, register, forgot, otp

  return (
    <div className="min-h-screen bg-[#050505] text-white p-6 md:p-20 flex items-center justify-center relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
         <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-purple-900/20 rounded-full blur-[120px]"></div>
         <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-900/10 rounded-full blur-[120px]"></div>
      </div>

      <div className="w-full max-w-md relative z-10">
         
         {/* Switcher Tabs (Demo Only) */}
         <div className="flex justify-center mb-8 gap-2">
            {["login", "register", "forgot", "otp"].map(v => (
               <button 
                  key={v}
                  onClick={() => setView(v)}
                  className={`px-3 py-1 rounded text-xs font-mono uppercase tracking-wider transition-colors ${view === v ? "bg-white text-black font-bold" : "text-zinc-600 hover:text-zinc-400"}`}
               >
                  {v}
               </button>
            ))}
         </div>

         {/* Form Container */}
         <div className="bg-[#0a0a0a] border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            {/* Top Shine */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
            
            <AnimatePresence mode="wait">
               {view === "login" && <LoginForm key="login" setView={setView} />}
               {view === "register" && <RegisterForm key="register" setView={setView} />}
               {view === "forgot" && <ForgotForm key="forgot" setView={setView} />}
               {view === "otp" && <OtpForm key="otp" setView={setView} />}
            </AnimatePresence>
         </div>

         {/* Footer Links */}
         <div className="text-center mt-8 space-x-6 text-xs text-zinc-600">
            <a href="#" className="hover:text-zinc-400">Privacy</a>
            <a href="#" className="hover:text-zinc-400">Terms</a>
            <a href="#" className="hover:text-zinc-400">Help</a>
         </div>

      </div>
    </div>
  );
};

export default AuthFormsDemo;