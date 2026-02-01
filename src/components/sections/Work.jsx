import React, { useRef, useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

// Register GSAP Plugin
gsap.registerPlugin(ScrollTrigger);

// --- Project Data ---
const projects = [
  {
    id: 1,
    title: "NEON VERSE",
    category: "Immersive WebGL",
    year: "2024",
    img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "AERO DYNAMICS",
    category: "E-Commerce",
    year: "2023",
    img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "SILENT VOID",
    category: "Architecture",
    year: "2024",
    img: "https://images.unsplash.com/photo-1485628390555-0061e94b48ab?q=80&w=2670&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "FUTURE LABS",
    category: "SaaS Dashboard",
    year: "2025",
    img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2670&auto=format&fit=crop",
  },
];

const Work = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    // GSAP Context for React Cleanup
    let ctx = gsap.context(() => {
      
      // Calculate width of the scrolling track
      const totalWidth = trackRef.current.scrollWidth;
      const windowWidth = window.innerWidth;
      const scrollAmount = totalWidth - windowWidth;

      // Only enable horizontal scroll animation on Desktop (simple check)
      if (windowWidth > 768) {
        gsap.to(trackRef.current, {
          x: -scrollAmount, // Move to the left
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top", // When top of section hits top of viewport
            end: `+=${scrollAmount}`, // Scroll duration based on content width
            pin: true, // Pin the section
            scrub: 1, // Smooth scrubbing effect
            invalidateOnRefresh: true, // Recalculate on resize
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="work" 
      className="relative bg-[#0a0a0a] text-white overflow-hidden py-10 md:py-0"
    >
      
      {/* Mobile Title (Visible only on small screens) */}
      <div className="md:hidden px-6 mb-8">
        <h2 className="text-4xl font-bold tracking-tighter">SELECTED <br/> WORKS</h2>
      </div>

      {/* The Horizontal Track */}
      {/* Height is 100vh on desktop to fill screen for pinning */}
      <div 
        ref={trackRef} 
        className="flex flex-col md:flex-row md:h-screen items-center gap-8 md:gap-[5vw] px-6 md:px-[5vw]"
      >
        
        {/* Intro Text Block (First item in scroll) */}
        <div className="flex-shrink-0 w-full md:w-[25vw] flex flex-col justify-center items-start z-10">
          <div className="hidden md:block">
            <span className="text-[#d946ef] font-bold tracking-widest uppercase text-sm mb-4 block">Portfolio</span>
            <h2 className="text-6xl lg:text-8xl font-bold tracking-tighter leading-none mb-6">
              SELECTED <br /> <span className="text-neutral-600">WORKS.</span>
            </h2>
            <p className="text-neutral-400 text-lg max-w-sm">
              A curated selection of projects that push the boundaries of design and technology.
            </p>
            <div className="mt-8 flex items-center gap-2 text-sm uppercase tracking-widest opacity-50">
               Scroll to explore <span className="animate-bounce">→</span>
            </div>
          </div>
        </div>

        {/* Project Cards */}
        {projects.map((project, index) => (
          <div 
            key={project.id} 
            className="group relative flex-shrink-0 w-full md:w-[60vh] aspect-[4/5] bg-[#111] overflow-hidden rounded-md cursor-pointer"
          >
            {/* Image with Zoom Effect */}
            <div className="w-full h-full overflow-hidden">
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
            </div>
            
            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

            {/* Content Overlay */}
            <div className="absolute bottom-0 left-0 w-full p-8 flex flex-col justify-end transform transition-transform duration-500 translate-y-4 group-hover:translate-y-0">
              <div className="flex justify-between items-end">
                <div>
                  <span className="text-[#d946ef] text-xs font-bold tracking-widest uppercase mb-2 block">{project.category}</span>
                  <h3 className="text-3xl md:text-4xl font-bold leading-none text-white mb-1">{project.title}</h3>
                  <span className="text-neutral-500 text-sm">{project.year}</span>
                </div>
                
                {/* Arrow Icon Button */}
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-[#d946ef] hover:border-[#d946ef]">
                  <ArrowUpRight size={24} />
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* 'View All' Link at the end */}
        <div className="flex-shrink-0 w-full md:w-[20vw] h-[40vh] md:h-full flex items-center justify-center">
            <a href="#" className="group flex flex-col items-center gap-4 text-white hover:text-[#d946ef] transition-colors">
                <div className="w-20 h-20 rounded-full border border-white/20 flex items-center justify-center group-hover:scale-110 transition-transform bg-white/5">
                    <ArrowUpRight size={32} />
                </div>
                <span className="text-xl font-bold tracking-widest uppercase">View All</span>
            </a>
        </div>

      </div>
    </section>
  );
};

export default Work;