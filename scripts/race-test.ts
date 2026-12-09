// scripts/race-test.ts
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Prisma, PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL is not set");

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString }),
});

// Three spellings of the same name, sent at the same time
const names = ["Race Test Service", "  race test SERVICE  ", "RACE TEST service"];

async function cleanup() {
  await prisma.service.deleteMany({
    where: { name: { contains: "race test service", mode: "insensitive" } },
  });
}

async function main() {
  await cleanup();

  const results = await Promise.allSettled(
    names.map((name) =>
      prisma.service.create({
        data: { name, latencyMs: 10, status: "HEALTHY" },
      })
    )
  );

  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(`#${i + 1} created  "${names[i]}"`);
    } else {
      const code =
        r.reason instanceof Prisma.PrismaClientKnownRequestError
          ? r.reason.code
          : "unknown";
      console.log(`#${i + 1} rejected "${names[i]}" (code: ${code})`);
    }
  });

  const created = results.filter((r) => r.status === "fulfilled").length;
  const conflicts = results.filter(
    (r) =>
      r.status === "rejected" &&
      r.reason instanceof Prisma.PrismaClientKnownRequestError &&
      r.reason.code === "P2002"
  ).length;

  const rows = await prisma.service.count({
    where: { name: { contains: "race test service", mode: "insensitive" } },
  });

  console.log(
    `\nCreated: ${created}, conflicts (P2002): ${conflicts}, rows in table: ${rows}`
  );
  console.log(
    created === 1 && rows === 1
      ? "PASS: only one record exists."
      : "FAIL: check the unique index."
  );

  await cleanup();
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });