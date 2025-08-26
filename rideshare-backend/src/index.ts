import "reflect-metadata";
import express from "express";
import { AppDataSource } from "./../ormconfig";
import router from "./routes/index";
// import userRoutes from "./routes/user.routes";

const app = express();
app.use(express.json());

// Routes
app.use("/api", router);

// app.use("/api", routes);

AppDataSource.initialize()
  .then(() => {
    console.log("✅ Database connected");
    app.listen(4000, () =>
      console.log("🚖 Server running on http://localhost:4000")
    );
  })
  .catch((err) => console.error("❌ DB connection error:", err));
