// src/routes/tasks.ts
// GET /tasks, POST /tasks, GET /tasks/:id, PATCH /tasks/:id, DELETE /tasks/:id

import { Router, Request, Response } from "express";
import prisma from "../db/client";

const router = Router();

// List tasks (optionally filter by projectId or assigneeId)
router.get("/", async (req: Request, res: Response) => {
  const { projectId, assigneeId } = req.query;

  const tasks = await prisma.task.findMany({
    where: {
      ...(projectId ? { projectId: String(projectId) } : {}),
      ...(assigneeId ? { assigneeId: String(assigneeId) } : {}),
    },
    include: { assignee: true },
    orderBy: { createdAt: "desc" },
  });

  res.json(tasks);
});

// Create a task
router.post("/", async (req: Request, res: Response) => {
  const { title, projectId, assigneeId, priority, dueDate, description } = req.body;

  if (!title || !projectId) {
    return res.status(400).json({ error: "title and projectId are required" });
  }

  const task = await prisma.task.create({
    data: {
      title,
      projectId,
      assigneeId: assigneeId ?? null,
      priority: priority ?? "medium",
      dueDate: dueDate ? new Date(dueDate) : null,
      description: description ?? null,
    },
    include: { assignee: true },
  });

  res.status(201).json(task);
});

// Get one task
router.get("/:id", async (req: Request, res: Response) => {
  const task = await prisma.task.findUnique({
    where: { id: req.params.id },
    include: { assignee: true, project: true },
  });

  if (!task) return res.status(404).json({ error: "Task not found" });
  res.json(task);
});

// Update a task (status, assignee, priority, etc.)
router.patch("/:id", async (req: Request, res: Response) => {
  const { title, description, status, priority, assigneeId, dueDate } = req.body;

  const task = await prisma.task.update({
    where: { id: req.params.id },
    data: {
      ...(title !== undefined && { title }),
      ...(description !== undefined && { description }),
      ...(status !== undefined && { status }),
      ...(priority !== undefined && { priority }),
      ...(assigneeId !== undefined && { assigneeId }),
      ...(dueDate !== undefined && { dueDate: dueDate ? new Date(dueDate) : null }),
    },
    include: { assignee: true },
  });

  res.json(task);
});

// Delete a task
router.delete("/:id", async (req: Request, res: Response) => {
  await prisma.task.delete({ where: { id: req.params.id } });
  res.status(204).send();
});

export default router;
