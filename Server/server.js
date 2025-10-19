import express from "express";
import dotenv from "dotenv";
import db from "./mongoConnection.js";
import router from "./routes/router.js";
import cookieParser from "cookie-parser";
import cors from "cors";
import geminiRouter from "./routes/geminiRouter.js";

dotenv.config();

const corsDetail = {
  origin: "http://localhost:5173",
  credentials: true,
};

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(cors(corsDetail));

app.use("/api/v1/user", router);
app.use("/api/v1/gemini", geminiRouter);

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// Optional: Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: "Something broke!" });
});

const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
