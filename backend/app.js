// index.js (or server.js)

// 1. Load environment variables from .env file
import('dotenv/config');
import cors from 'cors'
import helmet from 'helmet'
import rateLimit from 'express-rate-limit';
import express from 'express'
import    { PrismaClient } from  '@prisma/client';
import {  connectDB, disconnectDB } from "./config/db.config.js";

import router from './src/index.js';
// 2. Initialize the Prisma Client
const prisma = new PrismaClient();
const app = express();
const port = 3000;

app.use(express.json()); 
app.use(cors())
app.use(helmet(
  {
    contentSecurityPolicy: false,
  }
))

const Limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Only 5 attempts per IP per 15 minutes
  message: "Too many  attempts to get resource. Please try again after 15 minutes."
});

app.use('/api', Limiter ,router)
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
