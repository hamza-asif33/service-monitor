// prisma/seed.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";
import { calculateStatus } from "../lib/status";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

const services = [
  { name: "Auth API", latencyMs: 42 },
  { name: "Payment Worker", latencyMs: 310 },
  { name: "Notification Queue", latencyMs: 18 },
  { name: "Search Service", latencyMs: 120 },
  { name: "Email Gateway", latencyMs: 650 },
  { name: "Report Generator", latencyMs: 210 },
];

async function main() {
  for (const s of services) {
    await prisma.service.upsert({
      where: { name: s.name },
      update: {},
      create: { ...s, status: calculateStatus(s.latencyMs) },
    });
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });