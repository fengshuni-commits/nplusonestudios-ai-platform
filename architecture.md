# N+1 STUDIOS 平台架构

现有项目采用 React 19、Tailwind CSS 4、Wouter、Express、tRPC、Drizzle 与 MySQL/TiDB。保留现有仓库、依赖、认证及数据结构，界面沿用暖灰与铜红主题。

## AI 工具

工具配置存储于 `ai_tools`，管理员通过 `client/src/pages/AiToolsManagement.tsx` 管理。密钥由现有服务端加密逻辑处理。`shared/toolCapabilities.ts` 为新建工具提供初始能力识别，查询时尊重数据库中保存的能力，不覆盖管理员的手动配置。

Nano Banana 3 复用 `server/_core/generateImageWithTool.ts` 的 Gemini 分支；端点存储为 `https://generativelanguage.googleapis.com/v1beta`，通过 `configJson.modelName` 组装 `/models/gemini-nano-banana-3:generateContent`，使用 `x-goog-api-key` 请求头。没有密钥时保留现有明确报错，不调用其他模型。Nano Banana 专用能力规则优先于 Gemini 通用规则。

## 开发预览

使用项目已有 `pnpm dev` 脚本，由 Webdev 托管进程在端口 3000 运行。页面路径清单位于 `client/public/manus-routes.json`。首页和邮箱认证页继续使用静态导入，其他页面保留现有懒加载策略。
