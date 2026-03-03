"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { projectService } from "@/services/projectService";
import { Project } from "@/types/project";
import ProjectCard from "@/components/ProjectCard";

const Projects = () => {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    console.log("Fetching projects from:", process.env.NEXT_PUBLIC_API_URL);
    const fetchProjects = async () => {
      try {
        const data = await projectService.getAllProjects();
        console.log("Fetched projects count:", data.length);
        setAllProjects(data);
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const featured = allProjects.filter((p) => p.featured);

  const headerRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const ctaRef = useRef<HTMLDivElement>(null);
  const ctaInView = useInView(ctaRef, { once: true, margin: "-40px" });

  return (
    <section className="py-24 px-4 bg-background-dark/50" id="projects">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          ref={headerRef}
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          className="flex items-center gap-6 mb-4"
        >
          <div>
            <p className="text-sm font-mono text-primary mb-2">
              ls -la ./projects/ --featured
            </p>
            <h3 className="text-4xl font-bold tracking-tighter uppercase">
              Featured Projects
            </h3>
          </div>
          <div className="h-px grow bg-primary/20 hidden md:block" />
        </motion.div>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
          transition={{ delay: 0.15 }}
          className="text-slate-500 text-sm font-mono mb-14"
        >
          {loading
            ? "querying..."
            : `${featured.length} pinned · hover to scroll · click to visit`}
        </motion.p>

        {/* Loading state */}
        {loading ? (
          <div className="flex justify-center py-20">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full"
            />
          </div>
        ) : featured.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featured.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                variant="featured"
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 border border-dashed border-white/5 rounded-2xl bg-surface/10">
            <p className="text-slate-500 font-mono text-sm mb-2">
              // No featured projects found in database
            </p>
            <p className="text-slate-600 text-xs font-mono">
              Check "featured" flag in dashboard or API
            </p>
          </div>
        )}

        {/* CTA to full projects page */}
        <motion.div
          ref={ctaRef}
          initial={{ opacity: 0, y: 20 }}
          animate={ctaInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex justify-center mt-14"
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-3 px-8 py-4 border border-primary/30 text-primary font-bold rounded-lg hover:bg-primary/5 transition-all text-sm uppercase tracking-widest"
            >
              <span className="material-symbols-outlined text-[18px]">
                folder_open
              </span>
              View All Projects
              <motion.span
                className="material-symbols-outlined text-[18px]"
                animate={{ x: [0, 4, 0] }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                arrow_forward
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
