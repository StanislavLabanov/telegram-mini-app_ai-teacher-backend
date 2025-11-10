import express from "express";
import { errorHandler } from "./app/middlewares/error-handler";
import testRoutes from "./app/routes/tests.routes";

export function createServer() {
  const app = express();
  app.use(express.json());
  app.get("/health", (_req, res) => res.json({ ok: true }));
  app.use("/api", testRoutes);
  app.use(errorHandler);

  return app;
}
