import axios from "axios";

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for generic error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // You can handle global errors here (e.g., logging out on 401)
    const message =
      error.response?.data?.error ||
      error.response?.data?.message ||
      "Something went wrong";
    console.error("API Error:", message);
    return Promise.reject(error);
  },
);

export default apiClient;
