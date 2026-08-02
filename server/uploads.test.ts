import { describe, expect, it } from "vitest";
import { sanitizeUploadFilename } from "./_core/uploads";

describe("upload filename sanitization", () => {
  it("removes path traversal and unsafe characters", () => {
    expect(sanitizeUploadFilename("../../report<script>.pdf")).toBe("report_script_.pdf");
    expect(sanitizeUploadFilename("..\\..\\invoice?.xlsx")).toBe("invoice_.xlsx");
  });

  it("preserves readable Chinese filenames", () => {
    expect(sanitizeUploadFilename("会议录音 01.mp3")).toBe("会议录音 01.mp3");
  });

  it("uses a fallback for empty filenames", () => {
    expect(sanitizeUploadFilename("\u0000\u0001")).toBe("file");
  });
});
