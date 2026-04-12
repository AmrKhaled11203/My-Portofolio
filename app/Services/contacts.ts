import api from "@/app/lib/api";
export const getContacts = async () => {
  const res = await api.get("/contact");
  return { ...res, data: res.data.data };
};
export const deleteContact = (id: string) => api.delete(`/contact/${id}`);
