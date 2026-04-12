import api from "@/app/lib/api";
export const getSettings = async () => {
  const res = await api.get("/settings");
  return { ...res, data: res.data.data };
};
export const updateSettings = (form: FormData) => api.put("/settings", form);
