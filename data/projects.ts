export type Project = {
  id: string | number;
  type: string;
  title: string;
  description: string;
  longDescription: string;
  category: "primary" | "secondary" | "white";
  tech: string[];
  featured: boolean;
  links: { live: string; github: string };
  image: string | null; // will be populated from backend later
};

export const projects: Project[] = [
  {
    id: 1,
    type: "Freelance · E-commerce",
    title: "SnapPhone",
    description:
      "Fully responsive multilingual (EN/AR) e-commerce platform with complete RTL support and dynamic product listings.",
    longDescription:
      "Built a fully responsive multilingual (EN/AR) e-commerce platform with complete RTL support and dynamic product listings. Optimized frontend performance and implemented SEO best practices for high Lighthouse scores.",
    category: "primary",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "RTL", "SEO", "Redux"],
    featured: true,
    links: { live: "#", github: "#" },
    image: null, // TODO: replace with backend image URL
  },
  {
    id: 2,
    type: "Platform · Classifieds",
    title: "QuickAd",
    description:
      "Bilingual high-performance platform with advanced filtering, dynamic routing, and secure payment integration.",
    longDescription:
      "Developed a bilingual platform with high-performance architecture, filtering system, and dynamic routing. Implemented frontend cart functionality with secure payment integration and SEO optimization.",
    category: "secondary",
    tech: [
      "React.js",
      "Redux Toolkit",
      "Node.js",
      "REST API",
      "Payments",
      "SEO",
    ],
    featured: true,
    links: { live: "#", github: "#" },
    image: null, // TODO: replace with backend image URL
  },
  {
    id: 3,
    type: "E-commerce · Bilingual",
    title: "Fruit Leaves",
    description:
      "Modern bilingual e-commerce website with dynamic cart & checkout system and payment integration.",
    longDescription:
      "Designed a bilingual e-commerce website with modern UI/UX and scalable component architecture. Built dynamic cart and checkout system with payment integration, while ensuring performance and SEO best practices.",
    category: "white",
    tech: ["React.js", "Express.js", "MongoDB", "Tailwind CSS", "Payments"],
    featured: true,
    links: { live: "#", github: "#" },
    image: null, // TODO: replace with backend image URL
  },
  // Add more projects below ↓
];

export const accentMap = {
  primary: {
    text: "text-primary",
    border: "border-primary/20",
    hoverBorder: "hover:border-primary/50",
    bg: "bg-primary/5",
    bar: "bg-primary",
    ring: "ring-primary/20",
    tag: "border-primary/20 text-primary/80",
  },
  secondary: {
    text: "text-secondary",
    border: "border-secondary/20",
    hoverBorder: "hover:border-secondary/50",
    bg: "bg-secondary/5",
    bar: "bg-secondary",
    ring: "ring-secondary/20",
    tag: "border-secondary/20 text-secondary/80",
  },
  white: {
    text: "text-slate-300",
    border: "border-white/10",
    hoverBorder: "hover:border-white/30",
    bg: "bg-white/5",
    bar: "bg-slate-500",
    ring: "ring-white/10",
    tag: "border-white/10 text-slate-400",
  },
};
