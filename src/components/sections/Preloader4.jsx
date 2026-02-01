import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Preloader4 = ({ setLoading }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => {
        if (prev === 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 800); // Wait a bit after 100%
          return 100;
        }
        return prev + 1;
      });
    }, 20); // Speed of counter
    return () => clearInterval(timer);
  }, [setLoading]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[999] bg-[#0a0a0a] text-white flex flex-col justify-between p-8 md:p-16"
    >
      {/* Top Brand */}
      <div className="flex justify-between items-start">
         <span className="text-xl font-bold tracking-tighter">ATELIER.</span>
         <span className="font-mono text-xs uppercase tracking-widest text-neutral-500">Loading Experience</span>
      </div>

      {/* Center Word */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 overflow-hidden">
         <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-center"
         >
            <p className="text-sm font-light italic text-neutral-400">"Simplicity is the ultimate sophistication."</p>
         </motion.div>
      </div>

      {/* Bottom Counter */}
      <div className="flex justify-between items-end">
         <div className="text-[10vw] md:text-[15vw] leading-none font-bold tracking-tighter">
            {count}%
         </div>
         <div className="hidden md:block font-mono text-xs uppercase tracking-widest text-neutral-500">
            Zürich / Tokyo
         </div>
      </div>
    </motion.div>
  );
};

export default Preloader4;