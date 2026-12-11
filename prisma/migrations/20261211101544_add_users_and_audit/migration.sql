
-- CreateEnum
CREATE TYPE "Role" AS ENUM ('ADMIN', 'OPERATOR', 'VIEWER');

-- CreateEnum
CREATE TYPE "AuditAction" AS ENUM ('CREATE', 'UPDATE', 'DELETE');

-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL,
    "email" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "role" "Role" NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "AuditLog" (
    "id" TEXT NOT NULL,
    "action" "AuditAction" NOT NULL,
    "serviceId" TEXT NOT NULL,
    "serviceName" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AuditLog_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- Insert Legacy Owner
INSERT INTO "User"
    ("id", "email", "name", "passwordHash", "role", "updatedAt")
VALUES
    (
        'legacy-owner',
        'legacy@service-monitor.local',
        'Legacy Owner',
        '!',
        'VIEWER',
        CURRENT_TIMESTAMP
    );

-- Add createdById as nullable first
ALTER TABLE "Service"
ADD COLUMN "createdById" TEXT;

-- Assign Legacy Owner to all existing services
UPDATE "Service"
SET "createdById" = 'legacy-owner'
WHERE "createdById" IS NULL;

-- Make createdById required
ALTER TABLE "Service"
ALTER COLUMN "createdById" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Service"
ADD CONSTRAINT "Service_createdById_fkey"
FOREIGN KEY ("createdById")
REFERENCES "User"("id")
ON DELETE RESTRICT
ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "AuditLog"
ADD CONSTRAINT "AuditLog_userId_fkey"
FOREIGN KEY ("userId")
REFERENCES "User"("id")
ON DELETE RESTRICT
ON UPDATE CASCADE;
