export interface Plant {
  id: number;
  name: string;
  operations: Operation[]
}

export interface Operation {
  id: number;
  name: string;
  plantId: number;
  costs: IndirectCost[];
}

export interface VolumeRange {
  id: number;
  name: string;
  order: number;
}

export interface IndirectCost {
  id: number;
  cost: number;
  operationId: number;
  volumeRangeId: number;
}