import { Router } from "express";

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