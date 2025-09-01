import { create } from "zustand";
import type { IndirectCost, Operation, Plant, VolumeRange } from "../types";

interface Store {
  // State
  plants: Plant[];
  plant: Plant | undefined,
  selectedPlant: number | null;
  operations: Operation[];
  volumeRanges: VolumeRange[];
  indirectCosts: IndirectCost[];
  loading: boolean;
  error: string | null;

  // Actions
  setPlants: (plants: Plant[]) => void;
  setPlant: (plant: Plant | undefined) => void;
  setSelectedPlant: (plantId: number) => void;
  setOperations: (operations: Operation[]) => void;
  setVolumeRanges: (volumeRanges: VolumeRange[]) => void;
  setIndirectCosts: (costs: IndirectCost[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useStore = create<Store>((set) => ({
  // Initial state
  plants: [],
  plant: undefined,
  selectedPlant: null,
  operations: [],
  volumeRanges: [],
  indirectCosts: [],
  loading: false,
  error: null,

  // Actions
  setPlants: (plants) => set({ plants }),
  setPlant: (plant) => set({ plant }),
  setSelectedPlant: (plantId: number) => set({ selectedPlant: plantId }),
  setOperations: (operations) => set({ operations }),
  setVolumeRanges: (volumeRanges) => set({ volumeRanges }),
  setIndirectCosts: (indirectCosts) => set({ indirectCosts }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  reset: () =>
    set({
      plants: [],
      operations: [],
      volumeRanges: [],
      indirectCosts: [],
      loading: false,
      error: null,
    }),
}));
