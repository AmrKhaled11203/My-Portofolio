import api from "@/app/lib/api";
export const getSettings = () => api.get("/settings");
export const updateSettings = (form: FormData) => api.put("/settings", form);
