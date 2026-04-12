import api from "@/app/lib/api";
export const getProjects = async (query: string) => {
  const res = await api.get(`/projects?${query}`);
  return { ...res, data: res.data.data };
};
export const getProject = async (id: string) => {
  const res = await api.get(`/projects/${id}`);
  return { ...res, data: res.data.data };
};
export const createProject = (form: FormData) => api.post("/projects", form);
export const updateProject = (id: string, form: FormData) =>
  api.put(`/projects/${id}`, form);
export const deleteProject = (id: string) => api.delete(`/projects/${id}`);
