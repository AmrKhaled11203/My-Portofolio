import Link from "next/link";
import { Project } from "@/types/project";
import { accentMap } from "@/data/projects";

type Props = {
  project: Project;
  /** "featured" renders the tall scroll-pan image card; "list" renders a compact row */
  variant?: "featured" | "list";
};

/**
 * Placeholder shown when project.image is null.
 * The gradient picks up the project accent color.
 */
function ImagePlaceholder({ category }: { category: Project["category"] }) {
  const gradients = {
    primary:
      "bg-linear-to-br from-primary/20 via-fuchsia-950 to-background-dark",
    secondary:
      "bg-linear-to-br from-secondary/20 via-cyan-950 to-background-dark",
    white: "bg-linear-to-br from-white/10 via-slate-900 to-background-dark",
  };
  const icons = {
    primary: "phone_iphone",
    secondary: "campaign",
    white: "eco",
  };

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center gap-4 ${gradients[category]}`}
    >
      <span className="material-symbols-outlined text-6xl text-white/10">
        {icons[category]}
      </span>
      <p className="text-[10px] font-mono text-white/20 uppercase tracking-widest">
        image coming soon
      </p>
    </div>
  );
}

export default function ProjectCard({ project, variant = "featured" }: Props) {
  const accent = accentMap[project.category];

  if (variant === "list") {
    return (
      <div
        className={`group flex flex-col sm:flex-row gap-6 p-5 rounded-xl border ${accent.border} ${accent.hoverBorder} bg-surface/20 backdrop-blur-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5`}
      >
        {/* Thumbnail */}
        <div className="w-full sm:w-48 h-32 rounded-lg overflow-hidden shrink-0 border border-white/5">
          {project.image ? (
            <div
              className="w-full h-full bg-cover bg-top bg-no-repeat transition-all duration-2600 ease-in-out group-hover:bg-bottom"
              style={{ backgroundImage: `url(${project.image})` }}
            />
          ) : (
            <ImagePlaceholder category={project.category} />
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col flex-1 min-w-0">
          {/* <span
            className={`text-[10px] font-mono ${accent.text} uppercase tracking-widest mb-1`}
          >
            {project.type}
          </span> */}
          <h3
            className={`text-lg font-bold mb-2 group-hover:${accent.text} transition-colors`}
          >
            {project.title}
          </h3>
          {/* <p className="text-sm text-slate-400 leading-relaxed mb-3 flex-1">
            {project.description}
          </p> */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {project.tech.map((t) => (
              <span
                key={t}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border ${accent.tag} bg-surface/50`}
              >
                {t}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 text-xs font-mono ${accent.text} hover:opacity-70 transition-opacity`}
            >
              <span className="material-symbols-outlined text-[14px]">
                open_in_new
              </span>
              Live Demo
            </a>
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">
                code
              </span>
              Source
            </a>
          </div>
        </div>
      </div>
    );
  }

  // ------ "featured" variant: tall scroll-pan card ------
  return (
    <div className="flex flex-col h-full">
      <div
        className={`group relative h-full flex flex-col rounded-2xl overflow-hidden border ${accent.border} shadow-sm transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 hover:shadow-primary/10`}
      >
        {/* Accent top bar */}
        <div className={`h-0.5 w-full ${accent.bar} opacity-60`} />

        {/* Scroll-pan image — bg scrolls from top to bottom on hover */}
        <div className="relative h-[500px] overflow-hidden shrink-0">
          {project.image ? (
            <div
              className="w-full h-full bg-cover bg-top bg-no-repeat transition-all duration-2600 ease-in-out group-hover:bg-bottom group-hover:scale-[1.02]"
              style={{ backgroundImage: `url(${project.image})` }}
            />
          ) : (
            <ImagePlaceholder category={project.category} />
          )}

          {/* Overlay fade at bottom */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-background-dark/90 to-transparent pointer-events-none" />
        </div>

        {/* Card content */}
        <div className="p-5 bg-surface/40 backdrop-blur-sm flex-1 flex flex-col">
          <h3
            className={`text-xl font-bold mb-3 group-hover:${accent.text} transition-colors duration-300 line-clamp-1`}
          >
            {project.title}
          </h3>

          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.tech.map((t) => (
              <span
                key={t}
                className={`px-2 py-0.5 rounded text-[10px] font-mono border ${accent.tag} bg-surface/60`}
              >
                {t}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 pt-4 border-t border-white/5 mt-auto">
            <a
              href={project.links.live}
              target="_blank"
              rel="noreferrer"
              className={`flex items-center gap-1.5 text-xs font-mono ${accent.text} hover:opacity-70 transition-opacity`}
            >
              <span className="material-symbols-outlined text-[14px]">
                open_in_new
              </span>
              Live Demo
            </a>
            <a
              href={project.links.github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-xs font-mono text-slate-500 hover:text-white transition-colors"
            >
              <span className="material-symbols-outlined text-[14px]">
                code
              </span>
              Source
            </a>
            <span
              className={`ml-auto material-symbols-outlined ${accent.text} opacity-0 group-hover:opacity-100 transition-opacity text-[18px]`}
            >
              arrow_forward
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
