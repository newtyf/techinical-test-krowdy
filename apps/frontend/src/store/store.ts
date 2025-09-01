import { create } from "zustand";
import type { Plant } from "../types";

interface Store {
  // State
  plant: Plant | undefined;

  // Actions
  setPlant: (plant: Plant | undefined) => void;
  reset: () => void;
}

export const useStore = create<Store>((set) => ({
  // Initial state
  plant: undefined,

  // Actions
  setPlant: (plant) => set({ plant }),
  reset: () => set({ plant: undefined }),
}));
