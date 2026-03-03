import apiClient from "@/lib/api-client";

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
}

export const contactService = {
  sendMessage: async (data: ContactMessage): Promise<void> => {
    await apiClient.post("/contact", data);
  },
};
