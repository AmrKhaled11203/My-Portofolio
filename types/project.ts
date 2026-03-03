export interface Project {
  _id: string;
  id: string;
  title: string;
  type: string;
  description: string;
  longDescription?: string;
  category: "primary" | "secondary" | "white";
  techStack: string[];
  tech: string[];
  liveUrl: string;
  githubUrl: string;
  links: {
    live: string;
    github: string;
  };
  image: string | null;
  featured: boolean;
  createdAt?: string;
  updatedAt?: string;
}
