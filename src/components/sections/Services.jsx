import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Code, PenTool, Layout, Smartphone, Globe, Rocket } from "lucide-react";

// --- Data ---
const services = [
  {
    title: "UI/UX Design",
    desc: "We craft intuitive and aesthetic interfaces that focus on user experience and conversion.",
    icon: <PenTool size={32} />,
    tags: ["Figma", "Prototyping", "Systems"],
  },
  {
    title: "Web Development",
    desc: "High-performance websites built with React, Tailwind, and modern frameworks.",
    icon: <Code size={32} />,
    tags: ["React", "Node.js", "WebGL"],
  },
  {
    title: "Mobile Apps",
    desc: "Native and Cross-platform mobile applications for iOS and Android ecosystems.",
    icon: <Smartphone size={32} />,
    tags: ["React Native", "Flutter", "iOS"],
  },
  {
    title: "Motion & Interaction",
    desc: "Adding life to web pages with GSAP and Framer Motion for immersive storytelling.",
    icon: <Layout size={32} />,
    tags: ["GSAP", "Three.js", "Lottie"],
  },
  {
    title: "SEO & Performance",
    desc: "Optimizing your digital presence to rank higher and load faster globally.",
    icon: <Globe size={32} />,
    tags: ["Analytics", "Core Vitals", "Speed"],
  },
  {
    title: "Brand Strategy",
    desc: "Defining your digital identity to stand out in a crowded marketplace.",
    icon: <Rocket size={32} />,
    tags: ["Identity", "Market Research", "Logo"],
  },
];

// --- 3D Tilt Card Component ---
const TiltCard = ({ title, desc, icon, tags, index }) => {
  const ref = useRef(null);

  // Motion Values for Tilt
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth Spring Animation
  const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
  const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

  // Transform rotation based on mouse position
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-15deg", "15deg"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    
    // Calculate mouse position relative to card center (-0.5 to 0.5)
    const mouseXVal = (e.clientX - rect.left) / width - 0.5;
    const mouseYVal = (e.clientY - rect.top) / height - 0.5;

    x.set(mouseXVal);
    y.set(mouseYVal);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative h-full w-full perspective-1000"
    >
      <div 
        className="h-full w-full bg-[#111111] border border-white/10 rounded-2xl p-8 relative overflow-hidden group hover:border-[#d946ef]/50 transition-colors duration-500"
        style={{ transform: "translateZ(0px)" }} // Fix for Safari
      >
        {/* Glow Effect Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#d946ef]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

        {/* Content */}
        <div className="relative z-10 flex flex-col h-full items-start transform transition-transform duration-500 group-hover:translate-z-10" style={{ transform: "translateZ(20px)" }}>
          <div className="mb-6 p-4 bg-white/5 rounded-full text-white group-hover:text-[#d946ef] group-hover:bg-white/10 transition-colors">
            {icon}
          </div>
          
          <h3 className="text-2xl font-bold text-white mb-3">{title}</h3>
          <p className="text-neutral-400 text-sm leading-relaxed mb-8 flex-grow">
            {desc}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-auto">
            {tags.map((tag, i) => (
              <span key={i} className="text-xs font-medium text-white/50 bg-white/5 px-3 py-1 rounded-full border border-white/5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

// --- Main Section ---
const Services = () => {
  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-[#0a0a0a] text-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-20 flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
          <div>
            <span className="text-[#d946ef] font-bold tracking-widest uppercase text-sm">Our Expertise</span>
            <h2 className="text-5xl md:text-7xl font-bold mt-4 tracking-tighter">
              WHAT WE <br /> <span className="text-neutral-500">DO BEST.</span>
            </h2>
          </div>
          <p className="max-w-md text-neutral-400 text-lg">
            We combine design, technology, and strategy to build digital products that scale.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <TiltCard key={index} {...service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;