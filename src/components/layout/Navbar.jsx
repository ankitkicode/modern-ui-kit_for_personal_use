import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

// Independent Colors
const COLORS = {
  background: "bg-[#0a0a0a]", // Dark Background
  glass: "bg-[#0a0a0a]/80", // Glass Effect
  accent: "text-[#d946ef]", // Fuchsia/Pink Pop
  accentBg: "bg-[#d946ef]",
  text: "text-white",
  textMuted: "text-neutral-400",
};

const navLinks = [
  { title: "Work", href: "#work" },
  { title: "Services", href: "#services" },
  { title: "About", href: "#about" },
  { title: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        className={`fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 md:px-12 py-6 transition-all duration-300 ${
          isScrolled
            ? `${COLORS.glass} backdrop-blur-md border-b border-white/10 py-4`
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="/"
          className={`text-2xl font-bold tracking-tighter ${COLORS.text}`}
        >
          MODERN<span className={COLORS.accent}>.</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link, i) => (
            <a
              key={i}
              href={link.href}
              className={`relative text-sm uppercase tracking-widest ${COLORS.textMuted} hover:${COLORS.text} transition-colors group`}
            >
              {link.title}
              <span
                className={`absolute -bottom-1 left-0 w-0 h-[1px] ${COLORS.accentBg} transition-all duration-300 group-hover:w-full`}
              ></span>
            </a>
          ))}
          <button className="px-6 py-2 border border-white/20 rounded-full text-white text-sm uppercase tracking-wider hover:bg-white hover:text-black transition-all duration-300">
            Let's Talk
          </button>
        </div>

        {/* Mobile Toggle */}
        <div
          className="md:hidden text-white cursor-pointer"
          onClick={() => setIsMobileOpen(true)}
        >
          <Menu size={28} />
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className={`fixed inset-0 z-[60] ${COLORS.background} flex flex-col items-center justify-center`}
          >
            <div
              className="absolute top-6 right-6 text-white cursor-pointer"
              onClick={() => setIsMobileOpen(false)}
            >
              <X size={32} />
            </div>
            <div className="flex flex-col gap-8 text-center">
              {navLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  onClick={() => setIsMobileOpen(false)}
                  className={`text-5xl font-bold ${COLORS.text} hover:${COLORS.accent} transition-colors`}
                >
                  {link.title}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;