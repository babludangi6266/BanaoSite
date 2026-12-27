import { Router } from "express";
import { store } from "../db/store.js";

const router = Router();

router.get("/", async (req, res) => {
  const category =
    typeof req.query.category === "string" ? req.query.category : undefined;
  const templates = await store.listTemplates(category);
  res.json({ templates });
});

router.get("/:id", async (req, res) => {
  const template = await store.getTemplate(req.params.id);
  if (!template) {
    res.status(404).json({ error: "Template not found" });
    return;
  }
  res.json({ template });
});

export default router;
