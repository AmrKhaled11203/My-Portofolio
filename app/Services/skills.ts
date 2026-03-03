import api from "@/app/lib/api";
export const getSkills = (query: string) => api.get(`/skills?${query}`);
export const getSkill = (id: string) => api.get(`/skills/${id}`);
export const createSkill = (form: FormData) => api.post("/skills", form);
export const updateSkill = (id: string, form: FormData) => api.put(`/skills/${id}`, form);
export const deleteSkill = (id: string) => api.delete(`/skills/${id}`);