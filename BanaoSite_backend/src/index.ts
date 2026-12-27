import "dotenv/config";
import path from "node:path";
import express from "express";
import { createApp } from "./app.js";
import { store } from "./db/store.js";

const PORT = Number(process.env.PORT || 4000);
const app = createApp();

app.use("/uploads", express.static(path.resolve(process.cwd(), "uploads")));

async function start() {
  const mode = await store.ensureInitialized();
  app.listen(PORT, () => {
    console.log(
      `BanaoSite backend listening on http://localhost:${PORT} (storage: ${mode})`,
    );
  });
}

start();
