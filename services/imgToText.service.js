import { preprocessImage } from "../utils/imagePreprocess.js";
import Tesseract from "tesseract.js";

/**
 * Extracts structured text from an image with layout order preserved.
 */
export const extractTextFromImage = async (imagePath, lang = "eng") => {
  try {
    console.log("⚙️ Preprocessing image...");
    const cleanPath = await preprocessImage(imagePath);

    console.log(`🧠 Running OCR (${lang}) with layout detection...`);
    const result = await Tesseract.recognize(cleanPath, lang, {
      logger: (m) => {
        if (m.status === "recognizing text") {
          console.log(`🔍 Progress: ${(m.progress * 100).toFixed(1)}%`);
        }
      },
      tessedit_pageseg_mode: Tesseract.PSM.AUTO,
      preserve_interword_spaces: 1,
    });

    const lines =
      result?.data?.lines ??
      result?.data?.paragraphs ??
      result?.data?.words ??
      [];

    if (!Array.isArray(lines) || lines.length === 0) {
      console.warn("⚠️ No line data found — using plain text fallback.");
      return result?.data?.text?.trim() || "";
    }

    const orderedLines = lines
      .sort((a, b) => (a?.bbox?.y0 || 0) - (b?.bbox?.y0 || 0))
      .map((line) => line.text?.trim())
      .filter(Boolean);

    const structuredText = orderedLines.join("\n");

    console.log("✅ Structured OCR complete");
    return structuredText;
  } catch (error) {
    console.error("❌ OCR Error:", error);
    throw new Error("Failed to extract structured text from image.");
  }
};
