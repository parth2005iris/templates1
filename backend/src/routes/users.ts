// src/routes/users.ts
// GET /users, POST /users, GET /users/:id

import { Router, Request, Response } from "express";
import prisma from "../db/client";

const router = Router();

// List all users
router.get("/", async (_req: Request, res: Response) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, createdAt: true },
    orderBy: { name: "asc" },
  });
  res.json(users);
});

// Create a user
router.post("/", async (req: Request, res: Response) => {
  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({ error: "name and email are required" });
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    return res.status(409).json({ error: "Email already in use" });
  }

  const user = await prisma.user.create({
    data: { name, email },
    select: { id: true, name: true, email: true, createdAt: true },
  });

  res.status(201).json(user);
});

// Get one user with their assigned tasks
router.get("/:id", async (req: Request, res: Response) => {
  const user = await prisma.user.findUnique({
    where: { id: req.params.id },
    include: { tasks: { include: { project: true } } },
  });

  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
});

export default router;
