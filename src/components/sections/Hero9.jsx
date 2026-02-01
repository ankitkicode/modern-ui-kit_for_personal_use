import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const Hero9 = () => {
  return (
    <section className="bg-[#FFFFFF] min-h-[90vh] flex items-center relative overflow-hidden px-6 border-b-4 border-black">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#000000_2px,transparent_2px)] [background-size:40px_40px] opacity-20 pointer-events-none"></div>

      {/* Decorative Shapes */}
      <motion.div 
         animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
         className="absolute top-20 right-[-100px] md:right-20 w-64 h-64 bg-[#7F56D9] rounded-full border-4 border-black flex items-center justify-center hidden md:flex"
      >
         <Star size={100} strokeWidth={3} className="text-white" />
      </motion.div>
      
      <motion.div 
         animate={{ y: [0, -20, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
         className="absolute bottom-20 left-[-50px] md:left-20 w-40 h-40 bg-[#FF5757] rotate-12 border-4 border-black shadow-[8px_8px_0px_0px_#000]"
      ></motion.div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10 py-20">
         
         {/* Left: Text */}
         <div>
            <div className="inline-block bg-[#CBF3F0] border-2 border-black px-4 py-2 font-bold uppercase tracking-widest mb-6 shadow-[4px_4px_0px_0px_#000] rotate-[-2deg]">
               v3.0 is finally here!
            </div>
            <h1 className="text-6xl md:text-9xl font-black leading-[0.9] mb-8 uppercase italic">
               Create. <br/>
               <span className="text-[#FFDE59] text-stroke-black">Sell.</span> <br/>
               Repeat.
            </h1>
            <p className="text-xl md:text-2xl font-bold mb-10 max-w-lg leading-relaxed">
               The all-in-one platform for creators who want to ship products without the boring corporate nonsense.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6">
               <button className="bg-[#FF5757] text-white border-4 border-black px-8 py-4 text-xl font-black uppercase tracking-wider shadow-[8px_8px_0px_0px_#000] hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_0px_#000] active:translate-x-[8px] active:translate-y-[8px] active:shadow-none transition-all flex items-center gap-3 justify-center">
                  Start Now <ArrowRight strokeWidth={4} />
               </button>
               <button className="bg-white text-black border-4 border-black px-8 py-4 text-xl font-black uppercase tracking-wider shadow-[8px_8px_0px_0px_#000] hover:bg-gray-100 hover:translate-x-[4px] hover:translate-y-[4px] hover:shadow-[4px_4px_0px_0px_#000] transition-all">
                  See Demo
               </button>
            </div>
         </div>

         {/* Right: Brutalist Card */}
         <div className="relative hidden lg:block">
            <div className="bg-white border-4 border-black p-8 rounded-xl shadow-[16px_16px_0px_0px_#000] rotate-2 hover:rotate-0 transition-transform duration-300">
               <div className="w-full h-64 bg-black mb-6 flex items-center justify-center border-2 border-black">
                  <span className="text-white font-mono text-xl">Insert Cool GIF Here</span>
               </div>
               <div className="space-y-4">
                  <div className="h-8 bg-[#FFDE59] w-3/4 border-2 border-black"></div>
                  <div className="h-4 bg-gray-200 w-full border-2 border-black"></div>
                  <div className="h-4 bg-gray-200 w-5/6 border-2 border-black"></div>
               </div>
               <div className="mt-8 flex justify-between items-center">
                  <div className="flex gap-2">
                     <div className="w-10 h-10 rounded-full bg-[#7F56D9] border-2 border-black"></div>
                     <div className="w-10 h-10 rounded-full bg-[#FF914D] border-2 border-black -ml-4"></div>
                  </div>
                  <span className="font-bold text-xl">$12,450 raised</span>
               </div>
            </div>
         </div>

      </div>

      <style jsx>{`
         .text-stroke-black {
            -webkit-text-stroke: 3px black;
            color: #FFDE59;
         }
      `}</style>
    </section>
  );
};

export default Hero9;