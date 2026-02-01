import React from "react";
import { Star } from "lucide-react";

const reviews = [
  {
    name: "Alex Design",
    text: "This is the wildest tool I've ever used. It screams creativity.",
    color: "bg-[#FFDE59]", // Yellow
    rotate: "rotate-2"
  },
  {
    name: "Sarah Code",
    text: "Finally, a platform that doesn't look like a boring corporate spreadsheet.",
    color: "bg-[#CBF3F0]", // Cyan
    rotate: "-rotate-1"
  },
  {
    name: "Mike Hustle",
    text: "Shipped my product in 2 hours. The brutalist style converts like crazy!",
    color: "bg-[#FF914D]", // Orange
    rotate: "rotate-3"
  },
  {
    name: "Emily Creator",
    text: "Shut up and take my money. The aesthetics are top tier.",
    color: "bg-[#FF5757]", // Red (White text usually, but black works for brutalism)
    rotate: "-rotate-2"
  },
  {
    name: "David Founder",
    text: "No bloat. No nonsense. Just pure shipping power.",
    color: "bg-[#7F56D9]", // Purple
    rotate: "rotate-1"
  },
  {
    name: "Lisa Art",
    text: "I feel like I'm playing a video game, but I'm actually working.",
    color: "bg-white",
    rotate: "-rotate-3"
  },
];

const Testimonials9 = () => {
  return (
    <section className="bg-black py-32 px-6 border-b-4 border-black">
      <div className="max-w-7xl mx-auto">
        
        <h2 className="text-5xl md:text-7xl font-black text-white text-center mb-20 uppercase italic">
           The <span className="text-[#FFDE59]">Hype</span> is Real.
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {reviews.map((r, i) => (
              <div 
                 key={i} 
                 className={`${r.color} p-8 border-4 border-black shadow-[8px_8px_0px_0px_#fff] ${r.rotate} hover:rotate-0 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:shadow-[12px_12px_0px_0px_#fff] transition-all duration-300 cursor-default`}
              >
                 <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                       <Star key={i} size={20} fill="black" strokeWidth={0} />
                    ))}
                 </div>
                 <p className="text-xl font-bold mb-6 leading-tight">"{r.text}"</p>
                 <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-black rounded-full border-2 border-white"></div>
                    <span className="font-mono font-bold uppercase">{r.name}</span>
                 </div>
              </div>
           ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials9;