import api from "@/app/lib/api";
export const getSkills = async (query: string) => {
  const res = await api.get(`/skills?${query}`);
  return { ...res, data: res.data.data };
};
export const getSkill = async (id: string) => {
  const res = await api.get(`/skills/${id}`);
  return { ...res, data: res.data.data };
};
export const createSkill = (form: FormData) => api.post("/skills", form);
export const updateSkill = (id: string, form: FormData) => api.put(`/skills/${id}`, form);
export const deleteSkill = (id: string) => api.delete(`/skills/${id}`);