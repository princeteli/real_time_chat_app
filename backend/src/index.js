import express from "express";
import cors from "cors";
import "dotenv/config";

import { clerkMiddleware } from "@clerk/express";

import { connectDB } from "./lib/db.js";

const app = express();

// e
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL;


// Middleware
app.use(express.json());
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  }),
);
app.use(clerkMiddleware());



app.listen(PORT, () => {
  connectDB();
  console.log(
    `Server is running on port ${PORT} and located at http://localhost:${PORT}`,
  );
});
