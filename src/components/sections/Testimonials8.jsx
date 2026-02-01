import React from "react";
import { motion } from "framer-motion";

const reviews = [
  {
    text: "Pulse completely changed how we ship product. The velocity is insane.",
    author: "Sarah Jenkins",
    role: "CTO @ Vercel"
  },
  {
    text: "The best developer experience I've ever had. It just works.",
    author: "Mark Davis",
    role: "Senior Eng @ Linear"
  },
  {
    text: "Finally, a tool that understands modern creative workflows.",
    author: "Elena G.",
    role: "Designer @ Figma"
  },
  {
    text: "We migrated everything to Pulse in one weekend. Zero regrets.",
    author: "David Chen",
    role: "Founder @ Scale"
  },
];

const ReviewCard = ({ review }) => (
  <div className="w-[350px] md:w-[450px] p-8 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm mx-4 flex-shrink-0">
     <div className="flex gap-1 mb-4">
        {[...Array(5)].map((_, i) => <div key={i} className="w-4 h-4 bg-pink-500 rounded-full opacity-80"></div>)}
     </div>
     <p className="text-lg text-white font-medium leading-relaxed mb-6">"{review.text}"</p>
     <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-500 to-purple-600"></div>
        <div>
           <h4 className="text-sm font-bold text-white">{review.author}</h4>
           <p className="text-xs text-zinc-500 uppercase tracking-wider">{review.role}</p>
        </div>
     </div>
  </div>
);

const Testimonials8 = () => {
  return (
    <section className="bg-[#050505] py-32 overflow-hidden relative">
      
      <div className="text-center mb-20 px-6">
         <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">Loved by <span className="text-pink-500">builders.</span></h2>
         <p className="text-zinc-400">Join 10,000+ teams shipping faster with Pulse.</p>
      </div>

      {/* Row 1: Left */}
      <div className="mb-8 flex">
         <motion.div 
            animate={{ x: "-50%" }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            className="flex"
         >
            {[...reviews, ...reviews, ...reviews].map((r, i) => (
               <ReviewCard key={i} review={r} />
            ))}
         </motion.div>
      </div>

      {/* Row 2: Right */}
      <div className="flex">
         <motion.div 
            animate={{ x: "0%" }}
            initial={{ x: "-50%" }}
            transition={{ duration: 40, ease: "linear", repeat: Infinity }}
            className="flex"
         >
            {[...reviews, ...reviews, ...reviews].map((r, i) => (
               <ReviewCard key={i} review={r} />
            ))}
         </motion.div>
      </div>

    </section>
  );
};

export default Testimonials8;