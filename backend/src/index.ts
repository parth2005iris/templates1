// src/index.ts
// Flowdesk API — entry point

import express from "express";
import cors from "cors";
import { requireAuth } from "./middleware/auth";
import projectRoutes from "./routes/projects";
import taskRoutes from "./routes/tasks";
import userRoutes from "./routes/users";

const app = express();
const PORT = process.env.PORT ?? 3000;

app.use(cors());
app.use(express.json());

// Health check (no auth)
app.get("/health", (_req, res) => res.json({ status: "ok" }));

// Protected API routes
app.use("/api/v1/projects", requireAuth, projectRoutes);
app.use("/api/v1/tasks",    requireAuth, taskRoutes);
app.use("/api/v1/users",    requireAuth, userRoutes);

// 404 fallback
app.use((_req, res) => res.status(404).json({ error: "Not found" }));

app.listen(PORT, () => {
  console.log(`Flowdesk API running on http://localhost:${PORT}`);
});
