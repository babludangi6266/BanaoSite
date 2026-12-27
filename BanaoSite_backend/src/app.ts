import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { store } from "./db/store.js";
import authRouter from "./routes/auth.js";
import templatesRouter from "./routes/templates.js";
import sitesRouter from "./routes/sites.js";
import enquiriesRouter from "./routes/enquiries.js";
import uploadsRouter from "./routes/uploads.js";
import subscriptionsRouter from "./routes/subscriptions.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: (origin, cb) => {
        const configuredFrontend = process.env.FRONTEND_URL || "http://localhost:3000";
        if (
          !origin ||
          origin === configuredFrontend ||
          /^http:\/\/([a-z0-9-]+\.)?localhost(:\d+)?$/.test(origin) ||
          /^https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev$/.test(origin)
        ) {
          cb(null, true);
          return;
        }
        cb(new Error("Not allowed by CORS"));
      },
      credentials: true,
    }),
  );

  app.use(express.json({ limit: "2mb" }));
  app.use(cookieParser());

  // Ensure DB / seed is initialized lazily (supports both Node & Cloudflare Workers)
  app.use(async (_req, _res, next) => {
    try {
      await store.ensureInitialized();
      next();
    } catch (err) {
      next(err);
    }
  });

  app.get("/", (_req, res) => {
    res.json({
      ok: true,
      service: "banaosite-backend",
      health: "/api/health",
    });
  });

  app.get("/api/health", (_req, res) => {
    res.json({
      ok: true,
      service: "banaosite-backend",
      storage: store.getMode(),
      timestamp: new Date().toISOString(),
    });
  });

  app.use("/api/auth", authRouter);
  app.use("/api/templates", templatesRouter);
  app.use("/api/sites", sitesRouter);
  app.use("/api/enquiries", enquiriesRouter);
  app.use("/api/uploads", uploadsRouter);
  app.use("/api/subscriptions", subscriptionsRouter);

  app.use(
    (
      err: Error,
      _req: express.Request,
      res: express.Response,
      _next: express.NextFunction,
    ) => {
      console.error("[server error]", err.message);
      res.status(400).json({ error: err.message || "Request failed" });
    },
  );

  return app;
}
