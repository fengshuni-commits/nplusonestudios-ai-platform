import { mkdirSync } from "node:fs";
import { unlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { randomUUID } from "node:crypto";
import multer from "multer";

const TEMP_UPLOAD_DIR = path.join(tmpdir(), "nplus1-platform-uploads");
mkdirSync(TEMP_UPLOAD_DIR, { recursive: true, mode: 0o700 });

export function sanitizeUploadFilename(fileName: string): string {
  const baseName = fileName.replace(/\\/g, "/").split("/").pop() || "file";
  const sanitized = baseName
    .replace(/[\u0000-\u001f\u007f]/g, "")
    .replace(/[<>:"/\\|?*]/g, "_")
    .trim()
    .slice(0, 120);
  return sanitized || "file";
}

export function createDiskUpload(maxFileSize: number) {
  return multer({
    storage: multer.diskStorage({
      destination: TEMP_UPLOAD_DIR,
      filename: (_req, _file, callback) => callback(null, randomUUID()),
    }),
    limits: { fileSize: maxFileSize, files: 1 },
  });
}

export async function removeTemporaryUpload(filePath?: string): Promise<void> {
  if (!filePath || path.dirname(filePath) !== TEMP_UPLOAD_DIR) return;
  await unlink(filePath).catch(() => undefined);
}
