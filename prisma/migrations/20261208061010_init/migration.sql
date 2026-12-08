-- CreateEnum
CREATE TYPE "ServiceStatus" AS ENUM ('HEALTHY', 'DEGRADED', 'DOWN');

-- CreateTable
CREATE TABLE "Service" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "status" "ServiceStatus" NOT NULL,
    "latencyMs" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Service_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Service_name_key" ON "Service"("name");

-- Case-insensitive uniqueness: "Auth API", "auth api" and " AUTH API " are the same name
CREATE UNIQUE INDEX "Service_name_ci_key" ON "Service" (lower(btrim("name")));

-- Latency can never be negative
ALTER TABLE "Service" ADD CONSTRAINT "Service_latencyMs_nonnegative" CHECK ("latencyMs" >= 0);
