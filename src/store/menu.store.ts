import { create } from "zustand";

import { fetchMenu } from "@/api/menu";
import type { MenuItem } from "@/types/menu";

export type MenuState = {
  menu: MenuItem[];
  loading: boolean;
  error: string | null;
  loadMenu: () => Promise<void>;
  clearMenu: () => void;
};

export const useMenuStore = create<MenuState>((set) => ({
  menu: [],
  loading: false,
  error: null,
  loadMenu: async () => {
    set({ loading: true, error: null });
    try {
      const data = await fetchMenu();
      set({ menu: data, loading: false });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Falha ao buscar menu.";
      set({ error: message, loading: false });
      throw error;
    }
  },
  clearMenu: () => set({ menu: [], loading: false, error: null })
}));
