import express from "express";
import { loadConfig } from "./config.js";

const config = loadConfig();
const app = express();

app.get("/healthz", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(config.port, () => {
  console.log(`tarnwick-gateway listening on http://localhost:${config.port}`);
});
