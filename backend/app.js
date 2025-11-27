// index.js (or server.js)

// 1. Load environment variables from .env file
import('dotenv/config');

import express from 'express'
import    { PrismaClient } from  '@prisma/client';
import {  connectDB, disconnectDB } from "./config/db.config.js";


// 2. Initialize the Prisma Client
const prisma = new PrismaClient();
const app = express();
const port = 3000;

app.use(express.json()); // Middleware to parse JSON body

// -// app.js or server.js


// Connect to DB before starting the server
async function startServer() {
  await connectDB();

  app.listen(port, () => {
    console.log("Server running on http://localhost:3000");
  });
}

// Gracefully disconnect on app exit
process.on("SIGINT", async () => {
  await disconnectDB();
  process.exit();
});

startServer();
