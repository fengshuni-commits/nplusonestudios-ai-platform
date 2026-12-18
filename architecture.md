# N+1 STUDIOS 平台架构

现有项目采用 React 19、Tailwind CSS 4、Wouter、Express、tRPC、Drizzle 与 MySQL/TiDB。保留现有仓库、依赖、认证及数据结构，界面沿用暖灰与铜红主题。

## AI 工具

工具配置存储于 `ai_tools`，管理员通过 `client/src/pages/AiToolsManagement.tsx` 管理。密钥由现有服务端加密逻辑处理。`shared/toolCapabilities.ts` 为新建工具提供初始能力识别，查询时尊重数据库中保存的能力，不覆盖管理员的手动配置。

Nano Banana 3 复用 `server/_core/generateImageWithTool.ts` 的 Gemini 分支；端点存储为 `https://generativelanguage.googleapis.com/v1beta`，通过 `configJson.modelName` 组装 `/models/gemini-nano-banana-3:generateContent`，使用 `x-goog-api-key` 请求头。没有密钥时保留现有明确报错，不调用其他模型。Nano Banana 专用能力规则优先于 Gemini 通用规则。

图像方向逻辑集中在 `server/_core/imageOrientation.ts`。`imageProcessor.ts` 在原图裁切、遮罩合成前调用 `normalizeImageOrientation`，Gemini 参考图压缩使用 `prepareGeminiReferenceImage` 自动定向后等比缩小。内置及外部生成结果在保存前统一定向并编码为真实 PNG。规范化输出不保留 EXIF 旋转标记，重复处理不会再次旋转。遮罩统一解码为单通道灰度，避免 RGB/RGBA 通道数不同造成坐标采样错位。

## 开发预览

使用项目已有 `pnpm dev` 脚本，由 Webdev 托管进程在端口 3000 运行。页面路径清单位于 `client/public/manus-routes.json`。首页和邮箱认证页继续使用静态导入，其他页面保留现有懒加载策略。
