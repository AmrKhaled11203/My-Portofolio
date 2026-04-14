import apiClient from "@/lib/api-client";
import { Project } from "@/types/project";

const ensureProtocol = (url: string) => {
  if (!url || url === "#") return url;
  if (!/^https?:\/\//i.test(url)) {
    return `https://${url}`;
  }
  return url;
};

// Transform backend project to match frontend expectations if necessary
const mapProject = (p: any): Project => ({
  ...p,
  id: p._id || p.id,
  type: p.type || "Development · Full Stack",
  category: p.category || "primary",
  tech: p.techStack || p.tech || [],
  techStack: p.techStack || p.tech || [],
  links: {
    live: ensureProtocol(p.liveUrl || p.links?.live || "#"),
    github: ensureProtocol(p.githubUrl || p.links?.github || "#"),
  },
  // Ensure we get the raw backend URL for images
  image:
    p.image && !p.image.startsWith("http")
      ? `${process.env.NEXT_PUBLIC_API_URL?.replace("/api", "")}${p.image}`
      : p.image || null,
});

export const projectService = {
  getAllProjects: async (): Promise<Project[]> => {
    const response = await apiClient.get<any>("/projects");
    return (response.data.data || []).map(mapProject);
  },

  getProjectById: async (id: string): Promise<Project> => {
    const response = await apiClient.get<any>(`/projects/${id}`);
    return mapProject(response.data.data);
  },

  // These might be used in the dashboard
  createProject: async (projectData: Partial<Project>): Promise<Project> => {
    const response = await apiClient.post<Project>("/projects", projectData);
    return response.data;
  },

  updateProject: async (
    id: string,
    projectData: Partial<Project>,
  ): Promise<Project> => {
    const response = await apiClient.put<Project>(
      `/projects/${id}`,
      projectData,
    );
    return response.data;
  },

  deleteProject: async (id: string): Promise<void> => {
    await apiClient.delete(`/projects/${id}`);
  },
};
