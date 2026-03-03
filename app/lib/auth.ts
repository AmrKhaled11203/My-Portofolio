export const setToken = (token: string) => localStorage.setItem("adminToken", token);
export const getToken = () => localStorage.getItem("adminToken");
export const clearToken = () => localStorage.removeItem("adminToken");