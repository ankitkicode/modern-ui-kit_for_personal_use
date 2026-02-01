import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Instagram, Twitter, Linkedin, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative bg-[#0a0a0a] text-white pt-20 overflow-hidden">
      {/* Decorative Gradient Blob */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-[#d946ef]/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-[90%] mx-auto relative z-10">
        
        {/* --- Call To Action (CTA) --- */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/10 pb-20 mb-20">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-5xl md:text-8xl font-bold tracking-tighter mb-8"
            >
              HAVE AN <br />
              <span className="text-neutral-500">IDEA?</span>
            </motion.h2>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-4 text-2xl md:text-4xl font-light hover:text-[#d946ef] transition-colors"
            >
              <span className="border-b border-white/30 group-hover:border-[#d946ef] pb-1">Tell us about it</span>
              <div className="bg-white text-black rounded-full p-3 group-hover:bg-[#d946ef] group-hover:text-white transition-all duration-300">
                <ArrowUpRight size={32} />
              </div>
            </motion.button>
          </div>

          <div className="mt-12 md:mt-0">
            <p className="text-neutral-400 text-lg max-w-xs text-right hidden md:block">
              We build digital products that scale. <br />
              Based in India, working globally.
            </p>
          </div>
        </div>

        {/* --- Links Grid --- */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-32">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#d946ef] text-xs font-bold uppercase tracking-widest mb-2">Sitemap</h4>
            {['Home', 'Services', 'Work', 'Agency', 'Contact'].map((item) => (
              <a key={item} href="#" className="text-neutral-400 hover:text-white transition-colors w-fit">{item}</a>
            ))}
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#d946ef] text-xs font-bold uppercase tracking-widest mb-2">Socials</h4>
            {[
              { name: 'Instagram', icon: Instagram },
              { name: 'Twitter', icon: Twitter },
              { name: 'LinkedIn', icon: Linkedin },
              { name: 'Github', icon: Github },
            ].map((social) => (
              <a key={social.name} href="#" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors w-fit group">
                <social.icon size={16} className="group-hover:text-[#d946ef] transition-colors" />
                {social.name}
              </a>
            ))}
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#d946ef] text-xs font-bold uppercase tracking-widest mb-2">Legal</h4>
            <a href="#" className="text-neutral-400 hover:text-white transition-colors w-fit">Privacy Policy</a>
            <a href="#" className="text-neutral-400 hover:text-white transition-colors w-fit">Terms of Service</a>
            <a href="#" className="text-neutral-400 hover:text-white transition-colors w-fit">Cookie Policy</a>
          </div>

          {/* Column 4 (Address) */}
          <div className="flex flex-col gap-4">
            <h4 className="text-[#d946ef] text-xs font-bold uppercase tracking-widest mb-2">Office</h4>
            <p className="text-neutral-400">
              1200 Tech Park, <br />
              Floor 45, Cyber City, <br />
              New Delhi, 110001
            </p>
            <a href="mailto:hello@modern.com" className="text-white hover:text-[#d946ef] transition-colors mt-4 block">hello@modern.com</a>
          </div>

        </div>

        {/* --- Big Brand Name --- */}
        <div className="border-t border-white/10 pt-10 pb-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-neutral-600 text-sm">© 2025 Modern Agency. All rights reserved.</p>
            <p className="text-neutral-600 text-sm">Designed with React & Tailwind.</p>
        </div>

        {/* Huge Text at Bottom */}
        <div className="w-full overflow-hidden leading-none">
            <h1 className="text-[18vw] font-bold text-center text-[#1a1a1a] select-none tracking-tighter">
                MODERN.
            </h1>
        </div>

      </div>
    </footer>
  );
};

export default Footer;