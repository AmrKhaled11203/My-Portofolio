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
        className={`fixed top-0 w-full z-40 px-4 transition-all duration-300 ${scrolled ? "pt-2" : "pt-4"}`}
      >
        <div
          className={`max-w-6xl mx-auto flex items-center justify-between terminal-header border border-primary/20 rounded-lg px-4 py-2 backdrop-blur-md transition-all duration-300 ${
            scrolled
              ? "shadow-2xl shadow-primary/15"
              : "shadow-lg shadow-primary/5"
          }`}
        >
          {/* Left: terminal identity */}
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              {["bg-red-500/50", "bg-yellow-500/50", "bg-green-500/50"].map(
                (color, i) => (
                  <motion.div
                    key={i}
                    className={`w-3 h-3 rounded-full ${color}`}
                    whileHover={{ scale: 1.4 }}
                    transition={{ type: "spring", stiffness: 400 }}
                  />
                ),
              )}
            </div>
            <div className="h-4 w-px bg-primary/20 mx-1" />
            <motion.a
              href="/"
              className="flex items-center gap-2 text-xs md:text-sm font-mono text-primary"
              whileHover={{ opacity: 0.75 }}
            >
              <span className="material-symbols-outlined text-sm">
                terminal
              </span>
              <span className="hidden sm:inline">amr@portfolio</span>
              <span className="sm:hidden">~/dev</span>
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                _
              </motion.span>
            </motion.a>
          </div>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="relative text-slate-400 font-mono text-xs uppercase tracking-wider group"
                whileHover={{ color: "var(--color-primary)" }}
                transition={{ duration: 0.15 }}
              >
                {link.label}
                <motion.span
                  className="absolute -bottom-0.5 left-0 h-px bg-primary"
                  initial={{ width: 0 }}
                  whileHover={{ width: "100%" }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                />
              </motion.a>
            ))}
          </div>

          {/* Right CTA + hamburger */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden md:block bg-primary text-white px-4 py-1.5 rounded text-xs font-bold uppercase tracking-widest hover:brightness-110 transition-all"
              onClick={scrollToContact}
            >
              Contact
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              className="md:hidden text-primary p-1"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <motion.span
                key={mobileOpen ? "close" : "menu"}
                className="material-symbols-outlined"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                {mobileOpen ? "close" : "menu"}
              </motion.span>
            </motion.button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="md:hidden max-w-6xl mx-auto mt-2 border border-primary/20 rounded-xl terminal-header backdrop-blur-md overflow-hidden"
            >
              <div className="px-6 py-4 flex flex-col gap-4">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="font-mono text-sm text-slate-300 hover:text-primary transition-colors"
                    onClick={() => setMobileOpen(false)}
                  >
                    <span className="text-primary mr-2">&gt;&gt;</span>
                    {link.label}
                  </motion.a>
                ))}
                <motion.button
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: navLinks.length * 0.07 }}
                  onClick={scrollToContact}
                  whileTap={{ scale: 0.96 }}
                  className="mt-2 bg-primary text-white py-2 px-4 rounded text-xs font-bold uppercase tracking-widest text-left"
                >
                  Contact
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
