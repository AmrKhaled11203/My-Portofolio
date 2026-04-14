"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const experienceData = [
  {
    period: "2025 – Present",
    role: "Front-End Developer",
    company: "My Compound",
    description:
      "Engineered production-ready React applications. Optimized critical rendering paths and architecture for enterprise-level performance.",
    bullets: [
      "Standardized codebase for maximum scalability and type safety.",
      "Spearheaded UI/UX overhauls resulting in 40% higher engagement.",
    ],
    tech: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "GSAP"],
    color: "primary" as const,
  },
];

const educationData = {
  period: "2021 – Present",
  institution: "Canadian International College (CIC)",
  degree: "Faculty of Electronics & Communications Engineering",
  description:
    "Engineering fundamentals combined with advanced software architecture and modern system design.",
};

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section heading parallax — slides in from the left
      gsap.from(".exp-heading", {
        x: -120,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".exp-heading",
          start: "top 85%",
        },
      });

      // The vertical timeline line grows downward as you scroll
      gsap.fromTo(".exp-timeline-line", 
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: ".exp-container",
            start: "top 80%",
            end: "bottom 60%",
            scrub: 0.8,
          },
        }
      );

      // Each timeline item slides in with stagger
      gsap.utils.toArray<HTMLElement>(".exp-item").forEach((item, i) => {
        gsap.from(item, {
          x: i % 2 === 0 ? -60 : 60,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
          },
        });
      });

      // Decorative background number parallax
      gsap.to(".exp-bg-number", {
        y: -150,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Decorative shapes parallax
      gsap.utils.toArray<HTMLElement>(".exp-shape").forEach((shape) => {
        const speed = Number(shape.dataset.speed) || 80;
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

    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-32 px-4 bg-background-dark border-b-bold border-white/5 relative overflow-hidden" id="experience">
      {/* Parallax background number */}
      <div className="exp-bg-number absolute -top-20 -right-10 text-[25vw] font-display text-white/[0.02] pointer-events-none select-none italic leading-none">
        02
      </div>

      {/* Floating decorative shapes */}
      <div data-speed="120" className="exp-shape absolute top-[20%] right-[8%] w-12 h-12 border-bold border-secondary/15 rotate-45 pointer-events-none" />
      <div data-speed="200" className="exp-shape absolute bottom-[30%] left-[5%] w-8 h-8 bg-primary/10 pointer-events-none" />
      <div data-speed="160" className="exp-shape absolute top-[60%] right-[20%] w-4 h-4 bg-white/5 rotate-12 pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="exp-heading mb-24 relative">
          <div className="absolute -left-12 top-0 h-full w-1.5 bg-secondary" />
          <p className="font-display text-xs text-secondary tracking-[0.5em] uppercase mb-4 pl-4">Pathways</p>
          <h2 className="text-6xl md:text-8xl font-display text-white italic tracking-tighter pl-4">
            PROFESSIONAL <br /> <span className="text-primary not-italic">HISTORY</span>
          </h2>
        </div>

        {/* Timeline Container */}
        <div className="exp-container relative">
          {/* Vertical line — grows via scaleY */}
          <div className="exp-timeline-line absolute left-[11px] top-0 bottom-0 w-[3px] bg-white/10 origin-top" />

          {/* Work entries */}
          {experienceData.map((entry, idx) => (
            <div key={idx} className="exp-item relative pl-16 pb-20 last:pb-0 group">
              {/* Dot */}
              <div className="absolute left-0 top-2 w-6 h-6 bg-black border-bold border-primary z-10 group-hover:bg-primary transition-colors duration-500" />
              
              <div className="flex flex-col md:flex-row md:items-start gap-8">
                <div className="md:w-1/4 shrink-0">
                  <span className="font-display text-xs text-white uppercase tracking-widest opacity-40">
                    {entry.period}
                  </span>
                </div>
                
                <div className="flex-1 bg-white/5 border-bold border-white/5 p-10 group-hover:border-primary transition-all duration-500 shadow-bold group-hover:shadow-bold-primary">
                  <h4 className="text-3xl font-display text-white mb-2 group-hover:text-primary transition-colors">
                    {entry.role}
                  </h4>
                  <p className="text-primary font-display text-xs uppercase tracking-widest mb-6">
                    {entry.company}
                  </p>
                  
                  <p className="text-white/60 font-sans leading-relaxed mb-8 max-w-2xl">
                    {entry.description}
                  </p>

                  <div className="flex flex-wrap gap-3">
                    {entry.tech.map((t) => (
                      <span key={t} className="text-[9px] font-display text-white/30 border border-white/10 px-3 py-1">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Education */}
          <div className="exp-item relative pl-16 mt-20 group">
            <div className="absolute left-0 top-2 w-6 h-6 bg-black border-bold border-secondary z-10 group-hover:bg-secondary transition-colors duration-500" />
            
            <div className="flex flex-col md:flex-row md:items-start gap-8">
              <div className="md:w-1/4 shrink-0">
                <span className="font-display text-xs text-white uppercase tracking-widest opacity-40">
                  {educationData.period}
                </span>
              </div>
              
              <div className="flex-1 bg-white/5 border-bold border-white/5 p-10 group-hover:border-secondary transition-all duration-500 shadow-bold group-hover:shadow-bold-secondary">
                <h4 className="text-3xl font-display text-white mb-2">
                  {educationData.degree}
                </h4>
                <p className="text-secondary font-display text-xs uppercase tracking-widest mb-6">
                  {educationData.institution}
                </p>
                <p className="text-white/60 font-sans leading-relaxed max-w-2xl">
                  {educationData.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
