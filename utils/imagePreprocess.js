import sharp from "sharp";

/**
 * Optimized for flyers, posters, banners, and colorful text.
 * Enhances edge contrast for better OCR accuracy.
 */
export const preprocessImage = async (inputPath) => {
  const processedPath = `${inputPath}-clean.png`;
  console.log("⚙️ Preprocessing (flyer-optimized)...");

  await sharp(inputPath)
    .resize({ width: 1300 })
    .grayscale()
    .modulate({ brightness: 1.1 })
    .linear(1.5, -30)
    .threshold(170)
    .sharpen(1.2)
    .median(1)
    .toFile(processedPath);

  console.log("✅ Flyer preprocessing done:", processedPath);
  return processedPath;
};
