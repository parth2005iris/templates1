// src/routes/projects.ts
// GET /projects, POST /projects, GET /projects/:id, PATCH /projects/:id, DELETE /projects/:id

import { Router, Request, Response } from "express";
import prisma from "../db/client";

const router = Router();

// List all projects
router.get("/", async (_req: Request, res: Response) => {
  const projects = await prisma.project.findMany({
    include: { members: true },
    orderBy: { createdAt: "desc" },
  });
  res.json(projects);
});

// Create a project
router.post("/", async (req: Request, res: Response) => {
  const { name } = req.body;

  if (!name) {
    return res.status(400).json({ error: "name is required" });
  }

  const project = await prisma.project.create({ data: { name } });
  res.status(201).json(project);
});

// Get one project
router.get("/:id", async (req: Request, res: Response) => {
  const project = await prisma.project.findUnique({
    where: { id: req.params.id },
    include: { tasks: true, members: { include: { user: true } } },
  });

  if (!project) return res.status(404).json({ error: "Project not found" });
  res.json(project);
});

// Update a project
router.patch("/:id", async (req: Request, res: Response) => {
  const { name } = req.body;

  const project = await prisma.project.update({
    where: { id: req.params.id },
    data: { name },
  });

  res.json(project);
});

// Delete a project
router.delete("/:id", async (req: Request, res: Response) => {
  await prisma.project.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

export default router;
