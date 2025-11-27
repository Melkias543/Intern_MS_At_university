// db.js
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function connectDB() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully!");
  } catch (err) {
    console.error(" Failed to connect to the database!");
    console.error("Error details:", err.message);

    // Optional: give more user-friendly error
    if (err.code === 'ECONNREFUSED') {
      console.error("It looks like PostgreSQL is not running or not reachable.");
    }

    process.exit(1); // Stop app if DB is not running
  }
}

async function disconnectDB() {
  await prisma.$disconnect();
  console.log("Database disconnected.");
}

export { prisma, connectDB, disconnectDB };

