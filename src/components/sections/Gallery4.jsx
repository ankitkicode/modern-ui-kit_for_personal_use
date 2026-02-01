import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: "01",
    title: "Brutalist Villa",
    location: "Kyoto, Japan",
    year: "2024",
    img: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Aesop Store",
    location: "Berlin, Germany",
    year: "2023",
    img: "https://images.unsplash.com/photo-1597423244036-ef5020e83f3c?q=80&w=2574&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Nordic Museum",
    location: "Oslo, Norway",
    year: "2024",
    img: "https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2574&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Urban Loft",
    location: "New York, USA",
    year: "2022",
    img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2574&auto=format&fit=crop",
  },
];

const Gallery4 = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const imagesRef = useRef([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const images = imagesRef.current;

      // 1. Horizontal Scroll Logic
      const scrollTween = gsap.to(track, {
        x: () => -(track.scrollWidth - window.innerWidth),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=300%", // 300% vertical scroll distance = horizontal distance
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // 2. Parallax Image Effect (Images move slightly inside their container)
      images.forEach((img) => {
        gsap.to(img, {
          x: "-20%", // Move image left inside the container
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=300%",
            containerAnimation: scrollTween, // Link to the horizontal scroll
            scrub: true,
          },
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative bg-[#f4f4f4] text-black overflow-hidden">
      
      {/* Fixed Header (Stays visible while scrolling) */}
      <div className="absolute top-22 left-8 z-10 mix-blend-difference text-white">
        <h2 className="text-xl font-bold tracking-tighter">SELECTED WORKS</h2>
        <div className="h-[1px] w-12 bg-white mt-4"></div>
      </div>

      {/* The Horizontal Track */}
      <div 
        ref={trackRef} 
        className="flex h-screen items-center px-[10vw] gap-[10vw]"
        style={{ width: "fit-content" }}
      >
        
        {/* Intro Block */}
        <div className="w-[30vw] flex-shrink-0 flex flex-col justify-center">
           <p className="text-4xl md:text-6xl font-light leading-tight tracking-tight">
              We create spaces that are <br/>
              <span className="italic font-serif">timeless,</span> <br/>
              <span className="italic font-serif">silent,</span> <br/>
              and <span className="italic font-serif">profound.</span>
           </p>
           <p className="mt-8 text-sm uppercase tracking-widest opacity-50">
              (Scroll to Explore)
           </p>
        </div>

        {/* Project Cards */}
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="relative w-[80vw] md:w-[45vw] h-[60vh] md:h-[70vh] flex-shrink-0 flex flex-col justify-between group"
          >
            {/* Image Container */}
            <div className="relative w-full h-full overflow-hidden bg-gray-200">
               <img 
                 ref={el => imagesRef.current[index] = el}
                 src={project.img} 
                 alt={project.title} 
                 className="w-[130%] h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 ease-out"
                 style={{ transform: "translateX(0)" }} // Initial state
               />
               
               {/* Hover Overlay */}
               <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500"></div>
               
               {/* View Project Button */}
               <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-black cursor-pointer hover:scale-110 transition-transform">
                     <ArrowUpRight size={32} strokeWidth={1} />
                  </div>
               </div>
            </div>

            {/* Project Info */}
            <div className="flex justify-between items-end mt-6 border-t border-black/10 pt-4">
               <div>
                  <span className="block text-xs font-mono mb-1">({project.id})</span>
                  <h3 className="text-3xl font-serif italic">{project.title}</h3>
               </div>
               <div className="text-right">
                  <span className="block text-xs font-mono mb-1">{project.year}</span>
                  <p className="text-sm uppercase tracking-widest">{project.location}</p>
               </div>
            </div>
          </div>
        ))}

        {/* Outro Block */}
        <div className="w-[30vw] flex-shrink-0 flex flex-col justify-center items-center">
           <div className="w-full h-[1px] bg-black/20 mb-8"></div>
           <a href="#" className="text-8xl font-serif italic hover:opacity-50 transition-opacity">
              Index
           </a>
           <span className="text-xs uppercase tracking-widest mt-4">View All Projects</span>
        </div>

      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-12 left-8 right-8 h-[1px] bg-black/10 z-10">
         <motion.div 
            className="h-full bg-black"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }} // Simple view trigger, or connect to scroll progress if needed
            viewport={{ once: false }}
         />
      </div>

    </section>
  );
};

export default Gallery4;