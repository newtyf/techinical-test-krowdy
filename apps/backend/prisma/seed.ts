import { prisma } from "../src/config/db";

async function seed() {
  // Create Plants
  const plant1 = await prisma.plant.create({
    data: { name: "Plant A" },
  });

  const plant2 = await prisma.plant.create({
    data: { name: "Plant B" },
  });

  // Create volume ranges
  const volumeRanges = await prisma.volumeRange.createMany({
    data: [
      { name: "300kg", order: 1 },
      { name: "500kg", order: 2 },
      { name: "1T", order: 3 },
      { name: "3T", order: 4 },
      { name: "5T", order: 5 },
      { name: "10T", order: 6 },
      { name: "20T", order: 7 },
      { name: "30T", order: 8 },
    ],
    skipDuplicates: true,
  });

  const allRanges = await prisma.volumeRange.findMany();

  // Create operations and costs
  const operation1 = await prisma.operation.create({
    data: {
      name: "Printing",
      plantId: plant1.id,
      costs: {
        create: allRanges.map((range) => ({
          cost: Math.random() * 100, // ejemplo de costo aleatorio
          volumeRangeId: range.id,
        })),
      },
    },
  });

  const operation2 = await prisma.operation.create({
    data: {
      name: "Laminating",
      plantId: plant1.id,
      costs: {
        create: allRanges.map((range) => ({
          cost: Math.random() * 50,
          volumeRangeId: range.id,
        })),
      },
    },
  });

  const operation3 = await prisma.operation.create({
    data: {
      name: "Packaging",
      plantId: plant2.id,
      costs: {
        create: allRanges.map((range) => ({
          cost: Math.random() * 70,
          volumeRangeId: range.id,
        })),
      },
    },
  });

  console.log("Seed finished");
}

seed()
  .catch((e) => {
    console.error(e);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
