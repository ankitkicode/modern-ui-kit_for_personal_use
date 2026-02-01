import React from "react";
import { Zap, Box, Layers, Smile } from "lucide-react";

const features = [
  {
    title: "Super Fast",
    desc: "Optimized for speed. No bloat, just raw performance.",
    color: "bg-[#FFDE59]", // Yellow
    icon: Zap
  },
  {
    title: "Modular Blocks",
    desc: "Drag and drop components to build your dream page.",
    color: "bg-[#FF5757]", // Red
    icon: Box
  },
  {
    title: "Layered Security",
    desc: "Bank-grade encryption with a playful UI.",
    color: "bg-[#7F56D9]", // Purple
    icon: Layers
  },
  {
    title: "User Friendly",
    desc: "So simple, even your grandma could ship a SaaS.",
    color: "bg-[#4ade80]", // Green
    icon: Smile
  }
];

const Features9 = () => {
  return (
    <section className="bg-[#CBF3F0] py-32 px-6 border-b-4 border-black">
      <div className="max-w-7xl mx-auto">
         
         <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black uppercase mb-6 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
               Why Choose Us?
            </h2>
            <p className="text-2xl font-bold max-w-2xl mx-auto">
               We stripped away the boring parts and left only the fun stuff.
            </p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((f, i) => (
               <div 
                  key={i} 
                  className={`${f.color} border-4 border-black p-8 shadow-[8px_8px_0px_0px_#000] hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#000] transition-all cursor-pointer`}
               >
                  <div className="w-16 h-16 bg-white border-4 border-black rounded-full flex items-center justify-center mb-6 shadow-[4px_4px_0px_0px_#000]">
                     <f.icon size={32} strokeWidth={3} />
                  </div>
                  <h3 className="text-2xl font-black uppercase mb-4">{f.title}</h3>
                  <p className="font-medium leading-relaxed">{f.desc}</p>
               </div>
            ))}
         </div>

      </div>
    </section>
  );
};

export default Features9;