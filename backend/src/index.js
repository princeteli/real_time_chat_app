// import dependencies
import express from "express";
import cors from "cors";
import "dotenv/config";

// import Clerk middleware
import { clerkMiddleware } from "@clerk/express";

// Database connection
import { connectDB } from "./lib/db.js";

// app initialization
const app = express();

// process.env.NODE_ENV = "development";
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL;


// Middleware calls
app.use(express.json());
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  }),
);
app.use(clerkMiddleware());




// server listening
app.listen(PORT, () => {
  connectDB();
  console.log(
    `Server is running on port ${PORT} and located at http://localhost:${PORT}`,
  );
});
