import { afterEach, describe, expect, it, vi } from "vitest";
import sharp from "sharp";
import { normalizeImageOrientation, prepareGeminiReferenceImage } from "./_core/imageOrientation";
import { compositeMaskOnImage, cropToAspectRatio } from "./imageProcessor";

async function reference(orientation: number) {
  // Non-square raw pixels: red on the left, blue on the right.
  const pixels = Buffer.alloc(80 * 40 * 3);
  for (let y = 0; y < 40; y++) for (let x = 0; x < 80; x++) {
    const i = (y * 80 + x) * 3;
    pixels[i] = x < 40 ? 255 : 0;
    pixels[i + 2] = x < 40 ? 0 : 255;
  }
  return sharp(pixels, { raw: { width: 80, height: 40, channels: 3 } })
    .withMetadata({ orientation }).jpeg({ quality: 100, chromaSubsampling: "4:4:4" }).toBuffer();
}

async function pixel(buffer: Buffer, x: number, y: number) {
  const { data, info } = await sharp(buffer).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const index = (y * info.width + x) * info.channels;
  return [...data.subarray(index, index + 3)];
}
function red(rgb: number[]) { expect(rgb[0]).toBeGreaterThan(220); expect(rgb[2]).toBeLessThan(35); }
function blue(rgb: number[]) { expect(rgb[2]).toBeGreaterThan(220); expect(rgb[0]).toBeLessThan(35); }
function fetchImage(buffer: Buffer) {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(new Uint8Array(buffer))));
}
afterEach(() => vi.unstubAllGlobals());

describe("图像方向标准化", () => {
  it("EXIF 6 按顺时针90度落实像素，不会在去掉元数据后横躺", async () => {
    const result = await normalizeImageOrientation(await reference(6));
    const meta = await sharp(result).metadata();
    expect([meta.width, meta.height, meta.format, meta.orientation]).toEqual([40, 80, "png", undefined]);
    red(await pixel(result, 20, 10)); blue(await pixel(result, 20, 70));
    expect(await normalizeImageOrientation(result)).toEqual(result);
  });
  it("EXIF 8 按逆时针90度落实像素", async () => {
    const result = await normalizeImageOrientation(await reference(8));
    const meta = await sharp(result).metadata();
    expect([meta.width, meta.height]).toEqual([40, 80]);
    blue(await pixel(result, 20, 10)); red(await pixel(result, 20, 70));
  });
  it("普通图片不交换宽高、不额外旋转", async () => {
    const result = await normalizeImageOrientation(await reference(1));
    const meta = await sharp(result).metadata();
    expect([meta.width, meta.height]).toEqual([80, 40]);
    red(await pixel(result, 10, 20)); blue(await pixel(result, 70, 20));
  });
  it("Gemini 压缩后的参考图方向与浏览器显示方向一致", async () => {
    const prepared = await prepareGeminiReferenceImage(await reference(6));
    const result = Buffer.from(prepared.data, "base64");
    const meta = await sharp(result).metadata();
    expect(prepared.mimeType).toBe("image/jpeg");
    expect([meta.width, meta.height, meta.orientation]).toEqual([40, 80, undefined]);
    red(await pixel(result, 20, 10)); blue(await pixel(result, 20, 70));
  });
  it("压缩按定向后的尺寸保持比例，最长边不超过1024", async () => {
    const source = await sharp({ create: { width: 2400, height: 1200, channels: 3, background: "white" } })
      .withMetadata({ orientation: 6 }).jpeg().toBuffer();
    const prepared = await prepareGeminiReferenceImage(source);
    const meta = await sharp(Buffer.from(prepared.data, "base64")).metadata();
    expect([meta.width, meta.height]).toEqual([512, 1024]);
  });
  it("无法解码的图片明确失败，不用未处理的原字节继续生成", async () => {
    await expect(prepareGeminiReferenceImage(Buffer.from("invalid image"))).rejects.toThrow();
  });
});

describe("效果图原图预处理", () => {
  it("先落实 EXIF 再按可见宽高裁切，保留上下方向", async () => {
    fetchImage(await reference(6));
    const { buffer } = await cropToAspectRatio("https://example.test/reference.jpg", 1);
    const meta = await sharp(buffer).metadata();
    expect([meta.width, meta.height]).toEqual([40, 40]);
    red(await pixel(buffer, 20, 5)); blue(await pixel(buffer, 20, 35));
  });
  it.each([1, 3, 4])("%s通道遮罩在定向后的可见坐标上合成，不转置", async (channels) => {
    fetchImage(await reference(6));
    const maskPixels = Buffer.alloc(40 * 80 * channels);
    for (let y = 0; y < 80; y++) for (let x = 0; x < 40; x++) {
      const i = (y * 40 + x) * channels;
      for (let c = 0; c < Math.min(channels, 3); c++) maskPixels[i + c] = y < 20 ? 255 : 0;
      if (channels === 4) maskPixels[i + 3] = 255;
    }
    const mask = await sharp(maskPixels, { raw: { width: 40, height: 80, channels: channels as 1 | 3 | 4 } }).png().toBuffer();
    const composite = await compositeMaskOnImage("https://example.test/reference.jpg", mask.toString("base64"));
    const result = Buffer.from(composite.b64, "base64");
    const meta = await sharp(result).metadata();
    expect([meta.width, meta.height]).toEqual([40, 80]);
    const top = await pixel(result, 20, 10);
    expect(top[1]).toBeGreaterThan(15); // red highlight is in the top region
    red(await pixel(result, 20, 30)); // unmasked red unchanged
    blue(await pixel(result, 20, 70)); // unmasked blue unchanged
  });
});
