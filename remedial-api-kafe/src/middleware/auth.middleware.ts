import type { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthRequest extends Request {
  user?: { id: number; email: string };
}

export function authMiddleware(req: AuthRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header?.startsWith("Bearer ")) {
    res.status(401).json({ success: false, message: "Token tidak ditemukan. Silakan login terlebih dahulu." });
    return;
  }
  try {
    const secret = process.env.JWT_SECRET || "rahasia_kafe_paw_2026";
    req.user = jwt.verify(header.slice(7), secret) as { id: number; email: string };
    next();
  } catch {
    res.status(401).json({ success: false, message: "Token tidak valid atau sudah kedaluwarsa." });
  }
}
