import express from "express";
import cors from "cors";

const app = express();

const corsOptions = {
  origin: ["https://localhost:5173"],
};

app.use(cors(corsOptions));

app.get("/", (req, res) => {
  res.json({
    data: "hey",
  });
});

app.listen(3000, () => {
  console.log("Server started on port 3000");
});
