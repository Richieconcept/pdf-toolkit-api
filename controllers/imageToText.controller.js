import fs from "fs/promises";
import { extractTextFromImage } from "../services/imgToText.service.js";

export const imageToTextController = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "No image uploaded" });
    }

    const imagePath = req.file.path;
    const lang = req.query.lang || "eng"; // ✅ Default to English
    console.log(`🖼 Processing image: ${imagePath} (lang: ${lang})`);

    // Run OCR
    const text = await extractTextFromImage(imagePath, lang);

    // Cleanup both original and processed files
    const processedPath = `${imagePath}-clean.png`;
    await Promise.all([
      fs.unlink(imagePath).catch(() => {}),
      fs.unlink(processedPath).catch(() => {})
    ]);

    return res.status(200).json({
      success: true,
      message: "Text extracted successfully",
      data: { text, lang },
    });
  } catch (error) {
    console.error("❌ OCR Controller Error:", error);
    return res.status(500).json({
      success: false,
      message: "Error extracting text from image",
    });
  }
};
