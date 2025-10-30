import express from "express";
import multer from "multer";
import path from "path";
import { imageToTextController } from "../controllers/imageToText.controller.js";

const router = express.Router();

// Multer setup for image uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, `${Date.now()}-${file.originalname}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // ✅ 10 MB upload limit
  fileFilter: (req, file, cb) => {
    const filetypes = /jpeg|jpg|png/;
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = filetypes.test(file.mimetype);
    if (extname && mimetype) return cb(null, true);
    cb(new Error("Only image files (jpeg, jpg, png) are allowed!"));
  },
});

// ✅ POST /api/image-to-text?lang=eng+fra
router.post("/", upload.single("image"), imageToTextController);

export default router;
