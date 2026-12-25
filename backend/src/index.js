// import dependencies
import express from "express";
import cors from "cors";
import "dotenv/config";
import fs from "fs";
import path from "path";

// import Clerk middleware
import { clerkMiddleware } from "@clerk/express";

// Database connection
import { connectDB } from "./lib/db.js";
import job from "./lib/cron.js";
import clerkWebhook from "./webhooks/clerk.webhook.js"
import authRoutes  from "./routes/auth.routes.js";
import messageRoutes  from "./routes/message.routes.js";
import { server , app} from "./lib/socket.js";

// app initialization


// process.env.NODE_ENV = "development";
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL;

const publicDir = path.join(process.cwd(), "public");


// it's important that you don't parse the webhook event data, it should be in the raw format
app.use("/api/webhooks/clerk", express.raw({ type: "application/json" }), clerkWebhook);

// Middleware calls
app.use(express.json());
app.use(
  cors({
    origin: FRONTEND_URL,
    credentials: true,
  }),
);
app.use(clerkMiddleware());

// server rest api routes
app.get("/health", (req, res) => {
  res.status(200).json({ ok: true });
});


app.use("/api/auth",authRoutes)
app.use("/api/messages",messageRoutes)

// if the public directory exists, serve the static files
// this is for the production build
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir));

  app.get("/{any}", (req, res, next) => {
    res.sendFile(path.join(publicDir, "index.html"), (err) => next(err));
  });
}

// server listening
server.listen(PORT, () => {
  connectDB();
  console.log(
    `Server is running on port ${PORT} and located at http://localhost:${PORT}`,
  );

  if (process.env.NODE_ENV === "production") job.start();
});
