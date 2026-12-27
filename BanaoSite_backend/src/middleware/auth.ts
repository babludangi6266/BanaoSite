import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import type { UserRecord } from "../types.js";
import { store } from "../db/store.js";

export interface AuthenticatedRequest extends Request {
  user?: UserRecord;
}

function getJwtSecret(): string {
  return (
    process.env.JWT_SECRET || "banaosite-local-dev-secret-change-in-production"
  );
}

export function signAuthToken(userId: string): string {
  return jwt.sign({ sub: userId }, getJwtSecret(), { expiresIn: "14d" });
}

export function extractToken(req: Request): string | null {
  const authHeader = req.headers.authorization;
  if (authHeader?.startsWith("Bearer ")) {
    return authHeader.slice(7).trim();
  }
  const cookieToken = req.cookies?.banaosite_token;
  if (typeof cookieToken === "string" && cookieToken.length > 0) {
    return cookieToken;
  }
  return null;
}

export async function requireAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): Promise<void> {
  const token = extractToken(req);
  if (!token) {
    res.status(401).json({ error: "Authentication required" });
    return;
  }

  try {
    const payload = jwt.verify(token, getJwtSecret()) as { sub?: string };
    if (!payload.sub) {
      res.status(401).json({ error: "Invalid token" });
      return;
    }
    const user = await store.findUserById(payload.sub);
    if (!user) {
      res.status(401).json({ error: "User not found" });
      return;
    }
    req.user = user;
    next();
  } catch {
    res.status(401).json({ error: "Session expired, please sign in again" });
  }
}
