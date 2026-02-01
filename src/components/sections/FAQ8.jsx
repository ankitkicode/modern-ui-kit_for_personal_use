import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Is Pulse free to use?", a: "Yes! We offer a generous free tier for hobbyists and side projects." },
  { q: "Can I self-host Pulse?", a: "Currently, Pulse is cloud-only to ensure maximum performance and security updates." },
  { q: "How secure is my data?", a: "We use AES-256 encryption at rest and TLS 1.3 in transit. We are SOC2 compliant." },
  { q: "Do you offer team pricing?", a: "Yes, our Pro plan allows for unlimited team members and advanced collaboration features." },
];

const FAQ8 = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#050505] py-32 px-6">
      <div className="max-w-3xl mx-auto">
         
         <h2 className="text-4xl font-bold text-white mb-16 text-center">Frequently Asked Questions</h2>

         <div className="space-y-4">
            {faqs.map((faq, i) => {
               const isOpen = openIndex === i;
               return (
                  <div 
                     key={i} 
                     onClick={() => setOpenIndex(isOpen ? null : i)}
                     className={`cursor-pointer rounded-2xl border transition-all duration-300 overflow-hidden ${
                        isOpen ? "bg-white/5 border-pink-500/50" : "bg-transparent border-white/10 hover:border-white/20"
                     }`}
                  >
                     <div className="p-6 flex justify-between items-center">
                        <h3 className={`text-lg font-medium ${isOpen ? "text-pink-400" : "text-white"}`}>
                           {faq.q}
                        </h3>
                        <div className={`p-2 rounded-full ${isOpen ? "bg-pink-500 text-white" : "bg-white/10 text-white"}`}>
                           {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                        </div>
                     </div>
                     <AnimatePresence>
                        {isOpen && (
                           <motion.div 
                              initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                              className="overflow-hidden"
                           >
                              <p className="px-6 pb-6 text-zinc-400 leading-relaxed">
                                 {faq.a}
                              </p>
                           </motion.div>
                        )}
                     </AnimatePresence>
                  </div>
               );
            })}
         </div>

      </div>
    </section>
  );
};

export default FAQ8;