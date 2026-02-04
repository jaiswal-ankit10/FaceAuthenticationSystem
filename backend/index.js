import express from "express";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
import connectDb from "./config/db.js";

const app = express();
const port = process.env.PORT || 5000;

await connectDb();

//middlewares
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD", "OPTIONS"],
  }),
);
app.use(express.json({ limit: "16kb" }));

//routes
import healthCheckRoute from "./routes/healthCheck.routes.js";
import authRoutes from "./routes/auth.routes.js";
app.use("/api/v1", healthCheckRoute);
app.use("/api/v1/auth", authRoutes);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
