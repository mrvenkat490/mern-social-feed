import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import cookieParser from "cookie-parser";

// Import routes
import authRoutes from "./routes/auth.js";

dotenv.config();
const app = express();

// Middlewares
app.use(express.json());
app.use(cookieParser());

// ✅ CORS configuration to allow cookies from frontend
app.use(
  cors({
    origin: "http://localhost:5173", // frontend URL
    credentials: true, // allow sending cookies
  })
);

// Routes
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`✅ Server running on http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.error(err));
