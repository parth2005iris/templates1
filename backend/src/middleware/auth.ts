// src/middleware/auth.ts
// Validates Bearer token on protected routes

import { Request, Response, NextFunction } from "express";

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;

  if (!header || !header.startsWith("Bearer ")) {
    return res.status(401).json({ error: "Missing or invalid Authorization header" });
  }

  const token = header.slice(7);

  // TODO: replace with real JWT/session validation
  if (!token) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  // Attach token to request for downstream use
  (req as any).token = token;
  next();
}
