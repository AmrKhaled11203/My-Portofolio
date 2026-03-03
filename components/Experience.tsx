"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, fadeLeft, staggerContainer } from "@/lib/animations";

const experienceData = [
  {
    commit: "commit a104b2",
    branch: "HEAD → main",
    period: "04/2025 – Present",
    role: "Front-End Developer",
    company: "My Compound",
    description:
      "Built and deployed production-ready React applications used in real-world environments. Improved performance and SEO achieving faster load times and higher Lighthouse scores.",
    bullets: [
      "Wrote clean, scalable, maintainable code following best practices.",
      "Collaborated closely with backend developers and designers in an agile team environment.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "SEO"],
    color: "primary" as const,
  },
];

const educationData = {
  commit: "commit edu001",
  period: "2021 – Present",
  institution: "Canadian International College (CIC)",
  degree: "Faculty of Electronics & Communications Engineering",
  description:
    "Studying electronics and communications engineering with a focus on software development and modern web technologies.",
};

function TimelineEntry({
  children,
  index,
}: {
  children: React.ReactNode;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      variants={fadeLeft}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      custom={index}
      transition={{ delay: index * 0.15 }}
    >
      {children}
    </motion.div>
  );
}

const Experience = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section
      className="py-24 px-4 bg-surface/30 border-y border-primary/10"
      id="experience"
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="mb-16"
        >
          <h2 className="text-sm font-mono text-secondary mb-2">
            $ git log --graph --all
          </h2>
          <h3 className="text-4xl font-bold">The Commit History</h3>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Work entries */}
          {experienceData.map((entry, idx) => (
            <TimelineEntry key={idx} index={idx}>
              <div className="flex gap-6 group">
                <div className="flex flex-col items-center">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-primary glow-magenta ring-4 ring-primary/20 z-10 shrink-0 mt-1"
                    initial={{ scale: 0 }}
                    animate={headerInView ? { scale: 1 } : { scale: 0 }}
                    transition={{ delay: 0.4, type: "spring", stiffness: 300 }}
                  />
                  <div className="w-0.5 grow bg-linear-to-b from-primary/60 to-secondary/40 mt-1" />
                </div>
                <div className="pb-12 pt-0.5 flex-1">
                  <div className="flex flex-wrap items-center gap-3 mb-3">
                    <span className="font-mono text-primary text-sm">
                      {entry.commit}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider">
                      {entry.branch}
                    </span>
                    <span className="text-slate-500 text-xs font-mono">
                      {entry.period}
                    </span>
                  </div>
                  <h4 className="text-2xl font-bold group-hover:text-primary transition-colors mb-0.5">
                    {entry.role}
                  </h4>
                  <p className="text-primary/70 font-mono text-sm mb-3">
                    @ {entry.company}
                  </p>
                  <p className="text-slate-400 mb-4 leading-relaxed max-w-xl text-sm">
                    {entry.description}
                  </p>
                  {entry.bullets && (
                    <ul className="mb-4 space-y-1.5">
                      {entry.bullets.map((b, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-slate-400 text-sm"
                        >
                          <span className="text-primary mt-0.5 shrink-0">
                            ▸
                          </span>
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                  <motion.div
                    className="flex flex-wrap gap-2"
                    variants={staggerContainer(0.06, 0.1)}
                    initial="hidden"
                    animate={headerInView ? "visible" : "hidden"}
                  >
                    {entry.tech.map((t) => (
                      <motion.span
                        key={t}
                        variants={fadeUp}
                        whileHover={{ scale: 1.1, y: -2 }}
                        className="px-2 py-1 rounded bg-surface border border-primary/20 text-[10px] font-mono text-slate-300"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </motion.div>
                </div>
              </div>
            </TimelineEntry>
          ))}

          {/* Education */}
          <TimelineEntry index={1}>
            <div className="flex gap-6 group">
              <div className="flex flex-col items-center">
                <motion.div
                  className="w-4 h-4 rounded-full bg-secondary glow-cyan ring-4 ring-secondary/20 z-10 shrink-0 mt-1"
                  initial={{ scale: 0 }}
                  animate={headerInView ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: 0.6, type: "spring", stiffness: 300 }}
                />
                <div className="w-0.5 grow bg-slate-700/50 mt-1" />
              </div>
              <div className="pb-12 pt-0.5 flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="font-mono text-secondary text-sm">
                    {educationData.commit}
                  </span>
                  <span className="px-2 py-0.5 rounded bg-secondary/10 text-secondary text-[10px] font-bold uppercase tracking-wider">
                    branch/education
                  </span>
                  <span className="text-slate-500 text-xs font-mono">
                    {educationData.period}
                  </span>
                </div>
                <h4 className="text-2xl font-bold group-hover:text-secondary transition-colors mb-0.5">
                  {educationData.degree}
                </h4>
                <p className="text-secondary/70 font-mono text-sm mb-3">
                  @ {educationData.institution}
                </p>
                <p className="text-slate-400 leading-relaxed max-w-xl text-sm">
                  {educationData.description}
                </p>
              </div>
            </div>
          </TimelineEntry>

          {/* Initial commit */}
          <div className="flex gap-6">
            <div className="flex flex-col items-center">
              <div className="w-4 h-4 border-2 border-slate-700 rounded-full z-10 bg-background-dark shrink-0 mt-0.5" />
            </div>
            <div className="pt-0.5 pb-4">
              <div className="flex items-center gap-3">
                <span className="font-mono text-slate-600 text-sm">
                  initial commit
                </span>
                <span className="text-slate-700 text-xs font-mono">--root</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
