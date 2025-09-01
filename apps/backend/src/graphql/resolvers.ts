import { prisma } from "../config/db";
import {
  IndirectCost,
  Operation,
  Plant,
  VolumeRange,
} from "../generated/client";

export const resolvers = {
  Query: {
    hello: () => "Hello World!",
    health: () => ({
      status: "OK",
      timestamp: new Date().toISOString(),
    }),
    plants: async (): Promise<Plant[]> => await prisma.plant.findMany(),
    plant: async (_: any, args: { id: number }): Promise<Plant | null> =>
      await prisma.plant.findUnique({ where: { id: args.id } }),

    operations: async (): Promise<Operation[]> =>
      await prisma.operation.findMany(),
    operation: async (
      _: any,
      args: { id: number }
    ): Promise<Operation | null> =>
      await prisma.operation.findUnique({ where: { id: args.id } }),

    volumeRanges: async (): Promise<VolumeRange[]> =>
      await prisma.volumeRange.findMany(),
    volumeRange: async (
      _: any,
      args: { id: number }
    ): Promise<VolumeRange | null> =>
      await prisma.volumeRange.findUnique({ where: { id: args.id } }),

    indirectCosts: async (): Promise<IndirectCost[]> =>
      await prisma.indirectCost.findMany(),
    indirectCost: async (
      _: any,
      args: { id: number }
    ): Promise<IndirectCost | null> =>
      await prisma.indirectCost.findUnique({ where: { id: args.id } }),
  },

  Mutation: {
    createPlant: async (_: any, args: { name: string }): Promise<Plant> =>
      await prisma.plant.create({ data: { name: args.name } }),
    updatePlant: async (
      _: any,
      args: { id: number; name: string }
    ): Promise<Plant> =>
      await prisma.plant.update({
        where: { id: args.id },
        data: { name: args.name },
      }),
    deletePlant: async (_: any, args: { id: number }): Promise<Plant> =>
      await prisma.plant.delete({ where: { id: args.id } }),

    createOperation: async (
      _: any,
      args: { name: string; plantId: number }
    ): Promise<Operation> =>
      await prisma.operation.create({
        data: { name: args.name, plantId: args.plantId },
      }),
    updateOperation: async (
      _: any,
      args: { id: number; name: string }
    ): Promise<Operation> =>
      await prisma.operation.update({
        where: { id: args.id },
        data: { name: args.name },
      }),
    deleteOperation: async (_: any, args: { id: number }): Promise<Operation> =>
      await prisma.operation.delete({ where: { id: args.id } }),

    createVolumeRange: async (
      _: any,
      args: { name: string; order: number }
    ): Promise<VolumeRange> =>
      await prisma.volumeRange.create({
        data: { name: args.name, order: args.order },
      }),
    updateVolumeRange: async (
      _: any,
      args: { id: number; name: string; order: number }
    ): Promise<VolumeRange> =>
      await prisma.volumeRange.update({
        where: { id: args.id },
        data: { name: args.name, order: args.order },
      }),
    deleteVolumeRange: async (
      _: any,
      args: { id: number }
    ): Promise<VolumeRange> =>
      await prisma.volumeRange.delete({ where: { id: args.id } }),

    createIndirectCost: async (
      _: any,
      args: { cost: number; operationId: number; volumeRangeId: number }
    ): Promise<IndirectCost> =>
      await prisma.indirectCost.create({
        data: {
          cost: args.cost,
          operationId: args.operationId,
          volumeRangeId: args.volumeRangeId,
        },
      }),
    updateIndirectCost: async (
      _: any,
      args: { id: number; cost: number }
    ): Promise<IndirectCost> =>
      await prisma.indirectCost.update({
        where: { id: args.id },
        data: { cost: args.cost },
      }),
    deleteIndirectCost: async (
      _: any,
      args: { id: number }
    ): Promise<IndirectCost> =>
      await prisma.indirectCost.delete({ where: { id: args.id } }),
  },

  Plant: {
    operations: async (parent: Plant): Promise<Operation[]> =>
      await prisma.operation.findMany({ where: { plantId: parent.id } }),
  },

  Operation: {
    plant: async (parent: Operation): Promise<Plant | null> =>
      await prisma.plant.findUnique({ where: { id: parent.plantId } }),
    costs: async (parent: Operation): Promise<IndirectCost[]> =>
      await prisma.indirectCost.findMany({ where: { operationId: parent.id } }),
  },

  VolumeRange: {
    costs: async (parent: VolumeRange): Promise<IndirectCost[]> =>
      await prisma.indirectCost.findMany({
        where: { volumeRangeId: parent.id },
      }),
  },

  IndirectCost: {
    operation: async (parent: IndirectCost): Promise<Operation | null> =>
      await prisma.operation.findUnique({ where: { id: parent.operationId } }),
    volumeRange: async (parent: IndirectCost): Promise<VolumeRange | null> =>
      await prisma.volumeRange.findUnique({
        where: { id: parent.volumeRangeId },
      }),
  },
};

