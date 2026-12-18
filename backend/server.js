require("dotenv").config({ quiet: true });
const express = require("express");
const cors = require("cors");
const { rateLimit } = require("express-rate-limit");
const app = express();
app.disable("x-powered-by");
const origin = process.env.CLIENT_ORIGIN || "http://localhost:3000";
app.use((req, res, next) => {
  if (req.headers.origin && req.headers.origin !== origin) return res.sendStatus(403);
  next();
});
app.use(cors({ origin }));
app.use("/api/orders", rateLimit({
  windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: true, legacyHeaders: false,
}));
app.use(express.json({ limit: "16kb" }));
app.use("/api/orders", require("./routes/orderConfirmationRoute"));
app.get("/", (req, res) => res.json({ status: "Backend is running" }));
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  res.status(err.status === 413 ? 413 : 400).json({ error: "Invalid request." });
});

module.exports = app;
if (require.main === module) app.listen(process.env.PORT || 5000);
