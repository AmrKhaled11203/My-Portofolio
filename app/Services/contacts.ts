import api from "@/app/lib/api";
export const getContacts = () => api.get("/contact");
export const deleteContact = (id: string) => api.delete(`/contact/${id}`);
