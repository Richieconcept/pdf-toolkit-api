import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import imageToTextRoutes from "./routes/imageToText.routes.js";

dotenv.config();
const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Ensure uploads directory exists (important for Render)
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
  console.log("📂 Created uploads directory");
}

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(uploadDir));

// Register your OCR route
app.use("/api/image-to-text", imageToTextRoutes);

app.get("/", (req, res) => res.send("✅ File Tools API is running..."));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
