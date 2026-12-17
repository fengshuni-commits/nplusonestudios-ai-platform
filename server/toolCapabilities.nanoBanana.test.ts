import { describe, expect, it } from "vitest";
import { inferCapabilities } from "../shared/toolCapabilities";

describe("Nano Banana 图像能力识别", () => {
  it.each([
    "nano banana 3",
    "Nano Banana 3（Google 官方接口）",
    "Gemini Nano Banana 3",
    "gemini-nano-banana-3",
    "nanobanana 3",
  ])("将 %s 识别为图像模型而非排版规划模型", (name) => {
    expect(
      inferCapabilities(name, "https://generativelanguage.googleapis.com/v1beta")
    ).toEqual(["rendering", "image"]);
  });

  it("支持由端点中的模型 ID 识别 Nano Banana 3", () => {
    expect(
      inferCapabilities(
        "Google 图像工具",
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-nano-banana-3:generateContent"
      )
    ).toEqual(["rendering", "image"]);
  });

  it("不改变现有 Gemini 通用模型的能力", () => {
    expect(inferCapabilities("Gemini 3.1 Pro")).toContain("layout_plan");
  });
});
