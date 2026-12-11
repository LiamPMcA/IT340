import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import plantRoutes from "./routes/plants.js";

dotenv.config();
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ status: "ok" }));
app.use("/api/plants", plantRoutes);

// Consistent JSON error response for unexpected server errors.
app.use((err, _req, res, _next) => {
  console.error(err);
  const isInvalidInput = err.name === "ValidationError" || err.name === "CastError";
  res.status(isInvalidInput ? 400 : 500).json({
    message: isInvalidInput ? err.message : "Something went wrong on the server."
  });
});

const PORT = process.env.PORT || 5000;
const start = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/native_plant_explorer");
    app.listen(PORT, () => console.log(`API listening on http://localhost:${PORT}`));
  } catch (error) {
    console.error("Could not connect to MongoDB:", error.message);
    process.exit(1);
  }
};
start();
