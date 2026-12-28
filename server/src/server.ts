import express from "express";
import cors from "cors";
import db from "./database/database.js";
import transactionsRouter from "./routes/transactions.ts";
import categoriesRouter from "./routes/categories.ts";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/transactions", transactionsRouter);
app.use("/api/categories", categoriesRouter);

app.get("/api/test", (_req, res) => {
  const result = db.prepare("SELECT 1 AS connected").get() as {
    connected: number;
  };

  res.json({
    message: "Server and database working!",
    database: result.connected === 1,
  });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
