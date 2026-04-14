"use client";

import Image from "next/image";
import { Project } from "@/types/project";

type Props = {
  project: Project;
  /** "featured" renders the tall card; "list" renders a compact row */
  variant?: "featured" | "list";
};

/**
 * Placeholder shown when project.image is null.
 */
function ImagePlaceholder({ category }: { category: Project["category"] }) {
  const gradients = {
    primary: "bg-primary/20",
    secondary: "bg-secondary/20",
    white: "bg-white/10",
  };

  return (
    <div className={`w-full h-full flex flex-col items-center justify-center gap-4 ${gradients[category]}`}>
      <span className="material-symbols-outlined text-6xl text-white/10 group-hover:text-white/30 transition-colors">
        web
      </span>
      <p className="font-display text-[8px] text-white/20 uppercase tracking-[0.3em]">
        Image Pending
      </p>
    </div>
  );
}

export default function ProjectCard({ project, variant = "featured" }: Props) {
  const borderColors = {
    primary: "border-primary",
    secondary: "border-secondary",
    white: "border-white/40",
  };

  if (variant === "list") {
    return (
      <div className={`group flex flex-col sm:flex-row gap-8 p-6 bg-black border-bold ${borderColors[project.category]} shadow-bold hover:shadow-bold-primary transition-all duration-300`}>
        {/* Thumbnail */}
        <div className="w-full sm:w-60 h-40 overflow-hidden shrink-0 border-bold border-black relative">
          {project.image ? (
            <Image
              src={project.image}
              alt={project.title}
              fill
              sizes="240px"
              className="object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-1000 group-hover:scale-110"
            />
          ) : (
            <ImagePlaceholder category={project.category} />
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col flex-1">
          <h3 className="text-3xl font-display text-white mb-4 group-hover:text-primary transition-colors italic">
            {project.title}
          </h3>
          <div className="flex flex-wrap gap-3 mb-6">
            {(project.tech || project.techStack || []).map((t) => (
              <span key={t} className="text-[10px] font-display text-white/40 uppercase tracking-widest border border-white/10 px-2 py-1">
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-8 mt-auto">
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[10px] font-display text-white uppercase tracking-widest hover:text-primary transition-colors"
            >
              <span className="material-symbols-outlined text-sm">open_in_new</span>
              Live Demo
            </a>
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-[10px] font-display text-white/40 uppercase tracking-widest hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-sm">code</span>
              Source
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`group relative flex flex-col bg-black border-bold ${borderColors[project.category]} shadow-bold transition-all duration-500 hover:shadow-bold-secondary hover:-translate-y-2 h-full uppercase`}>
      {/* Decorative tag */}
      <div className="absolute top-4 left-4 z-20 bg-white text-black px-4 py-1 font-display text-[10px] tracking-widest border-bold border-black shadow-bold-primary opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
        {project.type?.split("·")[0]}
      </div>

      {/* Image container — tall screenshots shown from top, pans down on hover */}
      <div className="relative h-[480px] overflow-hidden border-b-bold border-black">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-top transition-all duration-[3000ms] ease-in-out group-hover:object-bottom grayscale group-hover:grayscale-0"
          />
        ) : (
          <ImagePlaceholder category={project.category} />
        )}
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
      </div>

      <div className="p-8 grow flex flex-col bg-black">
        <h3 className="text-4xl font-display text-white mb-2 leading-none italic group-hover:text-secondary transition-colors">
          {project.title}
        </h3>
        <p className="text-[10px] font-display text-white/40 tracking-[0.2em] mb-6">
          {project.type}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          {(project.tech || project.techStack || []).slice(0, 4).map((t) => (
            <span key={t} className="text-[9px] font-display text-white/20 border border-white/5 px-2 py-1">
              {t}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between pt-6 border-t border-white/10">
          <div className="flex gap-6">
            <a href={project.links.live} target="_blank" rel="noreferrer" className="text-white/60 hover:text-primary transition-colors">
              <span className="material-symbols-outlined">language</span>
            </a>
            <a href={project.links.github} target="_blank" rel="noreferrer" className="text-white/60 hover:text-secondary transition-colors">
              <span className="material-symbols-outlined">code</span>
            </a>
          </div>
          <span className="material-symbols-outlined text-white/20 group-hover:text-primary group-hover:translate-x-2 transition-all">
            arrow_forward
          </span>
        </div>
      </div>
    </div>
  );
}
