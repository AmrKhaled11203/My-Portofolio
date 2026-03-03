import api from "@/app/lib/api";
export const getProjects = (query: string) => api.get(`/projects?${query}`);
export const getProject = (id: string) => api.get(`/projects/${id}`);
export const createProject = (form: FormData) => api.post("/projects", form);
export const updateProject = (id: string, form: FormData) =>
  api.put(`/projects/${id}`, form);
export const deleteProject = (id: string) => api.delete(`/projects/${id}`);
