"use client";

import { motion } from "framer-motion";
import Lottie from "lottie-react";
import HeroData from "@/public/Hero.json";
import { heroStagger, heroItem, fadeRight } from "@/lib/animations";

const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <section className="relative min-h-[90vh] flex items-center px-4 overflow-hidden">
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 -left-40 w-96 h-96 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-40 w-96 h-96 bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* ── Left: text content ── */}
        <motion.div
          className="relative z-10"
          variants={heroStagger}
          initial="hidden"
          animate="visible"
        >
          {/* Status badge */}
          <motion.div
            variants={heroItem}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold mb-6 tracking-widest uppercase"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            Available for Hire
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={heroItem}
            className="text-5xl md:text-7xl font-bold leading-[0.95] tracking-tighter mb-3"
          >
            Amr
            <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-primary via-fuchsia-300 to-secondary">
              Khaled
            </span>
          </motion.h1>

          {/* Role */}
          <motion.div
            variants={heroItem}
            className="flex items-center gap-3 mb-6"
          >
            <span className="font-mono text-slate-400 text-lg">~/</span>
            <span className="font-mono text-slate-300 text-lg">
              Full Stack Developer
            </span>
            <span className="animate-pulse text-primary font-mono text-lg">
              _
            </span>
          </motion.div>

          {/* Bio */}
          <motion.p
            variants={heroItem}
            className="text-base md:text-lg text-slate-400 max-w-lg mb-8 font-light leading-relaxed"
          >
            Aspiring MERN Developer passionate about building scalable,
            high-performance web apps with clean UI and seamless UX.
          </motion.p>

          {/* Contact chips */}
          <motion.div
            variants={heroItem}
            className="flex flex-wrap gap-3 mb-10 text-xs font-mono text-slate-400"
          >
            <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-white/5">
              <span className="material-symbols-outlined text-[14px] text-primary">
                location_on
              </span>
              Cairo, Egypt
            </span>
            <a
              href="mailto:amrkhaled11203@gmail.com"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-white/5 hover:border-primary/40 transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] text-primary">
                mail
              </span>
              amrkhaled11203@gmail.com
            </a>
            <a
              href="tel:+201040398646"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface border border-white/5 hover:border-primary/40 transition-colors"
            >
              <span className="material-symbols-outlined text-[14px] text-primary">
                call
              </span>
              +201040398646
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div variants={heroItem} className="flex flex-wrap gap-4">
            <motion.a
              onClick={scrollToProjects}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="group relative px-8 py-4 bg-primary text-white font-bold rounded-lg overflow-hidden transition-all flex items-center gap-2 text-sm"
            >
              <span className="relative z-10 flex items-center gap-2">
                <span className="material-symbols-outlined text-[18px]">
                  folder_open
                </span>
                VIEW PROJECTS
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </motion.a>
            <motion.a
              href="https://linkedin.com/in/amrkhaled11203"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 border border-primary/30 text-primary font-bold rounded-lg hover:bg-primary/5 transition-all flex items-center gap-2 text-sm"
            >
              <span className="material-symbols-outlined text-[18px]">hub</span>
              LINKEDIN
            </motion.a>
            <motion.a
              href="https://github.com/AmrKhaled11203"
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="px-8 py-4 border border-white/10 text-slate-300 font-bold rounded-lg hover:bg-white/5 transition-all flex items-center gap-2 text-sm"
            >
              <span className="material-symbols-outlined text-[18px]">
                code
              </span>
              GITHUB
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ── Right: Lottie ── */}
        <motion.div
          className="relative flex justify-center items-center h-[480px]"
          variants={fadeRight}
          initial="hidden"
          animate="visible"
        >
          <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full pointer-events-none" />
          <Lottie animationData={HeroData} loop className="w-full h-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
