"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { skillService, Skill } from "@/services/skillService";

gsap.registerPlugin(ScrollTrigger);

const categoryMeta = {
  Frontend: { icon: "devices", color: "primary" as const },
  Backend: { icon: "dns", color: "secondary" as const },
  Mobile: { icon: "smartphone", color: "primary" as const },
  Animations: { icon: "animation", color: "primary" as const },
  Tools: { icon: "build", color: "secondary" as const },
  Default: { icon: "star", color: "white" as const },
};

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const sectionRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    if (!loading && skills.length > 0) {
      // Small delay so DOM has rendered the cards
      const timer = setTimeout(() => {
        const ctx = gsap.context(() => {
          // Section heading parallax
          gsap.from(".skills-heading", {
            x: 100,
            opacity: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".skills-heading",
              start: "top 85%",
            },
          });

          // Each skill card scales + fades in with stagger
          gsap.utils
            .toArray<HTMLElement>(".skill-block")
            .forEach((block, i) => {
              gsap.from(block, {
                y: 80,
                opacity: 0,
                scale: 0.92,
                duration: 0.7,
                delay: i * 0.08,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: block,
                  start: "top 90%",
                },
              });
            });

          // Progress bars animate width on scroll
          gsap.utils.toArray<HTMLElement>(".skill-progress").forEach((bar) => {
            const target = bar.dataset.level || "0";
            gsap.fromTo(
              bar,
              { width: "0%" },
              {
                width: `${target}%`,
                duration: 1.2,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: bar,
                  start: "top 90%",
                },
              },
            );
          });

          // Decorative background number parallax
          gsap.to(".skills-bg-number", {
            y: -200,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.5,
            },
          });

          // Floating shapes parallax
          gsap.utils.toArray<HTMLElement>(".skills-shape").forEach((shape) => {
            const speed = Number(shape.dataset.speed) || 100;
            gsap.to(shape, {
              y: -speed,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.6,
              },
            });
          });

          // Marquee text parallax — moves horizontally on scroll
          gsap.to(".skills-marquee", {
            x: -300,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.3,
            },
          });

          ScrollTrigger.refresh();
        }, sectionRef);

        return () => ctx.revert();
      }, 150);

      return () => clearTimeout(timer);
    }
  }, [loading, skills]);

  const groupedSkills = skills.reduce(
    (acc, skill) => {
      const cat = skill.category || "Default";
      if (!acc[cat]) acc[cat] = [];
      acc[cat].push(skill);
      return acc;
    },
    {} as Record<string, Skill[]>,
  );

  return (
    <section
      ref={sectionRef}
      className="py-32 px-4 bg-black relative overflow-hidden"
      id="skills"
    >
      {/* Parallax background number */}
      <div className="skills-bg-number absolute -top-10 -left-10 text-[25vw] font-display text-white/[0.02] pointer-events-none select-none italic leading-none">
        03
      </div>

      {/* Floating shapes */}
      <div
        data-speed="150"
        className="skills-shape absolute top-[15%] right-[10%] w-14 h-14 border-bold border-primary/15 rotate-12 pointer-events-none"
      />
      <div
        data-speed="220"
        className="skills-shape absolute bottom-[20%] left-[8%] w-10 h-10 bg-secondary/10 rotate-45 pointer-events-none"
      />
      <div
        data-speed="180"
        className="skills-shape absolute top-[50%] right-[25%] w-5 h-5 bg-white/5 pointer-events-none"
      />
      <div
        data-speed="280"
        className="skills-shape absolute top-[70%] left-[30%] w-3 h-3 bg-primary/15 rotate-12 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="skills-heading mb-24 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div className="relative">
            <div className="absolute -left-8 top-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-bold border-black rotate-45" />
            <h3 className="text-6xl md:text-8xl font-display text-white italic tracking-tighter">
              THE{" "}
              <span className="text-secondary not-italic underline decoration-primary decoration-[10px]">
                ARSENAL
              </span>
            </h3>
          </div>
          <p className="font-sans text-white/40 max-w-sm text-sm uppercase tracking-widest leading-loose">
            A comprehensive list of technologies and frameworks used to engineer
            high-velocity digital products.
          </p>
        </div>

        {/* Skills Grid */}
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="w-12 h-12 border-bold border-secondary border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {Object.entries(groupedSkills).map(([title, groupSkills]) => {
              const meta =
                categoryMeta[title as keyof typeof categoryMeta] ||
                categoryMeta.Default;
              return (
                <div
                  key={title}
                  className="skill-block group bg-white/5 border-bold border-white/5 p-12 shadow-bold hover:shadow-bold-primary hover:border-primary transition-all duration-500"
                >
                  <div className="flex items-center gap-6 mb-10">
                    <div
                      className={`w-14 h-14 bg-black border-bold ${meta.color === "primary" ? "border-primary text-primary" : "border-secondary text-secondary"} flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500`}
                    >
                      <span className="material-symbols-outlined text-3xl">
                        {meta.icon}
                      </span>
                    </div>
                    <h4 className="text-3xl font-display text-white uppercase italic">
                      {title}
                    </h4>
                  </div>

                  <ul className="space-y-6">
                    {groupSkills.map((skill) => (
                      <li key={skill._id} className="flex flex-col gap-2">
                        <div className="flex justify-between items-end">
                          <span className="font-display text-sm text-white uppercase tracking-widest">
                            {skill.name}
                          </span>
                          <span className="font-display text-[10px] text-white/40">
                            {skill.level}%
                          </span>
                        </div>
                        <div className="h-2 bg-white/5 border border-white/10 relative overflow-hidden">
                          <div
                            className={`skill-progress absolute inset-y-0 left-0 ${meta.color === "primary" ? "bg-primary" : "bg-secondary"}`}
                            data-level={skill.level}
                            style={{ width: 0 }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Parallax marquee text */}
      <div className="absolute -bottom-10 left-0 w-full overflow-hidden whitespace-nowrap opacity-[0.03] pointer-events-none select-none">
        <span className="skills-marquee text-[150px] font-display text-white italic tracking-tighter uppercase inline-block">
          Fullstack • Architecture • Performance • Design • Bold • Fullstack •
          Architecture • Performance • Design • Bold •
        </span>
      </div>
    </section>
  );
};

export default Skills;
