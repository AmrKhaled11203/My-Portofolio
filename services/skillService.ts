import apiClient from "@/lib/api-client";

export interface Skill {
  _id: string;
  name: string;
  category: string;
  level: number;
  icon?: string;
}

export const skillService = {
  getAllSkills: async (): Promise<Skill[]> => {
    const response = await apiClient.get<any>("/skills");
    return response.data.data || [];
  },
};
