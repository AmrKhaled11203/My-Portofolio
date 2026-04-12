"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { fadeUp, staggerContainer, popIn } from "@/lib/animations";
import { skillService, Skill } from "@/services/skillService";

const categoryMeta = {
  Frontend: { icon: "devices", color: "primary" as const },
  Backend: { icon: "dns", color: "secondary" as const },
  Mobile: { icon: "smartphone", color: "primary" as const },
  Animations: { icon: "animation", color: "primary" as const },
  Tools: { icon: "build", color: "secondary" as const },
  Default: { icon: "star", color: "white" as const },
};

function SkillCard({
  group,
  index,
}: {
  group: {
    title: string;
    icon: string;
    color: "primary" | "secondary" | "white";
    skills: { name: string; sub: string }[];
  };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const isPrimary = group.color === "primary";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`p-6 rounded-xl border backdrop-blur-sm transition-colors duration-300 ${
        isPrimary
          ? "border-primary/10 bg-surface/20 hover:border-primary/40"
          : "border-secondary/10 bg-surface/20 hover:border-secondary/40"
      }`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <motion.div
          className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isPrimary
              ? "bg-primary/10 text-primary glow-magenta"
              : "bg-secondary/10 text-secondary glow-cyan"
          }`}
          whileHover={{ rotate: 8, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <span className="material-symbols-outlined">{group.icon}</span>
        </motion.div>
        <h4 className="text-lg font-bold">{group.title}</h4>
      </div>

      {/* Skills list */}
      <motion.ul
        className="space-y-3 font-mono text-sm"
        variants={staggerContainer(0.07, 0.1)}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {group.skills.map((skill, idx) => {
          const isLast = idx === group.skills.length - 1;
          return (
            <motion.li
              key={skill.name}
              variants={fadeUp}
              className="flex items-start gap-2.5"
            >
              <span className={isPrimary ? "text-primary" : "text-secondary"}>
                {isLast ? "└──" : "├──"}
              </span>
              <div>
                <p className="text-white text-xs leading-tight">{skill.name}</p>
                <p className="text-[10px] text-slate-500 mt-0.5">{skill.sub}</p>
              </div>
            </motion.li>
          );
        })}
      </motion.ul>
    </motion.div>
  );
}

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const data = await skillService.getAllSkills();
        setSkills(data);
      } catch (error) {
        console.error("Failed to fetch skills:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchSkills();
  }, []);

  // Group skills by category
  const groupedSkills = skills.reduce(
    (acc, skill) => {
      const cat = skill.category || "Default";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    },
    {} as Record<string, Skill[]>,
  );

  const skillGroups = Object.entries(groupedSkills).map(
    ([title, groupSkills]) => ({
      title,
      icon: (
        categoryMeta[title as keyof typeof categoryMeta] || categoryMeta.Default
      ).icon,
      color: (
        categoryMeta[title as keyof typeof categoryMeta] || categoryMeta.Default
      ).color,
      skills: groupSkills.map((s) => ({
        name: s.name,
        sub: `${s.level}% proficiency`,
      })),
    }),
  );

  const allTags = skills.map((s) => s.name);

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const tagCloudRef = useRef<HTMLDivElement>(null);
  const tagCloudInView = useInView(tagCloudRef, {
    once: true,
    margin: "-40px",
  });

  return (
    <section className="py-24 px-4 relative overflow-hidden" id="skills">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-primary/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative">
        {/* Header */}
        <motion.div
          ref={headerRef}
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16"
        >
          <div>
            <h2 className="text-sm font-mono text-primary mb-2">
              npm list --depth=2
            </h2>
            <h3 className="text-4xl font-bold">The Dependency Tree</h3>
          </div>
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500">
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-primary" /> Core
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-secondary" /> Ecosystem
            </span>
          </div>
        </motion.div>

        {/* Loading state */}
        {loading ? (
          <div className="flex justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full"
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillGroups.map((group, index) => (
              <SkillCard key={group.title} group={group} index={index} />
            ))}
          </div>
        )}

        {/* Tag cloud */}
        {!loading && (
          <motion.div
            ref={tagCloudRef}
            initial={{ opacity: 0, y: 30 }}
            animate={tagCloudInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mt-16 p-6 rounded-xl border border-white/5 bg-surface/10 backdrop-blur-sm"
          >
            <p className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-widest">
              packages@installed
            </p>
            <motion.div
              className="flex flex-wrap gap-2"
              variants={staggerContainer(0.04, 0.1)}
              initial="hidden"
              animate={tagCloudInView ? "visible" : "hidden"}
            >
              {allTags.map((tag) => (
                <motion.span
                  key={tag}
                  variants={popIn}
                  whileHover={{
                    scale: 1.12,
                    y: -3,
                    transition: { duration: 0.15 },
                  }}
                  className="px-3 py-1.5 text-[11px] font-mono rounded-full bg-surface border border-white/5 text-slate-300 hover:border-primary/40 hover:text-primary transition-colors cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Skills;
