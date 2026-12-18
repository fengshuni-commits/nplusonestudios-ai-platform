import sharp from "sharp";

/** Bake EXIF orientation into pixels before stripping metadata or measuring size. */
export async function normalizeImageOrientation(buffer: Buffer): Promise<Buffer> {
  return sharp(buffer).autoOrient().png().toBuffer();
}

/** Gemini receives upright pixels, not JPEG pixels that rely on an EXIF tag. */
export async function prepareGeminiReferenceImage(
  buffer: Buffer
): Promise<{ data: string; mimeType: string }> {
  const compressed = await sharp(buffer)
    .autoOrient()
    .resize(1024, 1024, { fit: "inside", withoutEnlargement: true })
    .jpeg({ quality: 85 })
    .toBuffer();
  return { data: compressed.toString("base64"), mimeType: "image/jpeg" };
}
