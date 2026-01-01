-- AlterTable
ALTER TABLE "Gem" ADD COLUMN     "certificateCost" DOUBLE PRECISION,
ADD COLUMN     "certificateImage" TEXT,
ADD COLUMN     "code" TEXT,
ADD COLUMN     "description" TEXT,
ADD COLUMN     "images" TEXT[] DEFAULT ARRAY[]::TEXT[],
ADD COLUMN     "location" TEXT,
ADD COLUMN     "ownership" TEXT NOT NULL DEFAULT 'SELF';
