import { apiClient } from "@/api/axios";
import type { MenuItem } from "@/types/menu";

export async function fetchMenu() {
  const response = await apiClient.get<MenuItem[]>("/api/menu");
  return response.data;
}
