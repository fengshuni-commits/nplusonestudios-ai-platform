/**
 * generateImageWithTool
 *
 * When a toolId is provided and the tool has a configured external API
 * (apiEndpoint + apiKeyEncrypted), this helper calls that external API
 * instead of the built-in Forge API.
 *
 * Currently supports:
 *   - provider: "gemini" → Google Generative Language API (Nano Banana / Imagen)
 *   - fallback → built-in generateImage()
 */

import { getAiToolById } from "server/db";
import { decryptApiKey } from "./crypto";
import { storagePut } from "server/storage";
import { generateImage, type GenerateImageOptions } from "./imageGeneration";
import { generateImageWithJimeng, imageToImageWithJimeng, inpaintWithJimeng, upscaleWithJimeng, type VolcengineConfig } from "./volcengine";
import { pickKey, pickKeyByIndex, reportSuccess, reportFailure } from "./keyPool";
// imageCache removed — every generation call must hit the model for unique results

export type GenerateWithToolOptions = GenerateImageOptions & {
  toolId?: number | null;
  // 即梦专属模式
  jimengMode?: "i2i" | "inpaint" | "upscale";
  // inpaint 专用：mask 图 URL
  maskImageUrl?: string;
  // upscale 专用参数
  upscaleResolution?: "4k" | "8k";
  upscaleScale?: number;
  batchIndex?: number;
};

/**
 * Call the Qwen-Image (DashScope) API for image generation.
 * Returns the generated image URL directly (DashScope returns a URL, not base64).
 */
async function callQwenImageApi(opts: {
  apiKey: string;
  modelName: string;
  apiEndpoint: string;
  prompt: string;
  size?: string;
}): Promise<Buffer> {
  const { apiKey, modelName, apiEndpoint, prompt, size } = opts;

  const body: Record<string, any> = {
    model: modelName,
    input: {
      messages: [
        {
          role: "user",
          content: [{ text: prompt }],
        },
      ],
    },
    parameters: {
      prompt_extend: true,
      watermark: false,
      size: size || "1024*1024",
    },
  };

  const response = await fetch(apiEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(120000), // 2 min timeout
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Qwen-Image API request failed (${response.status} ${response.statusText})${
        detail ? ": " + detail.substring(0, 500) : ""
      }`
    );
  }

  const result = await response.json();

  // Extract image URL from DashScope response
  const imageUrl: string | undefined =
    result?.output?.choices?.[0]?.message?.content?.[0]?.image;

  if (!imageUrl) {
    throw new Error(
      `Qwen-Image API returned no image. Response: ${JSON.stringify(result).substring(0, 300)}`
    );
  }

  // Fetch the image and return as Buffer (URL expires in 24h)
  const imgResp = await fetch(imageUrl, { signal: AbortSignal.timeout(60000) });
  if (!imgResp.ok) {
    throw new Error(`Failed to download Qwen-Image result (${imgResp.status})`);
  }
  const imgBuf = await imgResp.arrayBuffer();
  return Buffer.from(imgBuf);
}

/**
 * Call the Gemini generateContent API for image generation.
 * Returns the generated image as a Buffer.
 */
async function callGeminiImageApi(opts: {
  apiKey: string;
  modelName: string;
  baseUrl: string;
  prompt: string;
  referenceImages?: Array<{ url?: string; b64Json?: string; mimeType?: string; role?: string }>;
  imageSize?: string;
  aspectRatio?: string;
}): Promise<Buffer> {
  const { apiKey, modelName, baseUrl, prompt, referenceImages, imageSize, aspectRatio } = opts;

  // Build the request URL (no key in URL; use x-goog-api-key header instead)
  const url = `${baseUrl.replace(/\/$/, "")}/models/${modelName}:generateContent`;

  // Build contents array
  // Build contents array — images FIRST with role labels, then the main instruction prompt LAST.
  // Gemini weights later content more heavily; putting the prompt last ensures
  // text rendering instructions are not overridden by image content.
  const parts: any[] = [];

  // Helper: compress image buffer to max 1024px on longest side (JPEG quality 85)
  // This reduces upload size to Gemini significantly (e.g. 3MB → 200KB) without
  // affecting generation quality, since Gemini internally resizes anyway.
  const compressForGemini = async (buf: Buffer): Promise<{ data: string; mimeType: string }> => {
    try {
      const sharp = (await import("sharp")).default;
      const meta = await sharp(buf).metadata();
      const maxDim = 1024;
      const w = meta.width || 0;
      const h = meta.height || 0;
      const needsResize = w > maxDim || h > maxDim;
      const compressed = needsResize
        ? await sharp(buf).resize(maxDim, maxDim, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 85 }).toBuffer()
        : await sharp(buf).jpeg({ quality: 85 }).toBuffer();
      return { data: compressed.toString("base64"), mimeType: "image/jpeg" };
    } catch {
      // Fallback: return original as-is
      return { data: buf.toString("base64"), mimeType: "image/jpeg" };
    }
  };

  // Add reference images with role labels before the main prompt
  if (referenceImages && referenceImages.length > 0) {
    // Download all reference images in parallel for speed
    const downloadedImages = await Promise.all(
      referenceImages.map(async (img) => {
        if (img.b64Json) {
          const buf = Buffer.from(img.b64Json, "base64");
          const compressed = await compressForGemini(buf);
          return { ...img, ...compressed };
        } else if (img.url) {
          const imgResp = await fetch(img.url, { signal: AbortSignal.timeout(30000) });
          if (imgResp.ok) {
            const buf = Buffer.from(await imgResp.arrayBuffer());
            const compressed = await compressForGemini(buf);
            return { ...img, ...compressed };
          }
        }
        return null;
      })
    );

    for (let i = 0; i < referenceImages.length; i++) {
      const img = referenceImages[i];
      const downloaded = downloadedImages[i];
      // Insert a role-label text part before each image so Gemini understands its purpose
      const roleLabel = img.role === "style_reference"
        ? "STYLE REFERENCE IMAGE (study the visual style, color palette, layout, typography, and design language — replicate this aesthetic in your output):"
        : img.role === "content"
        ? "CONTENT IMAGE (incorporate this as a visual element in the layout — do NOT copy its composition or text):"
        : "REFERENCE IMAGE:";
      parts.push({ text: roleLabel });
      if (downloaded) {
        parts.push({ inlineData: { mimeType: downloaded.mimeType, data: downloaded.data } });
      }
    }
  }
  // Main instruction prompt goes LAST — Gemini follows the final text instruction most strongly
  parts.push({ text: prompt });

  // Build generation config
  // Note: gemini-3.x-pro-preview models do NOT support imageConfig (aspectRatio/imageSize).
  // Only gemini-3.x-flash and gemini-2.x models support imageConfig.
  // gemini-3.x-pro-preview does NOT support imageConfig; flash models do support it
  const isProPreview = /gemini-3.*pro.*preview|gemini-3-pro/i.test(modelName);
  const imageConfig: Record<string, string> = {};
  if (!isProPreview) {
    if (aspectRatio) imageConfig.aspectRatio = aspectRatio;
    if (imageSize) imageConfig.imageSize = imageSize;
  }

  const body: Record<string, any> = {
    contents: [{ parts }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      ...(Object.keys(imageConfig).length > 0 ? { imageConfig } : {}),
    },
  };

  const response = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(300000), // 5 min timeout for image generation
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    throw new Error(
      `Gemini API request failed (${response.status} ${response.statusText})${detail ? `: ${detail.substring(0, 500)}` : ""}`
    );
  }

  const result = await response.json();

  // Extract image from response
  const responseParts: any[] = result.candidates?.[0]?.content?.parts || [];

  // Skip thought parts, find the last image part (final output)
  const imageParts = responseParts.filter(
    (p: any) => p.inlineData && !p.thought
  );

  if (imageParts.length === 0) {
    // Check for error in response
    const textPart = responseParts.find((p: any) => p.text);
    throw new Error(
      `Gemini API returned no image. ${textPart ? "Response: " + textPart.text?.substring(0, 200) : "No image parts in response."}`
    );
  }

  // Use the last image part (final rendered image)
  const lastImagePart = imageParts[imageParts.length - 1];
  return Buffer.from(lastImagePart.inlineData.data, "base64");
}

/**
 * Generate an image using the specified AI tool. Throws a descriptive error if the tool is unavailable.
 */
export async function generateImageWithTool(
  opts: GenerateWithToolOptions
): Promise<{ url: string; modelName?: string }> {
  const { toolId, ...genOpts } = opts;

  // No toolId provided — caller must select an AI tool
  if (!toolId) {
    throw new Error("未选择 AI 工具，请在工具选择器中选择一个图像生成工具后重试。");
  }

  // Fetch tool config
  const tool = await getAiToolById(toolId);

  // Validate tool has external API configured
  // Exception: jimeng/volcengine uses HMAC auth and does NOT need apiEndpoint
  const _toolProvider = tool?.provider?.toLowerCase() || "";
  const _isJimeng = _toolProvider === "jimeng" || _toolProvider === "volcengine";
  if (!tool || (!tool.apiEndpoint && !_isJimeng) || !tool.apiKeyEncrypted) {
    throw new Error(`AI 工具「${tool?.name || toolId}」未配置 API 端点或 API Key，请在 API 密钥管理页面完成配置后重试。`);
  }
  // Pick API key from pool; use round-robin for batch jobs
  const poolKey = typeof opts.batchIndex === "number"
    ? await pickKeyByIndex(toolId, tool.apiKeyEncrypted, opts.batchIndex)
    : await pickKey(toolId, tool.apiKeyEncrypted);
  if (!poolKey) {
    throw new Error(`AI 工具「${tool.name}」的 API Key 暂时不可用（可能因连续失败进入冷却期），请稍后重试或在 API 密钥管理页面检查 Key 状态。`);
  }
  const apiKey = poolKey.apiKey;
  const _poolKeyId = poolKey.id;

  // Auto-detect provider from apiEndpoint if not explicitly set
  // Also check tool name for deepbot/gpt-image-2
  const config = (tool.configJson as Record<string, string> | null) || {};
  let provider = tool.provider?.toLowerCase() || "";
  // Auto-detect gpt5 provider from model name (before endpoint-based detection)
  const _rawModelName = config.modelName || config.imageModel || "";
  if (!provider && _rawModelName.match(/gpt-5|gpt5/i)) {
    provider = "gpt5";
  }
  if (!provider) {
    const ep = tool.apiEndpoint || "";
    if (ep.includes("dashscope.aliyuncs.com")) {
      provider = "qwen";
    } else if (ep.includes("generativelanguage.googleapis.com")) {
      provider = "gemini";
    } else if (ep.includes("deepbot.plus")) {
      provider = "deepbot";
    } else if (ep.includes("api.openai.com")) {
      provider = "openai";
    } else {
      provider = "unknown";
    }
  }
  // Also detect gpt5 from tool name if provider is still unknown
  if ((provider === "unknown" || provider === "openai") && tool.name?.match(/gpt-5|gpt5/i)) {
    provider = "gpt5";
  }
  // For qwen/dashscope, use imageModel (wanx series) for image generation
  // For deepbot, always default to gpt-image-2 regardless of configJson
  const modelName = config.imageModel || config.modelName ||
    (provider === "qwen" ? "wanx2.1-t2i-turbo" :
     provider === "deepbot" ? "gpt-image-2" :
     "gemini-3.1-flash-image-preview");

  console.log(`[generateImageWithTool] Using external API: provider=${provider}, model=${modelName}, tool="${tool.name}"`);

  // No caching — each request must call the model to produce a unique result

  try {
    let imageBuffer: Buffer;

    if (provider === "qwen") {
      // DashScope native async endpoint for wanx image generation
      // Step 1: Submit task
      const submitUrl = "https://dashscope.aliyuncs.com/api/v1/services/aigc/text2image/image-synthesis";

      // wanx size format: "1024*1024"
      let wanxSize = "1024*1024";
      if (genOpts.size) {
        wanxSize = genOpts.size.replace("x", "*");
      }

      const submitResp = await fetch(submitUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
          "X-DashScope-Async": "enable",
        },
        body: JSON.stringify({
          model: modelName,
          input: { prompt: genOpts.prompt },
          parameters: { size: wanxSize, n: 1 },
        }),
        signal: AbortSignal.timeout(30000),
      });

      if (!submitResp.ok) {
        const detail = await submitResp.text().catch(() => "");
        throw new Error(
          `DashScope task submission failed (${submitResp.status})${detail ? ": " + detail.substring(0, 400) : ""}`
        );
      }

      const submitJson = await submitResp.json();
      const taskId: string | undefined = submitJson?.output?.task_id;
      if (!taskId) {
        throw new Error(`DashScope returned no task_id. Response: ${JSON.stringify(submitJson).substring(0, 300)}`);
      }

      // Step 2: Poll for result (max 120s, every 3s)
      const taskUrl = `https://dashscope.aliyuncs.com/api/v1/tasks/${taskId}`;
      const maxAttempts = 40;
      let imageUrl: string | undefined;

      for (let attempt = 0; attempt < maxAttempts; attempt++) {
        await new Promise((r) => setTimeout(r, 3000));
        const pollResp = await fetch(taskUrl, {
          headers: { Authorization: `Bearer ${apiKey}` },
          signal: AbortSignal.timeout(15000),
        });
        if (!pollResp.ok) continue;
        const pollJson = await pollResp.json();
        const status: string = pollJson?.output?.task_status || "";
        if (status === "SUCCEEDED") {
          imageUrl = pollJson?.output?.results?.[0]?.url;
          break;
        } else if (status === "FAILED") {
          const errMsg = pollJson?.output?.message || "Unknown error";
          throw new Error(`DashScope task failed: ${errMsg}`);
        }
        // PENDING or RUNNING — keep polling
      }

      if (!imageUrl) {
        throw new Error("DashScope task timed out or returned no image URL");
      }

      // Step 3: Download the image
      const imgResp = await fetch(imageUrl, { signal: AbortSignal.timeout(60000) });
      if (!imgResp.ok) {
        throw new Error(`Failed to download DashScope image (${imgResp.status})`);
      }
      imageBuffer = Buffer.from(await imgResp.arrayBuffer());
    } else if (provider === "gemini") {
      // Parse size into aspectRatio and imageSize for Gemini API
      let aspectRatio = config.aspectRatio || "1:1";
      let imageSize = config.imageSize || "1K";

      // Override with opts.size if provided (e.g. "2048x2048" → aspectRatio + imageSize)
      if (genOpts.size) {
        const [w, h] = genOpts.size.split("x").map(Number);
        if (w && h) {
          // Convert pixel size to closest Gemini aspect ratio
          const ratio = w / h;
          if (ratio > 1.7) aspectRatio = "16:9";
          else if (ratio > 1.2) aspectRatio = "4:3";
          else if (ratio < 0.6) aspectRatio = "9:16";
          else if (ratio < 0.85) aspectRatio = "3:4";
          else aspectRatio = "1:1";

          // Map max dimension to Gemini imageSize token
          // Gemini supports: "0.5K", "1K" (default), "2K", "4K"
          const maxDim = Math.max(w, h);
          if (maxDim >= 3072) imageSize = "4K";
          else if (maxDim >= 1536) imageSize = "2K";
          else imageSize = "1K";
        }
      }

      imageBuffer = await callGeminiImageApi({
        apiKey,
        modelName,
        baseUrl: tool.apiEndpoint || "",
        prompt: genOpts.prompt,
        referenceImages: genOpts.originalImages,
        imageSize,
        aspectRatio,
      });
    } else if (provider === "openai") {
      // OpenAI GPT Image 2 (gpt-image-1) 图像生成
      const openaiEndpoint = tool.apiEndpoint || "https://api.openai.com/v1/images/generations";
      const openaiEditEndpoint = tool.apiEndpoint
        ? tool.apiEndpoint.replace("/generations", "/edits")
        : "https://api.openai.com/v1/images/edits";
      const openaiModel = config.imageModel || config.modelName || "gpt-image-1";
      const hasReferenceImage = genOpts.originalImages && genOpts.originalImages.length > 0;

      if (hasReferenceImage) {
        // 图生图：使用 /images/edits 接口
        const refUrl = genOpts.originalImages![0].url!;
        const refResp = await fetch(refUrl, { signal: AbortSignal.timeout(30000) });
        if (!refResp.ok) throw new Error(`Failed to download reference image (${refResp.status})`);
        const refBuffer = Buffer.from(await refResp.arrayBuffer());
        const refBlob = new Blob([refBuffer], { type: genOpts.originalImages![0].mimeType || "image/png" });

        const formData = new FormData();
        formData.append("model", openaiModel);
        formData.append("prompt", genOpts.prompt);
        formData.append("image", refBlob, "reference.png");
        formData.append("n", "1");
        formData.append("response_format", "b64_json");
        if (genOpts.size) formData.append("size", genOpts.size);

        const editResp = await fetch(openaiEditEndpoint, {
          method: "POST",
          headers: { Authorization: `Bearer ${apiKey}` },
          body: formData,
          signal: AbortSignal.timeout(120000),
        });
        if (!editResp.ok) {
          const detail = await editResp.text().catch(() => "");
          throw new Error(`OpenAI Images Edit API failed (${editResp.status}): ${detail.substring(0, 500)}`);
        }
        const editResult = await editResp.json();
        const b64 = editResult?.data?.[0]?.b64_json;
        if (!b64) throw new Error(`OpenAI Images Edit returned no image data: ${JSON.stringify(editResult).substring(0, 300)}`);
        imageBuffer = Buffer.from(b64, "base64");
      } else {
        // 文生图：使用 /images/generations 接口
        const body: Record<string, any> = {
          model: openaiModel,
          prompt: genOpts.prompt,
          n: 1,
          response_format: "b64_json",
          size: genOpts.size || "1024x1024",
        };

        const genResp = await fetch(openaiEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(body),
          signal: AbortSignal.timeout(120000),
        });
        if (!genResp.ok) {
          const detail = await genResp.text().catch(() => "");
          throw new Error(`OpenAI Images API failed (${genResp.status}): ${detail.substring(0, 500)}`);
        }
        const genResult = await genResp.json();
        const b64 = genResult?.data?.[0]?.b64_json;
        if (!b64) throw new Error(`OpenAI Images API returned no image data: ${JSON.stringify(genResult).substring(0, 300)}`);
        imageBuffer = Buffer.from(b64, "base64");
      }
    } else if (provider === "deepbot") {
    // ── DeepBot gpt-image-2 API (Async Task Mode) ───────────────────────────
    // Base URL: https://deepbot.plus/tool/gpt
    // Step 1: POST /v1/images/generations → returns task_id
    // Step 2: GET  /v1/tasks/{task_id}    → poll until completed
    // Auth: Authorization: Bearer API_KEY
    const deepbotBase = (tool.apiEndpoint || "https://deepbot.plus/tool/gpt").replace(/\/v1\/.*$/, "").replace(/\/$/, "");
    const deepbotSubmitUrl = `${deepbotBase}/v1/images/generations`;
    const deepbotHeaders = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    };

    // Convert pixel size (e.g. "1024x1024") to DeepBot ratio format (e.g. "1:1")
    // Supported ratios: 1:1, 4:3, 3:4, 3:2, 2:3, 16:9, 9:16
    let deepbotSize = "1:1";
    if (genOpts.size) {
      const [w, h] = genOpts.size.split("x").map(Number);
      if (w && h) {
        const r = w / h;
        if (r > 1.7) deepbotSize = "16:9";
        else if (r > 1.4) deepbotSize = "3:2";
        else if (r > 1.1) deepbotSize = "4:3";
        else if (r < 0.6) deepbotSize = "9:16";
        else if (r < 0.75) deepbotSize = "2:3";
        else if (r < 0.95) deepbotSize = "3:4";
        else deepbotSize = "1:1";
      } else if (genOpts.size.includes(":")) {
        // Already in ratio format
        deepbotSize = genOpts.size;
      }
    }

    // Build reference image URL list (max 10, URL only — no base64)
    const deepbotImageUrls: string[] = [];
    if (genOpts.originalImages && genOpts.originalImages.length > 0) {
      for (const img of genOpts.originalImages.slice(0, 10)) {
        if (img.url) deepbotImageUrls.push(img.url);
        // base64 not supported by DeepBot API — skip silently
      }
    }

    const deepbotBody: Record<string, any> = {
      model: "gpt-image-2",
      prompt: genOpts.prompt,
      n: 1,
      size: deepbotSize,
      resolution: "1k",
      official_fallback: true,
    };
    if (deepbotImageUrls.length > 0) deepbotBody.image_urls = deepbotImageUrls;

    // Step 1: Submit task
    console.log(`[DeepBot] Submitting task to ${deepbotSubmitUrl}, size=${deepbotSize}`);
    const deepbotSubmitResp = await fetch(deepbotSubmitUrl, {
      method: "POST",
      headers: deepbotHeaders,
      body: JSON.stringify(deepbotBody),
      signal: AbortSignal.timeout(30000),
    });
    if (!deepbotSubmitResp.ok) {
      const detail = await deepbotSubmitResp.text().catch(() => "");
      throw new Error(
        `DeepBot gpt-image-2 submit failed (${deepbotSubmitResp.status} ${deepbotSubmitResp.statusText})${detail ? ": " + detail.substring(0, 500) : ""}`
      );
    }
    const deepbotSubmitResult = await deepbotSubmitResp.json();
    const deepbotTaskId: string | undefined = deepbotSubmitResult?.data?.[0]?.task_id;
    if (!deepbotTaskId) {
      throw new Error(
        `DeepBot gpt-image-2 returned no task_id. Response: ${JSON.stringify(deepbotSubmitResult).substring(0, 300)}`
      );
    }
    console.log(`[DeepBot] Task submitted: ${deepbotTaskId}`);

    // Step 2: Poll for result (wait 15s first, then poll every 4s, up to 150s total)
    const deepbotPollUrl = `${deepbotBase}/v1/tasks/${deepbotTaskId}`;
    await new Promise(r => setTimeout(r, 15000));
    let deepbotImageUrl: string | undefined;
    for (let i = 0; i < 35; i++) {
      const pollResp = await fetch(deepbotPollUrl, {
        headers: { Authorization: `Bearer ${apiKey}` },
        signal: AbortSignal.timeout(10000),
      });
      if (!pollResp.ok) {
        console.warn(`[DeepBot] Poll ${i + 1} failed: HTTP ${pollResp.status}`);
        await new Promise(r => setTimeout(r, 4000));
        continue;
      }
      const pollResult = await pollResp.json();
      const status: string = pollResult?.data?.status;
      console.log(`[DeepBot] Poll ${i + 1}: status=${status}`);
      if (status === "completed") {
        deepbotImageUrl = pollResult?.data?.result?.images?.[0]?.url?.[0];
        break;
      } else if (status === "failed") {
        const errMsg = pollResult?.data?.error?.message || JSON.stringify(pollResult).substring(0, 200);
        throw new Error(`DeepBot gpt-image-2 task failed: ${errMsg}`);
      }
      await new Promise(r => setTimeout(r, 4000));
    }
    if (!deepbotImageUrl) {
      throw new Error(`DeepBot gpt-image-2 task timed out or returned no image URL (task_id: ${deepbotTaskId})`);
    }
    console.log(`[DeepBot] Image URL: ${deepbotImageUrl}`);

    // Download the returned image
    const dbImgResp = await fetch(deepbotImageUrl, { signal: AbortSignal.timeout(60000) });
    if (!dbImgResp.ok) {
      throw new Error(`Failed to download DeepBot image (${dbImgResp.status})`);
    }
    imageBuffer = Buffer.from(await dbImgResp.arrayBuffer());
  } else if (provider === "jimeng" || provider === "volcengine") {
      // 即梦 AI (火山引擎) 图像生成
      const volcengineConfig: VolcengineConfig = {
        accessKeyId: config.accessKeyId || "",
        secretAccessKey: apiKey,
      };
      if (!volcengineConfig.accessKeyId) {
        throw new Error("即梦 AI 缺少 AccessKeyID 配置");
      }

      let jimengImageUrl: string;

      if (opts.jimengMode === "upscale") {
        // ── 智能超清模式 ──
        const refUrl = genOpts.originalImages?.[0]?.url;
        if (!refUrl) throw new Error("即梦智能超清需要提供原图 URL");
        const upscaleResp = await upscaleWithJimeng(volcengineConfig, refUrl, {
          resolution: opts.upscaleResolution || "4k",
          scale: opts.upscaleScale ?? 50,
        });
        if (!upscaleResp.data?.image_urls?.[0]?.url) {
          throw new Error(`即梦智能超清返回无效响应: ${JSON.stringify(upscaleResp).substring(0, 300)}`);
        }
        jimengImageUrl = upscaleResp.data.image_urls[0].url;
      } else if (opts.jimengMode === "inpaint" && opts.maskImageUrl) {
        // ── Inpainting 模式 ──
        const refUrl = genOpts.originalImages?.[0]?.url;
        if (!refUrl) throw new Error("即梦 Inpainting 需要提供原图 URL");
        const inpaintResp = await inpaintWithJimeng(
          volcengineConfig,
          refUrl,
          opts.maskImageUrl,
          genOpts.prompt
        );
        if (!inpaintResp.data?.image_urls?.[0]?.url) {
          throw new Error(`即梦 Inpainting 返回无效响应: ${JSON.stringify(inpaintResp).substring(0, 300)}`);
        }
        jimengImageUrl = inpaintResp.data.image_urls[0].url;
      } else if (opts.jimengMode === "i2i" || genOpts.originalImages?.[0]?.url) {
        // ── 图生图模式（有参考图时自动使用）──
        const refUrl = genOpts.originalImages?.[0]?.url;
        if (!refUrl) {
          // 无参考图，降级到文生图
          const response = await generateImageWithJimeng(volcengineConfig, {
            prompt: genOpts.prompt,
            negativePrompt: config.negativePrompt,
            width: genOpts.size ? parseInt(genOpts.size.split("x")[0]) : 1024,
            height: genOpts.size ? parseInt(genOpts.size.split("x")[1]) : 1024,
          });
          if (!response.data?.image_urls?.[0]?.url) {
            throw new Error(`即梦 API 返回无效响应: ${JSON.stringify(response).substring(0, 300)}`);
          }
          jimengImageUrl = response.data.image_urls[0].url;
        } else {
          const i2iResp = await imageToImageWithJimeng(
            volcengineConfig,
            refUrl,
            genOpts.prompt,
            {
              width: genOpts.size ? parseInt(genOpts.size.split("x")[0]) : 1024,
              height: genOpts.size ? parseInt(genOpts.size.split("x")[1]) : 1024,
            }
          );
          if (!i2iResp.data?.image_urls?.[0]?.url) {
            throw new Error(`即梦图生图返回无效响应: ${JSON.stringify(i2iResp).substring(0, 300)}`);
          }
          jimengImageUrl = i2iResp.data.image_urls[0].url;
        }
      } else {
        // ── 文生图模式 ──
        const response = await generateImageWithJimeng(volcengineConfig, {
          prompt: genOpts.prompt,
          negativePrompt: config.negativePrompt,
          width: genOpts.size ? parseInt(genOpts.size.split("x")[0]) : 1024,
          height: genOpts.size ? parseInt(genOpts.size.split("x")[1]) : 1024,
        });
        if (!response.data?.image_urls?.[0]?.url) {
          throw new Error(`即梦 API 返回无效响应: ${JSON.stringify(response).substring(0, 300)}`);
        }
        jimengImageUrl = response.data.image_urls[0].url;
      }

      const imgResp = await fetch(jimengImageUrl, { signal: AbortSignal.timeout(60000) });
      if (!imgResp.ok) {
        throw new Error(`Failed to download 即梦 image (${imgResp.status})`);
      }
      imageBuffer = Buffer.from(await imgResp.arrayBuffer());
    } else if (provider === "gpt5") {
      // GPT-5 系列：支持 /responses API 和 /chat/completions 两种接口
      const rawEndpoint = (tool.apiEndpoint || "https://api.openai.com/v1").replace(/\/$/, "");
      const isResponsesApi = rawEndpoint.endsWith("/responses");
      const gpt5Model = config.modelName || modelName;

      let gpt5ImageBuffer: Buffer | null = null;

      if (isResponsesApi) {
        // OpenAI Responses API format
        const inputItems: any[] = [];

        if (genOpts.originalImages && genOpts.originalImages.length > 0) {
          for (const img of genOpts.originalImages) {
            if (img.url) {
              inputItems.push({ type: "input_image", image_url: img.url });
            } else if (img.b64Json) {
              const mime = img.mimeType || "image/png";
              inputItems.push({ type: "input_image", image_url: `data:${mime};base64,${img.b64Json}` });
            }
          }
        }

        inputItems.push({
          type: "input_text",
          text: genOpts.prompt +
            "\n\nPlease generate an image based on the above description. " +
            "Return the image as a base64-encoded data URL embedded in a markdown image tag like: ![result](data:image/png;base64,...)",
        });

        const responsesBody: Record<string, any> = {
          model: gpt5Model,
          input: inputItems,
          max_output_tokens: 4096,
        };

        const responsesResp = await fetch(rawEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify(responsesBody),
          signal: AbortSignal.timeout(180000),
        });

        if (!responsesResp.ok) {
          const detail = await responsesResp.text().catch(() => "");
          throw new Error(`GPT-5 Responses API 请求失败 (${responsesResp.status}): ${detail.substring(0, 500)}`);
        }

        const responsesResult = await responsesResp.json();
        // Responses API: output is array of content blocks
        // Look for image output blocks first, then text blocks with base64
        const outputBlocks: any[] = responsesResult?.output || [];
        let textContent = "";
        for (const block of outputBlocks) {
          if (block.type === "image_url" || block.type === "image") {
            const imgUrl: string = block.image_url || block.url || "";
            if (imgUrl.startsWith("data:image")) {
              const b64Match = imgUrl.match(/base64,([A-Za-z0-9+/=]+)/);
              if (b64Match) { gpt5ImageBuffer = Buffer.from(b64Match[1], "base64"); break; }
            } else if (imgUrl.startsWith("http")) {
              const dlResp = await fetch(imgUrl, { signal: AbortSignal.timeout(60000) });
              if (!dlResp.ok) throw new Error(`下载 GPT-5 Responses 图片失败 (${dlResp.status})`);
              gpt5ImageBuffer = Buffer.from(await dlResp.arrayBuffer()); break;
            }
          } else if (block.type === "message" || block.type === "text") {
            // Nested content array (assistant message block)
            const innerContent: any[] = block.content || [];
            for (const inner of innerContent) {
              if (inner.type === "output_text" || inner.type === "text") {
                textContent += (inner.text || inner.content || "");
              }
            }
          }
        }
        // Fallback: parse text content for base64 or URL
        if (!gpt5ImageBuffer && textContent) {
          const b64Match = textContent.match(/data:image\/[^;]+;base64,([A-Za-z0-9+/=]+)/);
          if (b64Match) {
            gpt5ImageBuffer = Buffer.from(b64Match[1], "base64");
          } else {
            const urlMatch = textContent.match(/https?:\/\/[^\s)"']+\.(?:png|jpg|jpeg|webp)/i);
            if (urlMatch) {
              const dlResp = await fetch(urlMatch[0], { signal: AbortSignal.timeout(60000) });
              if (!dlResp.ok) throw new Error(`下载 GPT-5 图片失败 (${dlResp.status})`);
              gpt5ImageBuffer = Buffer.from(await dlResp.arrayBuffer());
            }
          }
        }
        if (!gpt5ImageBuffer) {
          const preview = JSON.stringify(responsesResult).substring(0, 300);
          throw new Error(`GPT-5 Responses API 未返回图片数据。返回预览: ${preview}`);
        }
      } else {
        // /chat/completions format
        const chatUrl = rawEndpoint.endsWith("/chat/completions")
          ? rawEndpoint
          : `${rawEndpoint}/chat/completions`;

        const userContent: any[] = [];
        if (genOpts.originalImages && genOpts.originalImages.length > 0) {
          for (const img of genOpts.originalImages) {
            if (img.url) {
              userContent.push({ type: "image_url", image_url: { url: img.url, detail: "high" } });
            } else if (img.b64Json) {
              const mime = img.mimeType || "image/png";
              userContent.push({ type: "image_url", image_url: { url: `data:${mime};base64,${img.b64Json}`, detail: "high" } });
            }
          }
        }
        userContent.push({
          type: "text",
          text: genOpts.prompt +
            "\n\nPlease generate an image based on the above description. " +
            "Return the image as a base64-encoded data URL in your response, " +
            "wrapped in a markdown image tag like: ![result](data:image/png;base64,...)",
        });

        const chatResp = await fetch(chatUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
          body: JSON.stringify({
            model: gpt5Model,
            messages: [
              { role: "system", content: "You are an AI image generation assistant. When asked to generate an image, produce the image and return it as a base64-encoded data URL embedded in a markdown image tag." },
              { role: "user", content: userContent },
            ],
            max_tokens: 4096,
          }),
          signal: AbortSignal.timeout(180000),
        });

        if (!chatResp.ok) {
          const detail = await chatResp.text().catch(() => "");
          throw new Error(`GPT-5 Chat API 请求失败 (${chatResp.status}): ${detail.substring(0, 500)}`);
        }

        const chatResult = await chatResp.json();
        const content: string = chatResult?.choices?.[0]?.message?.content || "";
        const dataUrlMatch = content.match(/data:image\/[^;]+;base64,([A-Za-z0-9+/=]+)/);
        if (dataUrlMatch) {
          gpt5ImageBuffer = Buffer.from(dataUrlMatch[1], "base64");
        } else {
          const urlMatch = content.match(/https?:\/\/[^\s)"']+\.(?:png|jpg|jpeg|webp)/i);
          if (urlMatch) {
            const dlResp = await fetch(urlMatch[0], { signal: AbortSignal.timeout(60000) });
            if (!dlResp.ok) throw new Error(`下载 GPT-5 图片失败 (${dlResp.status})`);
            gpt5ImageBuffer = Buffer.from(await dlResp.arrayBuffer());
          } else {
            throw new Error(`GPT-5 未返回图片数据。返回内容预览: ${content.substring(0, 200)}`);
          }
        }
      }

      imageBuffer = gpt5ImageBuffer!;
  } else {
      throw new Error(`AI 工具「${tool.name}」的 provider「${provider}」暂不支持，请联系管理员检查工具配置。`);
    }

    // Upload to S3 and report key pool success in parallel
    const [{ url }] = await Promise.all([
      storagePut(
        `generated/${Date.now()}-${modelName}.png`,
        imageBuffer,
        "image/png"
      ),
      reportSuccess(toolId, _poolKeyId).catch(() => {}),
    ]);

    return { url, modelName: tool.name };
  } catch (err) {
    console.error(`[generateImageWithTool] External API failed for tool ${toolId}:`, err);
    // Report failure to key pool (triggers cooldown for this key)
    await reportFailure(toolId, _poolKeyId).catch(() => {});
    throw err; // Don't silently fall back — let the user know the selected API failed
  }
}
