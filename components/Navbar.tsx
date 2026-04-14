"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { slideDown } from "@/lib/animations";

const navLinks = [
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToContact = () => {
    setMobileOpen(false);
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        variants={slideDown}
        initial="hidden"
        animate="visible"
        className={`fixed top-0 w-full z-40 px-4 pt-4 transition-all duration-500`}
      >
        <div
          className={`max-w-6xl mx-auto flex items-center justify-between bg-black border-bold border-primary px-6 py-4 transition-all duration-300 ${
            scrolled ? "shadow-bold-primary translate-y-[-4px]" : "shadow-bold"
          }`}
        >
          {/* Left: Brand identity */}
          <div className="flex items-center gap-4">
            <motion.a
              href="/"
              className="text-xl font-display text-white tracking-widest"
              whileHover={{ color: "var(--color-primary)" }}
            >
              AMR.K<span className="text-primary">_</span>
            </motion.a>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="relative text-white font-display text-xs uppercase tracking-widest group"
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-2 left-0 h-[3px] bg-primary"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </motion.a>
            ))}
          </div>

          {/* Right CTA + hamburger */}
          <div className="flex items-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "4px 4px 0px 0px var(--color-secondary)" }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block bg-primary text-white px-6 py-2 border-bold border-black font-display text-xs uppercase tracking-widest transition-all"
              onClick={scrollToContact}
            >
              Contact
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              className="md:hidden text-white p-1"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span className="material-symbols-outlined text-3xl">
                {mobileOpen ? "close" : "menu"}
              </span>
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden max-w-6xl mx-auto mt-4 bg-black border-bold border-white p-8 shadow-bold"
            >
              <div className="flex flex-col gap-6">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="font-display text-2xl text-white hover:text-primary transition-colors uppercase italic"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.1 }}
                  onClick={scrollToContact}
                  className="mt-4 bg-secondary text-black font-display text-lg uppercase py-4 border-bold border-black shadow-bold-primary"
                >
                  Get In Touch
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
