-- CreateTable
CREATE TABLE "public"."Plant" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,

    CONSTRAINT "Plant_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."Operation" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "plantId" INTEGER NOT NULL,

    CONSTRAINT "Operation_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."VolumeRange" (
    "id" SERIAL NOT NULL,
    "name" TEXT NOT NULL,
    "order" INTEGER NOT NULL,

    CONSTRAINT "VolumeRange_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."IndirectCost" (
    "id" SERIAL NOT NULL,
    "cost" DOUBLE PRECISION NOT NULL,
    "operationId" INTEGER NOT NULL,
    "volumeRangeId" INTEGER NOT NULL,

    CONSTRAINT "IndirectCost_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "public"."Operation" ADD CONSTRAINT "Operation_plantId_fkey" FOREIGN KEY ("plantId") REFERENCES "public"."Plant"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."IndirectCost" ADD CONSTRAINT "IndirectCost_operationId_fkey" FOREIGN KEY ("operationId") REFERENCES "public"."Operation"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."IndirectCost" ADD CONSTRAINT "IndirectCost_volumeRangeId_fkey" FOREIGN KEY ("volumeRangeId") REFERENCES "public"."VolumeRange"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
