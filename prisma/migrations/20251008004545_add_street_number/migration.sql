/*
  Warnings:

  - Added the required column `street_number` to the `properties` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "properties" ADD COLUMN     "street_number" TEXT NOT NULL,
ALTER COLUMN "status" SET DEFAULT true;
