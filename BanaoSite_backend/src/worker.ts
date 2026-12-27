import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { createApp } from "./app.js";

let cachedHandler: ReturnType<typeof httpServerHandler> | null = null;

function getHandler() {
  if (!cachedHandler) {
    const app = createApp();
    const server = createServer(app);
    cachedHandler = httpServerHandler(server);
  }
  return cachedHandler;
}

export default {
  async fetch(
    request: Request,
    env: Record<string, unknown>,
    ctx: unknown,
  ): Promise<Response> {
    process.env.CLOUDFLARE_WORKER = "true";
    for (const [key, value] of Object.entries(env)) {
      if (typeof value === "string") {
        process.env[key] = value;
      }
    }
    return getHandler().fetch(request, env, ctx);
  },
};
