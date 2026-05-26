import { loadEnvFile } from "node:process";
import { PrismaNeon } from "@prisma/adapter-neon";
import { PrismaClient } from "@prisma/client";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

loadEnvFile(".env");

neonConfig.webSocketConstructor = ws;

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("DATABASE_URL is not configured.");
}

const prisma = new PrismaClient({ adapter: new PrismaNeon({ connectionString }) });

async function main() {
  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "User" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "clerkId" TEXT NOT NULL UNIQUE,
      "email" TEXT NOT NULL,
      "name" TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "College" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "name" TEXT NOT NULL,
      "slug" TEXT NOT NULL UNIQUE,
      "location" TEXT NOT NULL,
      "fees" INTEGER NOT NULL,
      "rating" DOUBLE PRECISION NOT NULL,
      "placements" TEXT NOT NULL,
      "description" TEXT NOT NULL,
      "imageUrl" TEXT,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await prisma.$executeRawUnsafe(`
    CREATE TABLE IF NOT EXISTS "SavedCollege" (
      "id" TEXT NOT NULL PRIMARY KEY,
      "userId" TEXT NOT NULL,
      "collegeId" TEXT NOT NULL,
      "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "SavedCollege_userId_fkey"
        FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE,
      CONSTRAINT "SavedCollege_collegeId_fkey"
        FOREIGN KEY ("collegeId") REFERENCES "College"("id") ON DELETE CASCADE ON UPDATE CASCADE
    );
  `);

  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "User_email_idx" ON "User"("email");`);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "College_location_idx" ON "College"("location");`);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "College_fees_idx" ON "College"("fees");`);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "College_rating_idx" ON "College"("rating");`);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "College_name_idx" ON "College"("name");`);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "SavedCollege_userId_idx" ON "SavedCollege"("userId");`);
  await prisma.$executeRawUnsafe(`CREATE INDEX IF NOT EXISTS "SavedCollege_collegeId_idx" ON "SavedCollege"("collegeId");`);
  await prisma.$executeRawUnsafe(`
    CREATE UNIQUE INDEX IF NOT EXISTS "SavedCollege_userId_collegeId_key"
    ON "SavedCollege"("userId", "collegeId");
  `);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error("Database setup failed", error);
    await prisma.$disconnect();
    process.exit(1);
  });
