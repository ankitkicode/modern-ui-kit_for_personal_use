import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Code, Database, Server, Cpu, Globe, Terminal, Briefcase, GraduationCap, Star } from "lucide-react";

// --- DATA ---
const stack = [
  "React.js", "Next.js", "Node.js", "Express", "MongoDB", "Redux", "Tailwind", "GSAP", "Framer Motion", "TypeScript", "OpenAI API", "Git"
];

const experience = [
  {
    role: "MERN Stack Developer",
    company: "Incubation Masters",
    period: "May 2025 — Present",
    desc: "Building production MERN apps, integrating LLMs, and optimizing performance."
  },
  {
    role: "Full-Stack Intern",
    company: "TechEunoia International",
    period: "Nov 2024 — Mar 2025",
    desc: "Developed UI screens, connected real-time APIs, and implemented Redux state management."
  },
  {
    role: "Developer Trainee",
    company: "Kurukshetra Coding School",
    period: "Jun 2024 — Oct 2024",
    desc: "Hands-on MERN training. Built CRUD apps and practiced API development."
  }
];

const education = [
  {
    degree: "B.Tech Computer Science",
    school: "State University",
    period: "2020 — 2024",
    grade: "CGPA 7.7"
  },
  {
    degree: "Higher Secondary (12th)",
    school: "Govt School (MP Board)",
    period: "2020",
    grade: "76%"
  }
];

const testimonials = [
  {
    text: "Ankit delivered high-quality MERN features consistently. His understanding of AI/LLM integrations improved our internal tools massively.",
    author: "Senior Dev",
    role: "Incubation Masters"
  },
  {
    text: "Reliable, disciplined, and fast. Ankit transformed UI screens with reusable React components and strong API handling.",
    author: "Project Lead",
    role: "TechEunoia"
  },
  {
    text: "He learns incredibly fast and is passionate about building scalable apps. His work exceeded expectations.",
    author: "Mentor",
    role: "Kurukshetra"
  }
];

// --- SUB-COMPONENTS ---

const MarqueeItem = ({ text }) => (
  <div className="flex items-center gap-4 px-8 opacity-50 hover:opacity-100 transition-opacity duration-300">
    <span className="text-4xl md:text-6xl font-bold uppercase tracking-tighter text-transparent stroke-text hover:text-white hover:stroke-0 transition-all cursor-default">
      {text}
    </span>
    <div className="w-2 h-2 bg-[#00ff9d] rounded-full"></div>
  </div>
);

const TimelineItem = ({ item, icon: Icon }) => (
  <div className="group flex flex-col md:flex-row justify-between items-start md:items-center py-8 border-b border-white/10 hover:bg-white/5 transition-colors duration-300 px-4 -mx-4 rounded-lg">
    <div className="flex gap-6">
       <div className="mt-1 p-2 rounded-full border border-white/10 bg-white/5 text-neutral-400 group-hover:text-[#00ff9d] group-hover:border-[#00ff9d] transition-colors">
          <Icon size={18} />
       </div>
       <div>
          <h4 className="text-xl font-bold text-white group-hover:text-[#00ff9d] transition-colors">{item.role || item.degree}</h4>
          <p className="text-sm text-neutral-400">{item.company || item.school}</p>
          {item.desc && <p className="text-sm text-neutral-500 mt-2 max-w-md leading-relaxed">{item.desc}</p>}
       </div>
    </div>
    <div className="mt-4 md:mt-0 text-right">
       <span className="font-mono text-xs uppercase tracking-widest text-neutral-500 block mb-1">{item.period}</span>
       {item.grade && <span className="font-mono text-xs text-[#00ff9d]">{item.grade}</span>}
    </div>
  </div>
);

const About6 = () => {
  return (
    <section className="bg-[#0A0A0A] text-[#E0E0E0] py-32 relative overflow-hidden">
      
      {/* 1. BIO HEADER */}
      <div className="max-w-[1400px] mx-auto px-6 mb-32">
         <span className="font-mono text-xs uppercase tracking-widest text-[#00ff9d] mb-6 block">
            ( The Developer )
         </span>
         <h2 className="text-4xl md:text-7xl font-medium leading-[1.1] mb-12">
            MERN Stack Developer with an eye for <span className="text-[#00ff9d]">AI-driven</span> features.
         </h2>
         <div className="grid md:grid-cols-12 gap-12">
            <div className="md:col-span-8">
               <p className="text-xl text-neutral-400 leading-relaxed font-light">
                  I build scalable web apps using the MERN stack and integrate AI/LLM features to improve user experience and automation. I focus on clean architecture, performance optimization, and pragmatic product decisions.
               </p>
            </div>
            <div className="md:col-span-4 grid grid-cols-2 gap-6">
                <div>
                   <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Globe size={16}/> Location</h4>
                   <p className="text-sm text-neutral-500">Bhopal, India</p>
                </div>
                <div>
                   <h4 className="font-bold text-white mb-2 flex items-center gap-2"><Terminal size={16}/> Status</h4>
                   <p className="text-sm text-[#00ff9d] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-[#00ff9d] rounded-full animate-pulse"></span> Available
                   </p>
                </div>
            </div>
         </div>
      </div>

      {/* 2. INFINITE TECH STACK MARQUEE */}
      <div className="mb-32 border-y border-white/10 py-10 bg-white/5 overflow-hidden">
         <div className="flex whitespace-nowrap">
            <motion.div 
               animate={{ x: "-50%" }}
               transition={{ duration: 30, ease: "linear", repeat: Infinity }}
               className="flex items-center"
            >
               {[...stack, ...stack, ...stack].map((tech, i) => (
                  <MarqueeItem key={i} text={tech} />
               ))}
            </motion.div>
         </div>
      </div>

      {/* 3. JOURNEY (Experience & Education) */}
      <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-24 mb-32">
         
         {/* Experience */}
         <div>
            <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
               <Briefcase className="text-[#00ff9d]" /> Experience
            </h3>
            <div className="flex flex-col">
               {experience.map((item, i) => (
                  <TimelineItem key={i} item={item} icon={Code} />
               ))}
            </div>
         </div>

         {/* Education */}
         <div>
            <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
               <GraduationCap className="text-[#00ff9d]" /> Education
            </h3>
            <div className="flex flex-col">
               {education.map((item, i) => (
                  <TimelineItem key={i} item={item} icon={Database} />
               ))}
            </div>
         </div>

      </div>

      {/* 4. TESTIMONIALS */}
      <div className="max-w-[1400px] mx-auto px-6 pb-20">
         <h3 className="text-3xl font-bold mb-12 flex items-center gap-3">
            <Star className="text-[#00ff9d]" /> What People Say
         </h3>
         <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
               <div key={i} className="bg-[#141414] border border-white/10 p-8 rounded-2xl hover:border-[#00ff9d]/30 transition-colors duration-300">
                  <p className="text-neutral-300 leading-relaxed mb-8 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neutral-700 to-neutral-900 flex items-center justify-center font-bold text-white">
                        {t.author[0]}
                     </div>
                     <div>
                        <h4 className="text-white font-bold text-sm">{t.author}</h4>
                        <p className="text-xs text-neutral-500">{t.role}</p>
                     </div>
                  </div>
               </div>
            ))}
         </div>
      </div>

      <style jsx>{`
         .stroke-text {
            -webkit-text-stroke: 1px rgba(255,255,255,0.3);
         }
      `}</style>
    </section>
  );
};

export default About6;