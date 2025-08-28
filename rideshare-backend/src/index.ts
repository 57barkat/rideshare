import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./../ormconfig";
import router from "./routes/index";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

// ✅ Fix CORS for cookies + credentials
app.use(
  cors({
    origin: "http://localhost:5173", // your frontend URL
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/api", router);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected");
    app.listen(4000, () =>
      console.log("🚖 Server running on http://localhost:4000")
    );
  })
  .catch((err) => console.error("❌ DB connection error:", err));
