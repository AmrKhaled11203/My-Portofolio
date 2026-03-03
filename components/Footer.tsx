"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { staggerContainer, fadeUp } from "@/lib/animations";

const Footer = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  const navLinks = [
    { href: "#", label: "Home" },
    { href: "#experience", label: "Experience" },
    { href: "#skills", label: "Skills" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  const socials = [
    {
      href: "https://github.com/AmrKhaled11203",
      icon: "code",
      label: "GitHub",
      hoverColor: "hover:text-primary hover:border-primary/40",
    },
    {
      href: "https://linkedin.com/in/amrkhaled11203",
      icon: "hub",
      label: "LinkedIn",
      hoverColor: "hover:text-secondary hover:border-secondary/40",
    },
    {
      href: "mailto:amrkhaled11203@gmail.com",
      icon: "mail",
      label: "Email",
      hoverColor: "hover:text-white hover:border-white/30",
    },
  ];

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="border-t border-primary/10 py-12 px-4 bg-surface"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={fadeUp}>
            <motion.div
              className="flex items-center gap-2 text-primary font-bold text-xl mb-4"
              whileHover={{ x: 4 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <span className="material-symbols-outlined">terminal</span>
              Amr.dev
            </motion.div>
            <p className="text-slate-400 text-sm leading-relaxed font-light mb-4">
              Full Stack Developer based in Cairo, Egypt. Building scalable web
              apps with clean UI and seamless UX.
            </p>
            <p className="text-slate-600 text-xs font-mono">
              Based in 127.0.0.1 ← Cairo, Egypt
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div variants={fadeUp}>
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">
              Navigation
            </h5>
            <div className="space-y-2 text-sm text-slate-400 font-mono">
              {navLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  whileHover={{ x: 6, color: "var(--color-primary)" }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="flex items-center gap-2 transition-colors"
                >
                  <span className="text-primary text-xs">&gt;&gt;</span>
                  {link.label}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* System Status */}
          <motion.div variants={fadeUp}>
            <h5 className="text-white font-bold mb-4 uppercase text-xs tracking-widest">
              System Status
            </h5>
            <div className="space-y-3">
              {[
                {
                  label: "Availability",
                  value: "Open to work",
                  valueClass: "text-green-400",
                  pulse: true,
                },
                {
                  label: "Location",
                  value: "Cairo, Egypt",
                  valueClass: "text-slate-300",
                  pulse: false,
                },
                {
                  label: "Current Role",
                  value: "Front-End Dev",
                  valueClass: "text-secondary italic",
                  pulse: false,
                },
                {
                  label: "Stack",
                  value: "MERN + Next.js",
                  valueClass: "text-primary",
                  pulse: false,
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex justify-between text-xs font-mono items-center"
                >
                  <span className="text-slate-500">{row.label}</span>
                  <span
                    className={`flex items-center gap-1.5 ${row.valueClass}`}
                  >
                    {row.pulse && (
                      <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                    )}
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.5 }}
          className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-white/5 gap-6"
        >
          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                title={s.label}
                whileHover={{ scale: 1.15, y: -2 }}
                whileTap={{ scale: 0.9 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 transition-colors ${s.hoverColor}`}
              >
                <span className="material-symbols-outlined text-[18px]">
                  {s.icon}
                </span>
              </motion.a>
            ))}
          </div>
          <div className="text-[10px] font-mono text-slate-600 uppercase tracking-widest">
            © 2025 AMR_KHALED_DEV // CAIRO_EGYPT // ALL_RIGHTS_RESERVED
          </div>
        </motion.div>
      </div>
    </motion.footer>
  );
};

export default Footer;
