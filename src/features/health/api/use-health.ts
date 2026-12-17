import { useQuery } from "@tanstack/react-query";
import { api } from "@/api/client";

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: async () => {
      const { data } = await api.GET("/api/health");
      if (!data) throw new Error("API tidak tersedia");
      return data;
    },
    retry: false,
  });
}
