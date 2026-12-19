import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { ZodError } from "zod";
export function notFoundHandler(req: Request, res: Response) { res.status(404).json({ error: "Route not found", message: `${req.method} ${req.originalUrl} does not exist` }); }
export function errorHandler(error: unknown, _req: Request, res: Response, _next: NextFunction) {
 if (error instanceof ZodError) return res.status(400).json({ error: "Validation failed", details: error.issues.map(i => ({ field: i.path.join("."), message: i.message })) });
 if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") return res.status(404).json({ error: "Transaction not found" });
 console.error(error); return res.status(500).json({ error: "Internal server error" });
}