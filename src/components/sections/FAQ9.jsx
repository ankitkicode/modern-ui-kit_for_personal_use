import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  { q: "Is this suitable for beginners?", a: "Absolutely! If you can drag and drop, you can build a masterpiece." },
  { q: "Can I cancel anytime?", a: "Yes. We hate lock-in contracts. Leave whenever (but you won't want to)." },
  { q: "Do you offer refunds?", a: "30-day money-back guarantee. No questions asked. We take the risk." },
  { q: "Is there a free trial?", a: "You bet. 14 days of unrestricted access to the Chaos Engine." },
];

const FAQ9 = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="bg-[#CBF3F0] py-32 px-6 border-b-4 border-black">
      <div className="max-w-3xl mx-auto">
         
         <div className="text-center mb-16">
            <span className="inline-block bg-white border-2 border-black px-4 py-1 font-bold uppercase tracking-widest mb-4 shadow-[4px_4px_0px_0px_#000]">
               Got Questions?
            </span>
            <h2 className="text-5xl font-black uppercase">We have answers.</h2>
         </div>

         <div className="flex flex-col gap-6">
            {faqs.map((faq, i) => {
               const isOpen = openIndex === i;
               return (
                  <div 
                     key={i} 
                     onClick={() => setOpenIndex(isOpen ? null : i)}
                     className={`border-4 border-black bg-white shadow-[8px_8px_0px_0px_#000] cursor-pointer transition-all ${isOpen ? "translate-x-[-2px] translate-y-[-2px] shadow-[10px_10px_0px_0px_#000]" : "hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[10px_10px_0px_0px_#000]"}`}
                  >
                     <div className={`p-6 flex justify-between items-center ${isOpen ? "bg-[#FFDE59] border-b-4 border-black" : ""}`}>
                        <h3 className="text-xl font-black uppercase">{faq.q}</h3>
                        <div className="bg-black text-white p-1">
                           {isOpen ? <Minus size={24} strokeWidth={4} /> : <Plus size={24} strokeWidth={4} />}
                        </div>
                     </div>
                     <AnimatePresence>
                        {isOpen && (
                           <motion.div 
                              initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                              className="overflow-hidden"
                           >
                              <p className="p-6 text-lg font-bold font-mono">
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

export default FAQ9;