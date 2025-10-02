import { Router } from "express";
import { ok } from "../utils/respond.js";
const router = Router();

router.get("/", (req, res) => {
  res.json({
    success: true,
    service: "invoice-api",
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

export default router;
