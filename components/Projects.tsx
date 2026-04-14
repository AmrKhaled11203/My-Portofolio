"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projectService } from "@/services/projectService";
import { Project } from "@/types/project";

gsap.registerPlugin(ScrollTrigger);

const accentColors: Record<
  string,
  { border: string; bg: string; text: string; glow: string }
> = {
  primary: {
    border: "border-primary",
    bg: "bg-primary",
    text: "text-primary",
    glow: "rgba(0,119,188,0.15)",
  },
  secondary: {
    border: "border-secondary",
    bg: "bg-secondary",
    text: "text-secondary",
    glow: "rgba(0,152,102,0.15)",
  },
  white: {
    border: "border-white/40",
    bg: "bg-white",
    text: "text-white",
    glow: "rgba(255,255,255,0.06)",
  },
};

function ProjectImage({ project }: { project: Project }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={project.title}
        fill
        sizes="(max-width: 768px) 100vw, 50vw"
        className="object-cover object-top"
        priority
      />
    );
  }

  const gradients: Record<string, string> = {
    primary: "from-primary/30 via-primary/10 to-black",
    secondary: "from-secondary/30 via-secondary/10 to-black",
    white: "from-white/20 via-white/5 to-black",
  };

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center gap-6 bg-gradient-to-br ${gradients[project.category]}`}
    >
      <span className="material-symbols-outlined text-8xl text-white/10">
        web
      </span>
      <p className="font-display text-[10px] text-white/20 uppercase tracking-[0.4em]">
        Preview Coming Soon
      </p>
    </div>
  );
}

const Projects = () => {
  const [allProjects, setAllProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);
  const pinnedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const data = await projectService.getAllProjects();
        setAllProjects([...data].reverse());
      } catch (error) {
        console.error("Failed to fetch projects:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  useEffect(() => {
    if (loading || allProjects.length === 0) return;

    const timer = setTimeout(() => {
      const ctx = gsap.context(() => {
        const numProjects = allProjects.length;
        if (numProjects === 0) return;

        // Section heading entrance
        gsap.from(".projects-section-heading", {
          y: 80,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        });

        // ─── Master pinned timeline ───
        // Each project transition takes 1 "unit" of scroll.
        // Total scroll distance = (numProjects - 1) viewport heights
        const masterTL = gsap.timeline({
          scrollTrigger: {
            trigger: pinnedRef.current,
            start: "top top",
            end: () => `+=${(numProjects - 1) * 100}%`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // For each transition between project i and project i+1:
        for (let i = 0; i < numProjects - 1; i++) {
          const position = i; // timeline position

          // 1. Slide new image up from below (covers previous)
          masterTL.fromTo(
            `.image-card-${i + 1}`,
            { yPercent: 100 },
            { yPercent: 0, duration: 1, ease: "power2.inOut" },
            position,
          );

          // 2. Fade out current info panel
          masterTL.to(
            `.info-panel-${i}`,
            { opacity: 0, y: -40, duration: 0.4, ease: "power2.in" },
            position,
          );

          // 3. Fade in next info panel
          masterTL.fromTo(
            `.info-panel-${i + 1}`,
            { opacity: 0, y: 40 },
            { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" },
            position + 0.5,
          );

          // 4. Update counter
          masterTL.to(
            `.counter-fill`,
            {
              width: `${((i + 1) / (numProjects - 1)) * 100}%`,
              duration: 1,
              ease: "power2.inOut",
            },
            position,
          );

          // 5. Activate timeline dot
          masterTL.to(
            `.timeline-dot-${i}`,
            {
              scale: 1,
              backgroundColor: "rgba(255,255,255,0.15)",
              duration: 0.3,
            },
            position,
          );
          masterTL.to(
            `.timeline-dot-${i + 1}`,
            { scale: 1.6, duration: 0.4, ease: "back.out(1.7)" },
            position + 0.3,
          );
        }

        // Background text parallax
        gsap.to(".projects-bg-text", {
          y: -200,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });

        ScrollTrigger.refresh();
      }, sectionRef);

      return () => ctx.revert();
    }, 600);

    return () => clearTimeout(timer);
  }, [loading, allProjects]);

  return (
    <section
      ref={sectionRef}
      className="relative bg-background-dark overflow-hidden"
      id="projects"
    >
      {/* Background text */}
      <div className="projects-bg-text absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-display text-white/[0.015] pointer-events-none select-none italic leading-none z-0 whitespace-nowrap">
        WORKS
      </div>

      {/* Section header */}
      <div className="projects-section-heading relative z-10 max-w-7xl mx-auto px-4 pt-32 pb-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-4">
              <div className="h-[3px] w-12 bg-primary" />
              <span className="font-display text-xs tracking-[0.4em] text-primary uppercase">
                Project Archive
              </span>
            </div>
            <h3 className="text-6xl md:text-8xl font-display text-white mb-6 italic leading-[0.9]">
              SELECTED <br />
              <span className="text-secondary underline decoration-primary decoration-[10px] underline-offset-[10px]">
                PROJECTS
              </span>
            </h3>
          </div>
          <p className="font-sans text-white/40 max-w-xs text-sm uppercase tracking-widest leading-loose pb-4">
            Engineered with precision. Designed for impact. Explore the catalog.
          </p>
        </div>
      </div>

      {/* Loading state */}
      {loading ? (
        <div className="flex justify-center py-40">
          <div className="w-16 h-16 border-bold border-primary border-t-transparent animate-spin" />
        </div>
      ) : allProjects.length > 0 ? (
        <>
          {/* ═══ Pinned Showcase ═══ */}
          <div
            ref={pinnedRef}
            className="relative h-screen w-full overflow-hidden"
          >
            <div className="absolute inset-0 flex items-center">
              <div className="w-full max-w-[1500px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
                {/* ─── Left: Info Panels (stacked, faded in/out) ─── */}
                <div className="lg:col-span-5 relative  flex items-center">
                  <div className="relative w-full">
                    {allProjects.map((project, i) => {
                      const accent =
                        accentColors[project.category] || accentColors.primary;
                      return (
                        <div
                          key={project.id}
                          className={`info-panel-${i} ${i === 0 ? "" : "absolute inset-0"}`}
                          style={{ opacity: i === 0 ? 1 : 0 }}
                        >
                          {/* Type tag */}
                          <span className="font-display text-[10px] text-white/40 uppercase tracking-[0.5em] mb-4 block">
                            {project.type}
                          </span>

                          {/* Title */}
                          <h4 className="text-3xl md:text-5xl lg:text-7xl font-display text-white italic tracking-tighter mb-6 leading-[0.85]">
                            {project.title}
                          </h4>

                          {/* Description */}
                          <p className="text-white/50 font-sans text-sm lg:text-lg leading-relaxed mb-8 max-w-md">
                            {project.description}
                          </p>

                          {/* Tech stack */}
                          <div className="flex flex-wrap gap-3">
                            {(project.tech || project.techStack || []).map(
                              (t) => (
                                <span
                                  key={t}
                                  className="text-[9px] font-display uppercase tracking-[0.2em] px-4 py-2 border-bold border-white/5 bg-white/[0.02] text-white/40 hover:border-white hover:text-white transition-all duration-300 cursor-default"
                                >
                                  {t}
                                </span>
                              ),
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* ─── Center: Timeline Rail (desktop) ─── */}
                <div className="hidden lg:flex lg:col-span-1 justify-center">
                  <div className="relative h-[65vh] w-px flex flex-col items-center justify-between py-4">
                    {/* Track */}
                    <div className="absolute inset-0 w-[2px] left-1/2 -translate-x-1/2 bg-white/[0.06] rounded-full" />

                    {/* Dots */}
                    {allProjects.map((_, i) => (
                      <div
                        key={i}
                        className={`timeline-dot-${i} relative z-10 w-3 h-3 rounded-full border-2 border-background-dark bg-primary transition-colors duration-300`}
                        style={{
                          transform: i === 0 ? "scale(1.6)" : "scale(1)",
                          backgroundColor:
                            i === 0 ? "" : "rgba(255,255,255,0.15)",
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* ─── Right: Stacked Image Cards ─── */}
                <div className="lg:col-span-6 relative">
                  <div className="relative w-full h-[45vh] md:h-[55vh] lg:h-[70vh] overflow-hidden border-bold border-white/[0.08] bg-black">
                    {/* All image cards stacked absolutely */}
                    {allProjects.map((project, i) => (
                      <div
                        key={project.id}
                        className={`image-card-${i} absolute inset-0 will-change-transform`}
                        style={{ zIndex: i + 1 }}
                      >
                        <ProjectImage project={project} />

                        {/* Gradient overlays */}
                        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 to-transparent pointer-events-none z-10" />
                        <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none z-10" />

                        {/* Large floating number */}
                        <div className="absolute bottom-2 right-4 z-20">
                          <span className="font-display text-[16vh] text-white/[0.03] italic leading-none select-none">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Category badge */}
                        <div className="absolute top-5 left-5 z-20 flex items-center gap-3">
                          <div
                            className={`w-2 h-2 rounded-full ${(accentColors[project.category] || accentColors.primary).bg} animate-pulse`}
                          />
                          <span className="font-display text-[8px] text-white/50 tracking-[0.3em] uppercase">
                            {project.category}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* ─── Bottom Navigation Bar ─── */}
            <div className="absolute bottom-8 left-0 right-0 z-30 px-8 md:px-16">
              <div className="max-w-[1500px] mx-auto flex items-center justify-between">
                {/* Progress counter */}
                <div className="flex items-center gap-4">
                  <span className="font-display text-[11px] text-white/20 uppercase tracking-[0.4em]">
                    Index
                  </span>
                  <div className="flex gap-1.5">
                    {allProjects.map((_, idx) => (
                      <div
                        key={idx}
                        className={`timeline-dot-bar-${idx} w-6 h-[2px] bg-white/10 rounded-full`}
                      />
                    ))}
                  </div>
                </div>

                {/* Progress bar */}
                <div className="w-[200px] md:w-[300px] h-[2px] bg-white/5 relative overflow-hidden hidden md:block">
                  <div
                    className="counter-fill absolute inset-y-0 left-0 bg-primary"
                    style={{ width: "0%" }}
                  />
                </div>

                {/* Scroll hint */}
                <div className="flex items-center gap-3 opacity-30">
                  <span className="font-display text-[9px] text-white uppercase tracking-[0.5em] hidden md:inline">
                    Scroll
                  </span>
                  <span className="material-symbols-outlined text-white text-lg animate-bounce">
                    expand_more
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Post-Showcase CTA */}
          <div className="relative z-10 flex flex-col items-center py-32 bg-background-dark">
            <h5 className="text-white/20 font-display text-sm tracking-[0.6em] uppercase mb-12">
              End of Project Sequence
            </h5>
            <Link
              href="/projects"
              className="group relative inline-flex items-center gap-10 px-16 py-8 bg-black border-bold border-white text-white font-display text-sm uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-all shadow-bold-primary"
            >
              Access Full Archive
              <span className="material-symbols-outlined text-3xl group-hover:translate-x-3 transition-transform">
                database
              </span>
            </Link>
          </div>
        </>
      ) : (
        <div className="text-center py-40 mx-4 border-bold border-white/5 bg-black/40">
          <p className="text-white/20 font-display text-xs uppercase tracking-[0.5em]">
            Systems offline &bull; No projects detected
          </p>
        </div>
      )}
    </section>
  );
};

export default Projects;
