import api from "@/app/lib/api";

export const login = async (data: { email: string; password: string }) => {
  const res = await api.post("/auth/login", data);
  return { ...res, data: res.data.data };
};

export const register = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const res = await api.post("/auth/register", data);
  return { ...res, data: res.data.data };
};
