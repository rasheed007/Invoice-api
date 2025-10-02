import express from "express";
import cors from "cors";
import morgan from "morgan";

import "dotenv/config";
import healthRouter from "./routes/health.route.js";
import invoiceRoutes from "./routes/invoice.routes.js"
import errorHandler from "./middleware/errorHandler.js";

const app = express();

//Global middleware
app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

//Routes
app.use("/api/health", healthRouter);
app.use("/api/invoices", invoiceRoutes)

//404 handler handler (for unknown routes)
app.use((req, res, next) => {
  res.status(404).json({ success: false, messsage: "Route not found" });
});

//centralized error Handler
app.use(errorHandler);

export default app;
