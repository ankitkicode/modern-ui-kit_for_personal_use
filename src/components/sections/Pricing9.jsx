import React from "react";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Newbie",
    price: "Free",
    color: "bg-white",
    features: ["1 Project", "Community Support", "Basic Analytics"]
  },
  {
    name: "Pro",
    price: "$29",
    color: "bg-[#FF914D]", // Orange
    features: ["Unlimited Projects", "Priority Support", "Custom Domains", "Remove Branding"],
    isPopular: true
  },
  {
    name: "Agency",
    price: "$99",
    color: "bg-white",
    features: ["Everything in Pro", "White Label", "API Access", "Dedicated Manager"]
  }
];

const Pricing9 = () => {
  return (
    <section className="bg-white py-32 px-6 border-b-4 border-black">
      <div className="max-w-6xl mx-auto">
         
         <div className="text-center mb-20">
            <span className="inline-block bg-black text-white px-4 py-1 font-mono font-bold uppercase tracking-widest mb-4 rotate-[-3deg]">
               No Hidden Fees
            </span>
            <h2 className="text-6xl font-black uppercase italic">
               Pick Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF5757] to-[#7F56D9]">Poison</span>
            </h2>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-end">
            {plans.map((plan, i) => (
               <div 
                  key={i} 
                  className={`relative border-4 border-black p-8 shadow-[12px_12px_0px_0px_#000] ${plan.color} ${plan.isPopular ? "scale-110 z-10 rotate-1" : "hover:scale-105 transition-transform"}`}
               >
                  {plan.isPopular && (
                     <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-[#FF5757] text-white border-4 border-black px-6 py-2 font-black uppercase tracking-wider shadow-[4px_4px_0px_0px_#000]">
                        Best Value
                     </div>
                  )}

                  <h3 className="text-3xl font-black uppercase mb-2">{plan.name}</h3>
                  <div className="text-5xl font-black mb-8">{plan.price}<span className="text-xl font-bold text-gray-600">/mo</span></div>
                  
                  <ul className="space-y-4 mb-8">
                     {plan.features.map((feat, j) => (
                        <li key={j} className="flex items-center gap-3 font-bold">
                           <div className="w-6 h-6 bg-black text-white flex items-center justify-center rounded-sm">
                              <Check size={16} strokeWidth={4} />
                           </div>
                           {feat}
                        </li>
                     ))}
                  </ul>

                  <button className="w-full bg-black text-white border-2 border-transparent py-4 font-black uppercase tracking-widest hover:bg-white hover:text-black hover:border-black hover:shadow-[4px_4px_0px_0px_#000] transition-all">
                     Choose {plan.name}
                  </button>
               </div>
            ))}
         </div>

      </div>
    </section>
  );
};

export default Pricing9;