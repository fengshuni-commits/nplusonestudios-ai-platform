# N+1 STUDIOS AI 工作平台 TODO

## 底层基础
- [x] 数据库 schema 设计与迁移（15张业务表）
- [x] 视觉主题：暖灰建筑感（方案A）- index.css 全局样式
- [x] Google Fonts 引入（Inter + Noto Sans SC）

## 全局框架
- [x] DashboardLayout 侧边栏导航（按板块分组，支持折叠）
- [x] App.tsx 路由系统
- [x] 管理员/普通用户权限区分（管理员可管理AI工具配置、API Key、团队成员；普通用户之间不区分）
- [x] 工作台首页（项目概览、快捷入口、最近活动）

## 项目管理基础
- [x] 项目列表页（CRUD、筛选、搜索）
- [x] 项目详情页（基本信息、成员、任务、文档）
- [x] 任务看板（状态、优先级、指派）
- [x] 文档管理（上传、分类、版本）

## AI 工具系统
- [x] AI 工具中心页面（管理员：配置 API Key、添加/编辑/停用工具）
- [x] AI 工具选择器组件（可复用，用户在功能模块内自选工具）
- [x] AI 调度层（根据用户选择的工具路由请求）
- [x] 内置工具预置（内置 LLM、内置图像生成）
- [x] 新增 Nano Banana 3（Google 官方接口），API Key 留空，保留已有同名工具及默认值；增加图像能力识别与回归测试。
- [x] 修复 AI 效果图原图 EXIF 方向在裁切/压缩后丢失导致90度旋转：统一方向后处理，遮罩使用可见坐标，输出编码为真实 PNG；通过24项图像回归测试并核对12月17日13:36报错原图。

## 第一期 AI 模块
- [x] 对标调研模块（AI 生成调研报告 + PPT 导出为真实 PPTX 文件）
- [x] AI 渲染/草图模块（文字生成 + 图片编辑两种模式）
- [x] 会议纪要生成模块（录音转文字 + AI 整理纪要）

## OpenClaw 对接（一周内需完成）
- [x] RESTful API 端点（/api/v1/，项目/任务/文档/AI工具）
- [x] API Key 认证中间件
- [x] Webhook 事件推送（项目状态变更、任务完成等）

## 其他
- [x] "开发中"模块卡片展示（含功能规划说明）
- [x] 团队管理页面（仅管理员可见）
- [x] 后端 tRPC routers 与 db helpers
- [x] Vitest 测试覆盖（53 项测试全部通过，含 Pexels API 验证 + PPT 异步导出测试）

## 对标调研模块优化
- [x] 分阶段输出：第一步生成文本报告，第二步点击按钮生成PPT
- [x] 前端交互：报告下方显示"生成PPT"按钮，含进度指示器

## 对标调研模块优化 v2（真实数据要求）
- [x] 文字报告标注信息来源 URL，确保可溯源
- [x] 案例介绍页：从后台配置的来源网站抓取真实案例照片
- [x] 设计思路页：用 Pexels 图库真实建筑照片配图
- [x] 禁止使用 AI 生成图片作为案例配图
- [x] PPT 图文并茂，15页左右
- [x] 后台新增案例来源网站管理（管理员配置常用网站）
- [x] 网页抓取服务（针对性抓取 ArchDaily/Dezeen/谷德等）
- [x] Pexels API 集成（搜索建筑风格配图）

## Bug 修复
- [x] 对标调研模块"生成PPT"按钮不可用（pptxgenjs ESM/CJS 互操作问题，已通过 createRequire 修复）
- [x] 对标调研报告生成 API 返回 HTML 而非 JSON（临时性 sandbox 502 错误，重启服务器后恢复正常）
- [x] /design/planning 页面 "Failed to fetch" 错误（PPT 导出改为异步模式，避免长连接超时）

## PPT 生成质量全面改进
- [x] PPT 版式设计优化（参考 NotebookLM，铜色建筑事务所风格，6 种版式布局）
- [x] 修复 PPT 中的案例链接错误（移除 LLM 幻觉 URL，改为 sourceName 标签）
- [x] 修复图片获取不正确的问题（全部改用 Pexels API + LLM 生成英文搜索词）
- [x] PPT 完成后保持下载状态，支持重新下载和重新生成
- [x] 报告中空“来源”链接自动清理

## 侧边栏重构
- [x] 修复侧边栏小字与大字重叠问题
- [x] 去掉“概览”分组和“工作台”模块
- [x] 板块重新分组：设计（项目策划、设计工具）→ 营建（施工管理、采购跟踪）→ 项目管理（项目管理、会议纪要）→ 管理（出品标准、素材库、AI工具中心、API与Webhook、工作流、团队管理、API密钥）
- [x] 板块折叠功能：默认只显示板块名称，点击展开显示子模块
- [x] 管理员权限控制：出品标准、素材库、AI工具中心、API与Webhook 移入管理板块，普通用户不可见
- [x] 新增“历史”板块：存储用户使用平台的生成记录（含数据库表、后端 API、前端页面、报告/PPT 生成自动记录）

## 设计工具 - 图生图功能
- [x] 在场景描述上方增加可选的上传参考图片按钮
- [x] 后端 rendering API 支持 referenceImageUrl 参数（图生图）
- [x] 前端上传图片到 S3 后传递 URL 给渲染 API
- [x] 图生图生成记录写入历史

## 侧边栏窄图标模式
- [x] 侧边栏改为窄图标模式（只显示一级板块图标）56px 宽）
- [x] 鼠标悬停时弹出子菜单文字描述
- [x] 登录信息和管理板块以图标形式放到边栏最下方
- [x] N+1 STUDIOS Logo 移到工作区顶部（含面包屑导航）
- [x] 修复底部菜单（管理、历史）悬停弹出方向：自动检测屏幕空间，底部菜单向上伸展
- [x] 去掉侧边栏图标下方的汉字标签，只显示图标，悬停菜单中再出现文字（宽度缩小为 48px）
- [x] 侧边栏顶部添加展开/收起切换图标，展开后显示完整文字菜单（状态持久化到 localStorage）

## 媒体板块
- [x] 侧边栏新增媒体板块（项目管理下方），含小红书、公众号、Instagram 三个模块
- [x] 小红书模块：AI 生成小红书风格图文内容（标题、正文、标签、封面图）
- [x] 公众号模块：AI 生成微信公众号文章（标题、摘要、正文、封面图）
- [x] Instagram 模块：AI 生成 Instagram 帖子（英文文案、hashtags、配图）
- [x] 后端 AI 内容生成 API（media.generate，含 LLM 结构化输出 + 图像生成）
- [x] 生成记录写入历史板块

## 设计工具 - 图片迭代编辑
- [x] 生成结果图片可点击，自动作为参考图填入上传区域，修改描述后再次图生图
- [x] 历史记录中 AI 效果图可点击跳转到设计工具，自动填入参考图继续生成（含缩略图预览）

## 历史记录页面重新设计
- [x] 默认只显示缩略图网格布局，不显示文字信息
- [x] 连续编辑记录归纳为编辑链（同一图片从生成到后续编辑归为一组）
- [x] 点击缩略图展开详情面板，显示完整编辑链（每次迭代的图片+prompt）
- [x] 每条编辑记录支持“继续生成”操作（跳转设计工具）
- [x] 每条编辑记录支持“复制提示词”操作
- [x] 非 AI 效果图类型的历史记录保持合理展示

## 设计工具增强
- [x] 画笔标注功能：在参考图上用画笔圈出局部调整区域，生成时传递 mask
- [x] 参考图自适应比例：根据图片实际尺寸调整显示区域，确保完整展示
- [x] 增加素材功能：场景描述下方添加素材图片上传，与参考图结合生成
- [x] 图片比例选项：渲染风格后增加比例选择（1:1、16:9、4:3、3:2）
- [x] 分辨率选项：渲染风格后增加分辨率选择（标准、高清、超高清）
- [x] 后端支持新参数（maskImage、materialImageUrl、aspectRatio、resolution）

## Bug 修复：设计工具
- [x] 图片比例选择无效：选择 16:9 或 1:1 后生成结果尺寸不变
- [x] 画笔标注加载失败：一直显示"加载图片中"
- [x] 素材功能改为从素材库选择图片，而非上传新图片

## Bug 修复：设计工具（第二轮）
- [x] 图片比例：已在 prompt 中强化比例指令，并通过 size/image_size/width+height 多种参数格式传递
- [x] 标注功能改为右侧结果图直接编辑：点击「局部标注」在结果图上直接画笔编辑
- [x] 素材功能保留素材库选择+本地上传双入口，本地上传后自动同步到素材库

## 满意度反馈系统
- [x] 数据库表：feedback 表（关联模块、历史记录、用户、评分、文字反馈）
- [x] 后端 API：反馈提交、查询、统计汇总
- [x] 对标调研模块：生成结果后显示满意/不满意按钮
- [x] AI 渲染模块：生成结果后显示满意/不满意按钮
- [x] 会议纪要模块：生成结果后显示满意/不满意按钮
- [x] 媒体模块（小红书/公众号/Instagram）：生成结果后显示满意/不满意按钮
- [x] 可复用反馈组件：FeedbackButtons 组件
- [x] 后台反馈汇总分析页面：各模块满意度统计、趋势图表

## Bug 修复：反馈系统
- [x] getFeedbackTrend SQL 查询报错：DATE_SUB INTERVAL 参数绑定失败（改用 sql.raw 内联天数值）
- [x] 标注功能不能用：修复 ref 绑定和尺寸读取时序问题（双 rAF + setTimeout 回退）
- [x] 比例调整加黑边：有参考图时不传 size 参数避免黑边，纯文生图时才传 size

## 设计工具改进（第三轮）
- [x] 实现真正的局部重绘（inpainting）：mask 合成到原图上（红色半透明高亮），prompt 指导 AI 只修改标记区域
- [x] 彻底修复图片比例：有参考图时用 sharp 裁切到目标比例后再传入 API，始终传递 size 参数

## Bug 修复：设计工具（第四轮）
- [x] 笔刷不连续：改用 lineTo 连续线段绘制，跟踪 lastPos 确保平滑连接
- [x] 图片比例无效：在 imageGeneration.ts 中增加 enforceAspectRatio 后处理，用 sharp 强制裁切到目标比例

## 设计工具改进（第五轮）- [x] 参考图片区域改名为“基础图片”"
- [x] 上传基础图片后显示区域比例自动适配图片实际比例
- [x] 后续迭代编辑时也保持图片比例适配
- [x] 标注确认后基础图片区域同步显示标注范围标记

## 设计工具改进（第六轮）
- [x] 上传基础图片后右侧工作区显示放大预览
- [x] 右侧放大预览支持使用标注工具做局部修改

## 项目看板改造（原项目管理模块）
- [x] 侧边栏"项目管理"子菜单改名为"项目看板"
- [x] 数据库 projects 表增加字段：companyProfile（公司概况）、businessGoal（业务目标）、clientProfile（客户情况）、projectOverview（项目概况）
- [x] 新建 project_custom_fields 表：支持用户自由添加项目信息条（key-value 形式）
- [x] 新建项目对话框：包含项目名称、项目编号、甲方名称、公司概况、业务目标、客户情况、项目概况（仅项目名称必填）
- [x] 后端 API 扩展：项目 CRUD 支持新字段、自定义信息条 CRUD
- [x] 项目详情页重构：首页显示项目信息界面，所有字段可编辑
- [x] 项目详情页：支持自由添加新的项目信息条（自定义字段）
- [x] 项目信息一键导入 AI 模块：将项目信息作为 AI 生成功能的输入
- [x] 项目文档汇总：在项目详情页通过功能模块按钮查看该项目下 AI 生成的成果
- [x] generationHistory 表增加 projectId 字段，关联项目

## 项目看板改进 + 导入功能重新设计
- [x] 清理项目看板中的空白占位项目数据（已删除测试数据）
- [x] 修改测试：不再删除测试创建的项目
- [x] 项目看板详情页移除"一键导入AI模块"按钮
- [x] 项目看板详情页保留文档汇总入口（已关联本项目的AI生成成果，点击可查看列表）
- [x] 项目策划模块：项目名称上方增加"导入项目信息"按钮，自动填入项目名称和类型等
- [x] 设计工具模块：基础图片上方增加"导入项目信息"按钮
- [x] 其他AI模块（会议纪要、小红书、公众号、Instagram）：增加"导入项目信息"按钮
- [x] 后端 API：getProjectContext 获取项目完整信息供导入（已有 list 接口）

## Bug 修复 + 生成记录关联项目
- [x] 彻底修复测试：确保所有测试文件在 afterAll 中清理测试数据，不影响用户项目
- [x] 清理数据库中的占位/空白项目数据（已删除所有非用户真实项目）
- [x] 后端改造：各 AI 生成 API（benchmark、ai_render、meeting、media）支持 projectId 参数
- [x] 前端改造：各 AI 模块导入项目信息后，生成时自动传递 projectId
- [x] 项目看板文档 Tab：展示关联该项目的所有 AI 生成记录，按模块分类筛选

## 项目看板 - 删除项目功能
- [x] 项目看板列表页增加删除项目按钮（带确认对话框）

## 项目文档界面改造
- [x] 项目文档按文件类型分类陈列（设计辅助/项目文档/媒体传播）
- [x] 设计辅助成果以缩略图形式展示
- [x] 点击缩略图打开编辑历史对话框，可查看历史并继续编辑

## 成员管理功能
- [x] users 表增加 approved 字段（boolean，owner 默认 true，其他用户默认 false）
- [x] OAuth 回调：登录后检查 approved 状态，未审批则跳转到等待审批页面
- [x] 后端 admin API：listPendingUsers（待审批）、approveUser、revokeUser
- [x] 前端：管理板块"团队管理"页面改造为成员管理，显示已审批/待审批成员列表，支持审批/撤销
- [x] 前端：未审批用户登录后看到等待审批提示页面

## 清除虚拟占位数据
- [x] 将侧边栏和页面标题“设计工具”改名为“AI效果图”
- [x] 删除数据库中所有虚拟测试 API 密钥（42 条 Test Key）

## 项目权限管理与成果共享
- [x] 数据库：新建 project_members 表（projectId, userId, addedAt, addedBy）
- [x] 数据库：generationHistory 表增加 createdBy 字段（userId）
- [x] 后端：项目成员 CRUD API（addMember, removeMember, listMembers）
- [x] 后端：项目查询带权限过滤（只有项目成员和管理员可见）
- [x] 后端：成果查询带 createdBy 用户信息
- [x] 后端：成果删除权限控制（本人或管理员可删除）
- [x] 前端：项目详情页增加"成员"Tab，管理员可添加/移除项目成员
- [x] 前端：项目看板文档 Tab 成果显示创建者信息
- [x] 前端：项目看板文档 Tab 管理员可删除任意成员成果
- [x] 前端：生成记录页成员可删除自己的历史成果

## AI 工具管理改进
- [x] 彻底清空数据库中所有虚拟测试 API 密钥（含 ai_tools 表中的测试数据）
- [x] 简化“添加AI工具”表单：去掉类别选择，只保留名称、API端点、API Key、描述
- [x] 后端：根据模型名称/API端点内置规则自动判断工具能力（支持多模态则出现在多个功能模块选择中）
- [x] 前端：AiToolSelector 组件按内置能力规则过滤，而非依赖 category 字段

## AI 工具中心删除 & 默认工具设置
- [x] 删除 AI 工具中心功能模块（页面、路由、导航入口）
- [x] 后端：ai_tools 表增加 isDefault 字段，同一时间只能有一个默认工具
- [x] 后端：aiTools.setDefault API（设为默认，自动取消其他工具的默认状态）
- [x] 前端：API 密钥管理页面每个工具增加“设为默认”按鈕
- [x] 前端：默认工具显示明显标识（Badge）

## 默认工具联动修复
- [x] AiToolSelector：无已选工具时自动采用 isDefault 工具，而非空选
- [x] 设为默认时清除所有用户的 localStorage 缓存，确保各功能模块自动采用新默认工具
- [x] 验证 AI 效果图等模块正确采用默认工具

## AI 效果图功能完善
- [ ] 添加项目关联功能：生成结果可直接关联到项目看板
- [ ] 优化反馈功能：确保"喜欢/不喜欢"按钮位置明显，易于使用
- [ ] 更新使用说明文档：修正项目关联步骤，添加反馈功能说明

## 工具选择每次打开重置为默认
- [x] 修改 AiToolSelector 组件，移除 localStorage 持久化逻辑
- [x] 每次打开功能模块都重置为默认工具，不保留用户上次的选择
- [x] 验证所有功能模块的工具选择都能正常重置

## 使用指南集成
- [x] 在顶部导航栏最右侧添加帮助按锕
- [x] 创建 HelpGuide 组件显示使用指南
- [x] 集成 HTML 使用指南内容到平台内

## 紧急：OAuth 登录流程修复
- [x] 检查 OAuth 回调处理逻辑
- [x] 修复 AdminApiKeys.tsx 的导入路径问题（@shared 别名）
- [x] 验证 session 设置是否正常

## 紧急：OAuth 登录彻底修复
- [x] 检查 OAuth 回调后端代码
- [x] 检查网络请求日志找到失败原因
- [x] 修复登录流程（从 state 解析 origin，使用绝对 URL 重定向）

## Magnific 图片增强功能集成
- [x] 配置 Freepik API Key 并验证连通性
- [x] 数据库：generationHistory 表增加 enhancedImageUrl、enhanceStatus、enhanceTaskId 字段
- [x] 后端：enhance.submit tRPC procedure（提交增强任务，调用 Freepik Magnific API）
- [x] 后端：enhance.status tRPC procedure（查询增强任务状态，自动轮询）
- [x] 后端：enhance.reset tRPC procedure（重置增强状态，允许重新增强）
- [x] 前端：AI 效果图生成结果下方新增「增强画质」按钮和参数面板
- [x] 前端：参数面板支持放大倍数（2x/4x）、优化场景、创意度/细节度/相似度三个滑块
- [x] 前端：异步轮询增强状态（3s 间隔），完成后展示增强结果图片
- [x] 前端：增强完成后显示「下载增强版」按钮
- [x] 编写 Vitest 测试（140 项全部通过）

## 更新使用说明书
- [x] 在 HelpGuide 中加入 Magnific 图片增强功能说明

## Bug 修复：Magnific 图片增强功能不可用
- [x] 诊断增强功能失败原因（API 格式错误：image_url→Base64、scale→scale_factor、detail→hdr、状态大小写）
- [x] 修复并验证（142 项测试通过）

## 历史记录页面 - 显示增强后图片
- [x] 在 AI 效果图详情面板中展示增强后的图片（可展开对比视图）
- [x] 增强图缩略图在历史记录网格中显示✨标识
- [x] 增强图支持下载

## Bug 修复：Magnific 增强功能卡在「增强中」
- [x] 诊断轮询卡住的原因（竞态条件：提交前就开始轮询，第一次查询返回 idle 导致停止轮询）
- [x] 修复并验证（先提交再轮询，增强图永久存储到 S3）

## 调整增强按钒位置
- [x] 上传基础图片后，在生图按钒下方显示「增强上传图片画质」按钒
- [x] 支持对上传的原图直接进行增强（本地文件自动上传 S3 后增强）
- [x] 新增 enhance.submitUrl 和 enhance.pollTaskId 接口，不依赖 historyId

## Bug 修复：enhance.submitUrl 路由未找到
- [x] 检查 enhanceRouter 中 submitUrl 和 pollTaskId 是否正确注册（代码正确，是服务器旧缓存导致）
- [x] 修复并验证（重启服务器后路由正常工作）

## 编辑历史弹窗增强
- [x] 图片可放大查看（点击图片全屏展示，支持缩放）
- [x] 每张图片有下载按钮

## 工作台首页重设计
- [x] 后端：dashboard.greeting 接口（LLM 根据用户使用历史生成个性化问候语）
- [x] 后端：dashboard.recentGenerations 接口（最近 AI 生成缩略图）
- [x] 前端：修复 / 路由，改回指向 Home 工作台页面
- [x] 前端：重写 Home.tsx（问候语+统计+最近项目+最近生成+快捷入口）

## Bug 修复：生成记录 ai_render 不显示
- [ ] 修复 listGroupedHistory "全部"视图下 ai_render 记录不返回的 bug

## 生成记录修复与优化
- [x] 清理数据库中重复的媒体模块测试数据
- [x] 历史记录页面添加「加载更多」分页功能（每次加载 20 条，点击展开更多）
- [x] 修复 listGroupedHistory "全部"视图下 ai_render 记录不返回的 bug

## 历史记录统一方块布局
- [x] 所有模块记录统一改为缩略图方块卡片（与 AI 效果图一致）
- [x] 按类别分组显示，每组按最近使用时间排序
- [x] 非图片类模块（报告/PPT/会议纪要/媒体）显示图标+标题的方块卡片

## Bug 修复：文字类记录点击无法查看
- [x] 修复小红书、对标调研报告等文字类卡片点击后无法查看内容的 bug
- [x] 添加文字类内容查看弹窗（显示 outputContent 或 outputUrl）

## Bug 修复：文字类记录点击仍无法查看（二次排查）
- [x] 深入排查 listGrouped 是否实际返回 outputContent 字段
- [x] 检查 TileCard 点击事件是否被 delete 按钮阻止冒泡
- [x] 彻底修复文字类记录点击查看

## Bug 排查：工作台 AI 调用次数显示为 0
- [x] 排查 dashboard stats 中 AI 调用次数的数据来源（来自 ai_tool_logs 表，当前显示 101 次，数据正确）
- [x] 确认生成记录是否通过 AI API 接口生成（是，已验证）
- [x] 统计逻辑正常，无需修复

## Bug 修复：对标调研报告弹窗无法查看（三次排查）
- [x] 读取当前 History.tsx 弹窗逻辑，找到对标调研报告点击无效的根本原因
- [x] 弹窗已可正常打开，旧记录 outputContent 为 NULL 是正常现象（旧数据未保存完整内容）

## API Key 接入生成流程
- [x] 排查账户设置中 API Key 的存储结构（ai_tools 表， apiKeyEncrypted 字段， AES-256-GCM 加密）
- [x] 修复对标调研报告弹窗 JSX 语法错误
- [x] 将用户配置的 API Key 接入各生成模块（通过 invokeLLMWithUserTool 实现）

## API Key 加密存储 + 接入生成流程
- [x] Schema 改造：新增 apiKeyEncrypted 字段（AES-256-GCM 加密存储）
- [x] 后端：实现加密/解密工具函数（server/_core/crypto.ts）
- [x] 后端：更新 CRUD 逻辑（创建/更新时加密，查询时脱敏）
- [x] 前端：AdminApiKeys 页面输入明文、保存加密、展示脱敏
- [x] 生成流程接入：读取用户默认工具的加密 Key，替换内置 API 调用（失败时自动回退内置）
- [x] 修复对标调研报告弹窗 bug（TileCard handleClick 没有处理文字类模块）
- [x] 迁移旧的明文 API Key 到加密字段（2 条记录已加密：百炼 Coding Plan、Gemini API）

## Bug 修复：对标调研报告生成超时（qwen3.5-plus 推理模型）
- [x] 延长服务器 HTTP 超时时间至 5 分钟（server.timeout=300000）
- [x] 用户工具 fetch 调用增加 AbortSignal.timeout(300000)
- [x] 前端生成按钒显示计时器（已用时 Xs），10s 后显示推理模型提示文案

## Magnific 增强接入用户自己的 Freepik API Key
- [x] 确认用户的 Freepik Key 已作为 FREEPIK_API_KEY 环境变量注入，已在使用用户自己的 Key

## Bug 修复：对标调研报告生成超时（代理层 100s 限制）
- [x] 数据库新增 benchmark_jobs 表（存储异步任务状态）
- [x] 后端改为异步模式：提交请求立即返回 jobId，后台线程继续生成
- [x] 前端改为轮询模式，每 3s 轮询一次，计时器持续运行显示已用时秒数

## 接入 Tavily 搜索 API 为对标案例提供真实链接
- [x] 存储 Tavily API Key 到环境变量
- [x] 创建 server/tavily.ts 搜索工具函数（搜索 ArchDaily、谷德等建筑网站）
- [x] 修改 benchmark 生成逻辑：三阶段生成（生成案例名 → Tavily 搜索真实 URL → 带真实链接生成完整报告）
- [x] Tavily API Key 验证测试通过（2 项测试，5.4s）

## Tavily 搜索域按项目类型动态调整
- [x] 修改 tavily.ts：按项目类型返回不同搜索域列表（办公/展厅/商业/住宅/文化空间）
- [x] 修改 routers.ts：传入 projectType 到搜索函数

## 模块重组：案例调研 + 设计任务书移位 + 对话式迭代调整
- [x] "项目策划"改名为"案例调研"（DashboardLayout、Home.tsx、DesignPlanning.tsx）
- [x] 移除案例调研页面中的"设计任务书"标签页
- [x] 将设计任务书功能移至项目管理板块（新建 /design/brief 路由，占位页面）
- [x] 案例调研报告生成后，底部显示对话输入框，支持对话式反馈调整报告
- [x] 后端新增 benchmark.refine 接口，接收当前报告内容 + 用户反馈，返回修订后的报告
## 历史记录 - 案例调研报告继续编辑
- [x] 历史记录弹窗中 benchmark_report 类型增加对话式继续编辑区域（底部输入框 + 发送按钒）
- [x] 调用 benchmark.refine 接口，修改后报告实时更新到弹窗显示区域
- [x] 支持 Cmd/Ctrl+Enter 快捷键发送

## 历史记录 - 案例调研报告跳转继续编辑
- [x] 历史记录中点击 benchmark_report 卡片，跳转到 /design/planning?historyId=xxx
- [x] 案例调研页面支持接收 historyId 参数，自动加载历史报告内容并显示提示

## 优化 Tavily 案例链接质量
- [x] 改为英文查询优先，提高国际建筑网站命中率
- [x] 加入相关性评分算法，过滤搜索列表页/标签页
- [x] 搜索失败时自动提供 ArchDaily 搜索页作为备用链接，不再留空
- [x] 分批并行搜索（每批 3 个），避免请求频率限制

## Bug 修复：案例调研报告轮询永远返回 processing
- [x] 诊断原因：drizzle ORM 单连接 REPEATABLE READ 隔离级别导致读取旧数据
- [x] 修复 getBenchmarkJob：改用原生 SQL 查询绕过 ORM 缓存层

## Bug 修复：pollStatus 报错 updatedAt.toISOString is not a function
- [x] 原因：原生 SQL 查询返回的 createdAt/updatedAt 是字符串而非 Date 对象
- [x] 修复：在 getBenchmarkJob 返回值中显式 new Date(row.updatedAt) 转换

## Bug 修复：对话式编辑（refine）提交后无响应
- [x] 原因：refine 接口同步调用 LLM，代理层 100s 超时导致 Failed to fetch
- [x] 修复：将 refine 改为异步 job 模式（同 generate），后端 fire-and-forget 后台处理
- [x] 新增 refineBenchmarkInBackground 函数，复用 benchmark_jobs 表存储任务状态
- [x] 前端 DesignPlanning.tsx：refine mutation 改为接收 jobId，新增 refineJobId 状态 + 轮询逻辑
- [x] 前端 History.tsx：同步更新 refine 逻辑为异步轮询，isRefining 状态控制 UI 禁用

## 对话式编辑 UI 改造
- [x] 新生成的修订报告显示在对话气泡下方（而非替换原报告区域）
- [x] 对话历史中 assistant 气泡展示完整修订报告内容，可点「采用此版本」替换主报告
- [x] 同步修改 DesignPlanning.tsx 和 History.tsx

## 报告修改历史保存与跳转修复
- [x] 自动跳转确认是手动点击侧边栏，非代码 bug
- [x] 后端：refine 完成后将修订版写入 generationHistory，关联父记录（parentId 字段）
- [x] 前端：生成历史中 benchmark_report 以可展开序列形式展示（类似 AI 效果图编辑链）
- [x] 前端：序列中最新版支持「继续修改」操作，内容可展开预览并复制

## 生成历史调研报告点击行为修复
- [x] 点击历史记录中的 benchmark_report 卡片，跳转到案例调研页面并加载该报告（而非弹窗）

## 调研报告历史弹窗改造
- [x] 点击历史记录中的 benchmark_report 卡片，弹窗展示所有版本（编辑链序列）
- [x] 每个版本可展开查看完整报告内容，点「编辑此版本」跳转案例调研页面
- [x] 弹窗支持放大缩小（全屏模式切换）
- [x] 删除 DesignPlanning.tsx 中「采用此版本」按钮，refine 完成后直接显示已自动保存提示

## 调研报告历史弹窗 Bug 修复（Round 2）
- [x] 弹窗内容显示不完整（内容被截断，无法滚动查看）
- [x] 放大缩小按钮不生效（全屏切换无效）
- [x] 点击「编辑此版本」没有跳转到案例调研页面

## 案例调研对话区折叠优化
- [x] 新修改稿出现时自动折叠之前所有版本（原稿+旧修改稿），完整展示最新版
- [x] assistant 气泡支持手动折叠/展开，折叠时显示摘要（前100字）

## 演示文稿功能模块
- [x] 从案例调研页面移除「生成对标案例 PPT」功能
- [ ] 后端：presentation 路由（图片上传 S3、视觉分析、异步生成 PPT HTML、轮询状态）
- [ ] 前端：Presentation.tsx 页面（文字输入+图片上传+进度轮询+PPT 预览+导出 PDF）
- [x] 更新导航、路由、首页快捷入口（设计板块新增演示文稿占位页面）

## 案例调研报告导出飞书文档
- [x] DesignPlanning.tsx：报告区增加「复制到飞书」按钮（复制 Markdown 到剪贴板）
- [x] History.tsx：弹窗每个版本增加「复制到飞书」按钮

## 生成记录模型标注
- [x] 数据库：generationHistory 表增加 modelName 字段（varchar 128，可为空）
- [x] 后端：各生成 API 在写入历史时记录所用模型名称
- [x] 前端：历史记录卡片和弹窗中显示模型标注标签

## Bug 修复：AI 效果图模型标注错误
- [x] 修复 ai_render 模块 modelName 固定写入"内置图像生成"，应记录用户实际选择的工具名称

## 文案修改：对标调研报告 → 案例调研报告
- [x] 数据库：更新历史记录中已有的 title（对标调研报告 → 案例调研报告）
- [x] 前端：所有界面文案替换
- [x] 后端：生成时写入的 title 文案替换

## 项目关联逻辑改造：从自动关联改为事后灵活关联
- [ ] 后端：移除生成时自动关联项目的逻辑（所有生成 API 中的 projectId 参数处理）
- [ ] 后端：新增 updateGenerationHistoryProject 接口（关联/解除项目）
- [ ] 前端：历史记录详情中增加项目选择器和关联/解除按钮
- [ ] 前端：项目看板中为每条关联成果增加"解除关联"按钮
- [ ] 测试：验证关联/解除流程正常工作

## 项目关联逻辑改造：从自动关联改为事后灵活关联
- [x] 后端：移除生成时自动关联项目的逻辑，新增项目关联/解除的 API
- [ ] 前端：历史记录页面增加项目选择/关联/解除功能
- [ ] 前端：项目看板中增加解除关联功能
- [ ] 测试：验证关联/解除流程正常工作

## 前端：项目关联 UI
- [ ] History.tsx：详情弹窗中添加项目选择器（下拉选择项目，支持关联/解除）
- [ ] ProjectDetail.tsx：文档 Tab 成果卡片添加解除关联按钮（管理员/本人可操作）

## 前端：项目关联 UI
- [x] History.tsx：详情弹窗中添加项目选择器（下拉选择项目，支持关联/解除）
- [x] ProjectDetail.tsx：文档 Tab 成果卡片添加解除关联按钮（所有人均可操作）

## 历史记录：编辑链版本独立关联项目
- [x] 移除编辑历史链弹窗头部的全局项目选择器
- [x] 在每个版本条目内添加独立的项目选择器（关联/解除）

## 案例调研模块：移除项目类型输入栏
- [x] 前端：移除调研参数表单中的项目类型字段
- [x] 后端：将 API 中的 projectType 改为可选，默认为空字符串

## 案例调研：对标案例数量改为滑块控件
- [x] 将下拉选择框改为滑块 + 数字显示组合（范围 3-10）

## 案例调研：页面使用说明
- [x] 撰写使用说明文案
- [x] 右上角添加帮助按钮和说明弹窗

## 各模块独立使用说明
- [x] 找到全局帮助按钮共享组件，理解当前实现
- [x] 修复案例调研页面帮助弹窗（显示自己的说明）
- [x] 为 AI 效果图、演示文稿、会议纪要、内容创作各添加独立说明

## Bug 修复：项目信息保存失败
- [x] 排查项目状态字段更新无效的原因（handleSave 未将 _status 映射为 status）
- [x] 修复并验证项目信息保存功能

## 演示文稿模块实际功能开发
- [x] 后端：presentationRouter（复用 pptJobStore，generate + status API）
- [x] 后端：generatePresentationInBackground（LLM 结构化 → 图片获取 → PPTX 构建 → S3 上传）
- [x] 前端：Presentation.tsx 完整实现（演示标题+内容输入、项目信息导入、图片上传、进度轮询、下载 PPT、生成历史）
- [x] 更新 HelpGuide 使用说明与实际功能对应

## 项目信息类别模板系统
- [x] 数据库：新增 project_field_templates 表（id, name, description, sortOrder, isDefault, createdAt）
- [x] 数据库：预置 10 个默认类别（甲方名称、项目面积、项目地点、设计周期、预算范围、项目概况、设计理念、业务目标、甲方背景、特殊要求）
- [x] 后端：fieldTemplates 路由（list, create, update, delete，管理员权限）
- [x] 后端：projects.extractInfo API（接收自由文字，LLM 提取关键词并分类为字段列表）
- [x] 前端：重构新建项目对话框（仅名称+编号必填，提供类别选择列表，支持自由文字 AI 提取）
- [x] 前端：重构项目详情页信息编辑（支持从类别列表选择添加字段，支持自由文字 AI 提取）
- [x] 前端：管理员设置页面添加信息类别模板管理（增删改排序）
- [x] 测试：12 项测试全部通过

## Bug 修复：新建项目对话框 AI 提取与类别选择互斥
- [x] 修复 Projects.tsx：去掉互斥 Tab 模式，AI 提取区域和类别标签同时显示，两种方式可混合使用

## Bug 修复：项目详情页信息编辑 Tab 互斥
- [x] 修复 ProjectDetail.tsx：去掉 Tab 切换模式，类别标签和 AI 提取同时显示，两种方式可混合使用

## 项目信息统一化重构
- [x] 前端：项目信息页合并基本信息和自定义信息为单一列表，只显示已填写的字段
- [x] 前端：标签选择区域加「+」按鈕，可添加新标签并永久保存到模板库（新建项目和项目详情页均支持）
- [x] 数据库：将已有项目中非空的标准字段迁移到 project_custom_fields，并清空 5 个标准字段

## 项目看板卡片显示甲方名称
- [x] 后端：listProjects 附带 clientNameDisplay 字段（从 project_custom_fields 读取甲方名称）
- [x] 前端：项目卡片在项目名称下方显示甲方名称（如有）

## Bug 修复：项目详情页重复信息标签未合并
- [x] 彻底重构 ProjectInfoTab：去掉 builtInFields 中已迁移的 5 个标准字段，只保留 name/code，页面头部甲方名称从自定义字段读取

## 项目卡片摘要改为显示自定义字段内容
- [x] 后端：listProjects 附带 summaryDisplay（优先「项目概况」，其次第一条自定义字段）
- [x] 前端：卡片摘要改为显示 summaryDisplay，不再使用 description 字段

## Bug 修复：案例报告修改后版本缺少「复制到飞书」按钮
- [x] 在案例报告编辑链对话框的每条修改版本展开时底部添加「复制到飞书」按鈕

## Bug 修复：案例报告日期显示为 2023 年
- [x] 在 benchmark 报告生成和 refine 的 system prompt 中注入北京时间当前日期，模型将使用此日期

## Bug 修复：案例报告链接不准确
- [ ] 查看当前搜索和 URL 获取逻辑，找到链接编造的根源
- [ ] 修复：将已搜索到的真实 URL 锁定到 prompt，refine 时也传入原始链接列表防止被替换

## Bug 修复：archdaily 链接不准确
- [x] 重写 tavily.ts：优先 gooood.cn，对 archdaily 链接进行关键词验证，低置信度时降级为搜索页
- [x] 修复 refine prompt：从数据库读取 caseRefs 并锁定链接，防止 LLM 替换 URL

## Logo 图片替换
- [x] 将 N+1 STUDIOS logo 图片上传到 CDN
- [x] 顶部信息条（DashboardLayout header）替换文字 logo 为图片
- [x] 主页（Home.tsx）问候语区域替换文字 logo 为图片
- [x] 登录页（DashboardLayout 未登录状态）替换文字 logo 为图片

## Bug 修复：案例调研报告链接不准确（Round 2）
- [x] 读取 tavily.ts 和 benchmark 生成逻辑，定位链接编造根源
- [x] 重构：搜索结果 URL 强锁定到 prompt，禁止 LLM 自行生成 URL
- [x] 修复 refine 流程：从数据库读取 caseRefs 并传入，防止修改时替换链接
- [x] 测试验证链接质量

## 搜索页链接角标
- [x] 定位报告渲染组件（Streamdown/Markdown 链接渲染方式）
- [x] 实现自定义链接渲染：检测 ?q= 并附加“搜索页”角标
- [x] 测试并保存检查点

## 出品标准：渲染风格管理
- [x] 数据库新建 render_styles 表（id, label, promptHint, referenceImageUrl, sortOrder, isActive）
- [x] 后端 CRUD 路由：列表/创建/更新/删除/排序/图片上传
- [x] 前端出品标准页面：风格列表、新增、编辑弹窗、参考图上传、拖拽排序
- [x] AI 效果图模块：风格列表改为动态读取，生成时注入 promptHint 和参考图
- [x] 删除 AI 效果图模块的「导入项目信息」功能
- [x] 编写 vitest 测试

## 文案修改：项目状态「规划中」→「待启动」
- [x] Home.tsx、Projects.tsx、ProjectDetail.tsx 中所有「规划中」替换为「待启动」

## 项目状态标签颜色区分
- [x] Projects.tsx、ProjectDetail.tsx、Home.tsx：为各状态设置专属颜色（待启动=灰蓝、设计中=蓝、施工中=橙、已完成=绿、已归档=灰）

## 调研报告生成记录：复制提示词功能
- [x] 查找生成记录 UI 位置及 inputParams 中提示词字段
- [x] 在记录卡片中添加「复制提示词」按钮
- [x] 保存检查点

## Tavily 搜索范围优化：去掉 include_domains 强制约束
- [x] 定位 tavily.ts 中 include_domains 的使用位置
- [x] 改为 exclude_domains 过滤低质量站，扩大覆盖面
- [x] 保存检查点

## 案例调研界面：项目名称→报告名称
- [x] 将「项目名称」字段改为「报告名称」
- [x] 导入项目信息时自动填入「{project_name}案例调研报告」
## 生成记录图片：导入素材库功能
- [x] 读取素材库数据结构和相关路由
- [x] 后端：添加从生成记录导入素材库的路由（assets.importFromHistory）
- [x] 前端：图片卡片 hover 时显示「导入素材库」按钮，带状态反馈
- [x] 编写测试并保存检查点

## 素材库模块完善
- [x] 数据库：assets 表增加 historyId、projectId 字段
- [x] 后端：listAssets 带关联项目名称（JOIN projects）
- [x] 后端：importFromHistory 写入 historyId 和 projectId
- [x] 后端：assets.create 支持 historyId、projectId 参数
- [x] 前端：重构 Assets.tsx（图片网格、关联项目标签、本地上传、删除、搜索）
- [x] 编写测试并保存检查点

## 素材库文件夹结构支持
- [x] 数据库：assets 表增加 parentId、isFolder、path 字段
- [x] 后端：assets.createFolder 创建文件夹
- [x] 后端：assets.moveAsset 移动素材到文件夹
- [x] 后端：assets.deleteFolder 删除文件夹（级联删除）
- [x] 后端：assets.listByParent 树形结构返回（支持按 parentId 查询）
- [x] 前端：Assets.tsx 重构为树形导航（面包屑路导航、文件夹打开、内容区）
- [x] 前端：支持拖拽上传文件夹（webkitdirectory）与自动创建文件夹层级
- [x] 编写测试并保存检查点

## 素材库新建文件夹功能
- [x] 前端：Assets.tsx 添加「新建文件夹」按钮和对话框
- [x] 前端：支持在任意文件夹层级创建新文件夹
- [x] 编写测试并保存检查点

## AI 彩平功能
- [x] 后端：renderingRouter 新增 colorPlan 子路由（generate 接口）
- [x] 后端：上传底图接口（base64 → S3）
- [x] 前端：新建 ColorPlan.tsx 页面（上传底图、选择参考图、生成结果展示）
- [x] 前端：支持从素材库选择参考图
- [x] 前端：生成结果支持下载和导入素材库
- [x] 导航：DashboardLayout 设计板块添加「AI 彩平」入口（Palette 图标）
- [x] 路由：App.tsx 注册 /design/color-plan 路由
- [x] 编写测试并保存检查点（27 项测试全部通过）

## 媒体板块新增占位模块
- [x] 创建「图文排版」占位页面（/media/layout）
- [x] 创建「作品集」占位页面（/media/portfolio）
- [x] App.tsx 注册两个新路由
- [x] DashboardLayout 媒体板块添加两个导航入口（LayoutTemplate + BookImage 图标）
- [x] 保存检查点

## AI 彩平：添加 API 选择功能
- [x] 读取 DesignTools.tsx 中 API 选择器的实现方式（AiToolSelector 组件）
- [x] 后端：colorPlan.generate 接口添加 toolId 参数和工具日志
- [x] 前端：ColorPlan.tsx 头部添加 AiToolSelector（category="rendering"）
- [x] 保存检查点

## 修复 AI 效果图/彩平外部 API 调用（高优先级）
- [x] 调查根本原因：rendering.generate 始终调用内置 AI，toolId 只用于日志
- [x] 测试验证 Gemini API Key 可用（gemini-3.1-flash-image-preview，9秒返回图像）
- [x] 修复数据库：Gemini 3 工具的 apiEndpoint 更新为正确的 Gemini API 端点
- [x] 创建 generateImageWithTool.ts：根据 toolId 路由到外部 API（Gemini）或内置 AI
- [x] 更新 rendering.generate：使用 generateImageWithTool 替代 generateImage
- [x] 更新 colorPlan.generate：使用 generateImageWithTool 替代 generateImage
- [x] 编写测试（31 项全部通过）并保存检查点

## AI 工具选择器过滤修复
- [x] 数据库：qwen3.5-plus capabilities 去掉 rendering，只保留 document/analysis
- [x] 数据库：qwen-image-2.0 和 gemini-3-pro-image-preview capabilities 改为 image_generation
- [x] 数据库：Gemini 3（旧条目）capabilities 去掉 rendering
- [x] 前端：DesignTools.tsx 和 ColorPlan.tsx 的 AiToolSelector 改用 capability="image_generation"
- [x] 后端：generateImageWithTool.ts 添加 qwen-image (dashscope) 调用分支，自动检测 provider
- [x] 编写测试并保存检查点，31 项测试全部通过

## 修复 qwen-image-2.0 调用（OpenAI 兼容模式）
- [ ] 查清 DashScope compatible-mode 图像生成 API 格式
- [ ] 数据库：更新 qwen-image-2.0 的 apiEndpoint 为 compatible-mode 端点
- [ ] 后端：generateImageWithTool.ts 添加 openai-compatible 调用分支
- [ ] 保存检查点

## 修复 qwen-image-2.0 调用（原生异步端点）
- [x] 确认新 API Key 有效（主账号 sk-763ae...）
- [x] 改用原生 DashScope 异步端点（提交任务 + 轮询结果）
- [x] 端到端测试通过（15秒内 SUCCEEDED，返回图片 URL）
- [x] 保存检查点

## AI 工具默认设置按功能类别分组
- [x] 数据库：新增 ai_tool_defaults 表（capability, toolId），替代 ai_tools.isDefault 全局字段
- [x] 后端：aiTools.setDefaultForCapability API（按 capability 设置默认工具）
- [x] 后端：aiTools.getDefaultForCapability API（按 capability 获取默认工具）
- [x] 前端：API 密钥管理页面按 capability 分组，每组独立设置默认工具
- [x] 前端：AiToolSelector 按 capability 读取对应默认工具（而非全局 isDefault）
- [x] 测试并保存检查点

## 修复 capability 类别重复问题
- [x] 分析「图像生成」和「AI效果图」两个类别的来源（toolCapabilities.ts vs AdminApiKeys.tsx）
- [x] 合并为统一的单一类别，消除重复
- [x] 保存检查点

## 修复 AI 工具 capabilities 字段错误
- [ ] 修正数据库中 Gemini 3 的 capabilities（加入 rendering）
- [ ] 修正 gemini-3-pro-image-preview 的 capabilities（image_generation → rendering,image）
- [ ] 修复 inferCapabilities 推断逻辑，确保 gemini 类工具包含 rendering
- [ ] 保存检查点

## 集成即梦 AI（火山引擎）
- [x] 后端：实现火山引擎 HMAC-SHA256 签名生成
- [x] 后端：实现即梦 API 调用逻辑（支持 AccessKeyID + SecretAccessKey）
- [x] 后端：在 generateImageWithTool 中添加即梦 AI 路由
- [x] 前端：修改 AdminApiKeys 支持 AccessKeyID/SecretAccessKey 两个字段
- [x] 前端：AI 工具管理页面识别「即梦」工具，显示 AccessKeyID/SecretAccessKey 输入框
- [x] 数据库：ai_tools 表增加字段存储 AccessKeyID（或复用现有字段）
- [x] 测试验证即梦 API 调用
- [x] 保存检查点

## AI 视频功能（即梦视频生成）
- [x] 后端：研究即梦视频生成 API（文生视频、图生视频）
- [x] 后端：实现视频生成 tRPC 接口（video.generate）
- [x] 后端：实现视频任务查询接口（video.getStatus）
- [x] 后端：实现视频下载和存储逻辑
- [x] 数据库：添加 video_history 表存储视频生成记录
- [x] 前端：创建 VideoGeneration.tsx 页面组件
- [x] 前端：实现文生视频 Tab（描述词输入、时长选择）
- [x] 前端：实现图生视频 Tab（首帧图上传/素材库选择、描述词、时长选择）
- [x] 前端：实现视频预览播放器
- [x] 前端：实现视频下载功能
- [x] 前端：集成视频历史记录
- [x] 前端：在设计板块导航中添加「AI 视频」菜单项
- [x] 测试验证和保存检查点

### 视频功能中的工具选择器支持
- [x] 在 toolCapabilities.ts 中添加 video capability
- [x] 修改 inferCapabilities 识别视频生成工具
- [x] 在 AdminApiKeys 中为「视频生成」类别添加默认工具配置

## 视频历史记录管理功能
- [ ] 分析 AI 效果图历史记录的交互方式（缩略图、预览、删除、重新生成）
- [ ] 后端：实现视频历史记录查询 API（支持分页、排序）
- [ ] 后端：实现视频历史记录删除 API
- [ ] 后端：实现视频重新生成 API（基于历史记录重新生成）
- [ ] 前端：创建视频历史记录卡片组件（与效果图卡片风格一致）
- [ ] 前端：实现视频历史网格布局和加载更多
- [ ] 前端：在历史板块添加「视频历史」Tab
- [ ] 测试验证和保存检查点

## AI 视频功能独立模块化
- [x] 从 DesignTools.tsx 中移除 AI 视频 Tab
- [x] 在 App.tsx 中为 AI 视频添加独立路由 /design/video
- [x] 在设计板块下拉菜单中添加「AI 视频」选项
- [x] 测试验证导航和路由
- [x] 保存检查点

## 视频历史记录集成到历史板块
- [ ] 分析历史板块结构和 AI 效果图历史记录的交互方式
- [ ] 后端：确保视频历史记录 API（list、delete、regenerate）正常工作
- [ ] 前端：创建视频历史卡片组件（与效果图卡片风格一致）
- [ ] 前端：在历史板块添加「视频历史」模块配置
- [ ] 前端：在历史记录过滤中添加视频选项
- [ ] 前端：集成视频历史卡片到历史记录网格
- [ ] 测试验证和保存检查点

## API 密钥管理改名为 AI 工具管理
- [ ] 找出所有提及「API 密钥管理」的位置
- [ ] 更新导航菜单中的模块名称
- [ ] 更新路由和页面标题
- [ ] 测试验证
- [ ] 保存检查点

## 视频生成 UX 修复
- [x] 图生视频：支持从素材库选择图片作为参考素材
- [x] 文生视频：提交新任务前工作区不显示上次生成内容

## 图生视频 - 本地上传入口
- [x] 图生视频首帧图区域增加本地上传按钮（与素材库选择并排）
- [x] 上传图片到 S3 并自动同步到素材库（调用 assets.upload + assets.create）
- [x] 上传完成后自动填入首帧图 URL 并显示预览
- [x] 上传中显示进度状态
- [x] 测试验证并保存检查点

## AI 彩平改名为 AI 平面图
- [x] 定位所有涉及「AI彩平」的代码位置
- [x] 全局替换为「AI平面图」
- [x] 测试验证并保存检查点

## OpenClaw 集成方案网页版本
- [x] 创建 OpenClaw 集成网页（/openclaw 路由）
- [x] 实现快速开始指南交互式页面
- [x] 实现 API 文档浏览器（可复制代码）
- [x] 实现配置生成器（自动生成 skill.yaml）
- [x] 实现在线 Token 生成工具
- [x] 测试验证并保存检查点

## API 管理模块 - 改造 API 与 Webhook 页面
- [x] 读取现有 API 与 Webhook 页面代码
- [x] 设计 api_tokens 表结构（Token、创建时间、过期时间、状态等）
- [x] 实现后端 tRPC 接口：generateOpenClawToken、listTokens、revokeToken
- [x] 改造前端页面为 API 管理模块（Token 管理 + OpenClaw 集成指南）
- [x] 实现 Token 复制、撤销、过期时间显示等交互
- [x] 集成 OpenClaw 集成方案网页到模块中
- [x] 测试验证并保存检查点

## 公开 API 文档页面
- [x] 创建公开 API 文档页面（/api-docs 路由，不需要登录）
- [x] 展示 OpenClaw 三个核心 API 的完整文档
- [x] 提供 API 调用示例和错误处理说明
- [x] 添加 Token 获取指引
- [x] 测试验证并提供公开链接

## API Token 认证修复
- [x] 修改 sdk.ts 中的 authenticateRequest 方法，支持 API Token 认证
- [x] 在 db.ts 中添加 API Token 验证函数
- [x] 修复 hashToken 一致性问题（统一使用 Node.js crypto.createHash）
- [x] 修复 context.ts 区分“无认证信息”和“认证信息无效”两种情况
- [x] 测试 API Token 认证成功（curl 返回正确结果）
- [x] 保存检查点

## API 文档页面更新
- [x] 更新认证说明为正确的 Bearer Token 格式
- [x] 补充完整的 curl 调用示例（三个核心 API）
- [x] 验证并保存检查点

## API Token 调用统计显示
- [x] 在 api_tokens 表中添加 callCount 字段
- [x] 更新 updateApiTokenLastUsed 函数，同时递增 callCount
- [x] 更新 getApiTokensByUserId 函数，返回 callCount 和 lastUsedAt
- [x] 更新前端 Token 列表，显示调用次数和最后使用时间
- [x] 验证并保存检查点

## 修复 API Token 调用次数始终显示 0
- [x] 修复 sdk.ts 中双重哈希问题：updateApiTokenLastUsed 应传入原始 token 而非 tokenHash
- [x] 验证修复效果并保存检查点

## 补充案例调研模块 API 文档
- [x] 梳理案例调研后端接口（benchmark.generate、benchmark.pollStatus、benchmark.refine）
- [x] 在 /api-docs 页面新增案例调研 API 文档区块
- [x] 验证页面显示并保存检查点

## 更新 API 管理模块中的 API 文档
- [x] 定位 Integrations 页面内嵌 API 文档区块
- [x] 补充案例调研三个接口文档
- [x] 验证并保存检查点

## 任务看板增强功能
- [x] 扩展 tasks 表：新增 startDate、progress、parentId 字段
- [x] 更新后端路由：create/update 支持 startDate、progress、parentId，新增 listMyTasks 接口
- [x] 更新任务看板新建/编辑弹窗：完成人选择、开始时间、截止时间、进度
- [x] 任务卡片展示：显示完成人头像、进度条、子任务数量
- [x] 工作台待办面板：分配给我的任务列表 + 甘特图（按天）
- [x] 子任务功能：任务详情中可添加/管理子任务
- [x] 进度标记：可在任务详情中拖动进度滑块
- [x] 3天倒计时提醒：工作台顶部 banner 提醒

## 任务审核人功能
- [x] tasks 表新增 reviewerId 字段并迁移
- [x] listMyTasks 包含审核人待办（进度100%且状态非done）
- [x] tasks.create/update 支持 reviewerId
- [x] 新建/编辑弹窗增加审核人选择
- [x] 工作台待办区分「执行中」和「待我审核」两类任务
- [x] 审核模式下显示「通过审核」按钮，点击标记任务为 done

## 素材库分类体系
- [x] 清空素材库所有数据
- [x] 前端分类 Tab 更新为：参考图片、效果图、施工图纸、材料样板、品牌物料、项目照片、其他
- [x] 上传弹窗增加分类选择下拉框
- [x] 按分类筛选浏览（Tab 切换）
- [x] 验证并保存检查点

## 侧边栏板块改名
- [x] 将「媒体」板块改名为「品牌」

## 任务看板甘特图视图
- [x] 在 TaskKanbanTab 顶部增加看板/甘特图视图切换按预
- [x] 实现甘特图视图渲染（按天显示时间轴、任务条、进度填充）
- [x] 验证并保存检查点

## 任务看板权限控制
- [x] 后端：tasks.create 仅创建者可用
- [x] 后端：tasks.update 仅创建者和任务负责人可用
- [x] 后端：tasks.delete 仅创建者可用
- [x] 前端：非创建者隐藏「新建任务」按预
- [x] 前端：非创建者和任务负责人隐藏编辑/删除按预
- [x] 前端：任务负责人可修改进度和添加子任务

## 任务名字编辑功能
- [x] 任务详情弹窗中任务名字支持点击编辑（创建者和负责人可编辑）
- [x] 子任务名字也支持编辑
- [x] 验证并保存检查点

## 修复子任务名字编辑功能
- [x] 查找子任务渲染位置并添加编辑功能
- [x] 验证修复

## 工作台待办区域调整
- [x] 将待办任务区域移动到最近AI生成上方
- [x] 增加「查看所有成员任务」按钮
- [x] 增加「查看某个成员任务」按钮（下拉选择成员）
- [x] 验证并保存检查点

## Bug 修复 + 甘特图改进（第二轮）
- [x] 修复任务名称编辑功能（点击任务名仍无法进入编辑模式）
- [x] 修复子任务名称编辑功能（同上）
- [x] 甘特图左侧任务名称栏固定（sticky），滚动时不随时间轴移动
- [x] 甘特图任务名称悬浮 tooltip 显示全称
- [x] 成员视图甘特图按项目分配不同颜色（同一项目同色）
- [x] 验证并保存检查点

## 项目文档本地文件上传
- [x] 分析现有项目文档模块（Documents/ProjectDocuments）代码结构
- [x] 后端：新增 documents.uploadFile 接口（接收文件，上传到 S3，存入 documents 表）
- [x] 后端：新增 documents.deleteFile 接口（删除文档）
- [x] 前端：文档列表页添加「上传文件」按钮，支持多文件选择和拖拽
- [x] 前端：上传时显示「同步到素材库」复选框
- [x] 前端：上传进度状态显示（实时状态图标）
- [x] 验证并保存检查点

## 修复上传功能 + 飞书文档链接
- [x] 诊断项目文档页上传功能不显示的原因（空状态早期返回导致上传区块被跳过）
- [x] 修复上传功能（移除早期返回，始终渲染项目文件区块）
- [x] 后端：复用 documents.create 接口存储飞书链接（fileUrl 存储链接地址）
- [x] 前端：在项目文档页添加「飞书链接」按钮和 Dialog
- [x] 前端：飞书链接在文件列表中用蓝色图标区分，点击可跳转到飞书
- [x] 验证并保存检查点

## 通用 URL 收藏 + AI 自动分析
- [x] 后端：新增 documents.analyzeUrl 接口（抓取页面内容 + AI 提取标题/摘要/关键词/类型）
- [x] 数据库：文档表新增 aiSummary / aiKeywords / urlMeta 字段存储分析结果
- [x] 前端：将「飞书链接」 Dialog 扩展为「添加链接」，支持任意 URL
- [x] 前端：粘贴 URL 后自动触发 AI 分析，显示加载状态
- [x] 前端：分析完成后预填标题、类型，并展示摘要和关键词供用户确认
- [x] 前端：文件列表中链接条目展示 AI 摘要和关键词标签
- [x] 验证并保存检查点

## 甘特图修复（第三轮）
- [x] 诊断「所有成员」视图甘特图闪退原因（日期计算在每帧重建、查询无 staleTime）
- [x] 修复闪退问题（日期范围全部移入 useMemo，查询加 staleTime + refetchOnWindowFocus:false）
- [x] 甘特图时间条上显示任务负责人名称（成员视图下显示）
- [x] 左侧固定名称栏也显示成员名称（蓝色小字）
- [x] 验证并保存检查点

## 项目看板甘特图修复
- [x] 修复项目看板甘特图闪退（日期计算移入 useMemo，动态时间窗口）
- [x] 项目看板甘特图显示任务负责人名称（左侧名称栏和时间条内均显示）
- [x] 验证并保存检查点

## 个人任务功能
- [x] 数据库：新增 personal_tasks 表（id, userId, title, notes, priority, status, startDate, dueDate, createdAt, updatedAt）
- [x] 后端： personalTasks.list / create / update / delete 路由（protectedProcedure，仅返回自己的任务）
- [x] 前端：工作台待办面板新增「个人」按钮（与「我的」「所有成员」「指定成员」并列）
- [x] 前端：个人任务列表视图（含状态筛选、优先级标签、完成勾选）
- [x] 前端：个人任务甘特图视图（复用 GanttView 组件）
- [x] 前端：新建个人任务 Dialog（标题、备注、优先级、开始/截止日期）
- [x] 验证个人任务不在「所有成员」和「指定成员」视图中显示（后端 protectedProcedure 仅返回当前用户自己的任务）
- [x] 验证并保存检查点

## 任务名称点击跳转功能
- [x] 分析工作台列表和甘特图中任务点击行为及权限逻辑
- [x] 列表视图：点击项目任务名称，弹出任务详情/编辑 Dialog（含状态修改、负责人、日期等）
- [x] 列表视图：点击个人任务名称，弹出个人任务编辑 Dialog
- [x] 甘特图：点击左侧名称栏或时间条弹出任务详情 Dialog
- [x] 权限控制：创建者/负责人/管理员可编辑，其他人只读
- [x] 验证并保存检查点

## 任务自动状态更新
- [x] 后端：新增 tasks.applyAutoStatus 接口（根据 startDate 和 approval 自动更新状态）
- [x] 前端：查询任务列表后自动调用 applyAutoStatus 更新状态
- [x] 后端：定时任务（可选）每小时批量更新过旧任务状态
- [x] 验证并保存检查点

## 任务自动状态更新修复
- [x] 后端：修复 applyAutoStatus 逻辑（开始日期当天即触发，比较日期部分而非精确时间）
- [x] 后端：applyAutoStatus 默认查询所有未完成任务（不限 taskIds），确保全量更新
- [x] 前端：Home.tsx 挂载时全量触发（不传 taskIds），更新后刷新任务列表
- [x] 前端：ProjectDetail.tsx 项目任务看板加载后也触发 applyAutoStatus
- [x] 验证并保存检查点

## 任务权限限制
- [x] 数据库：tasks 表新增 progressNote（text）字段
- [x] 后端：新增 tasks.submitProgress 接口（负责人提交进度）
- [x] 后端：tasks.update 接口增加权限检查，负责人只能更新 progress/progressNote
- [x] 前端：ProjectDetail.tsx 任务详情弹窗中，负责人隐藏状态下拉编辑，显示提交进度表单
- [x] 前端：Home.tsx 任务弹窗中，负责人隐藏状态编辑，显示提交进度表单
- [x] 项目创建者保留完整状态编辑权限
- [x] 验证并保存检查点

## Bug 修复：AI 效果图生成超时（Failed to fetch）
- [x] 数据库：新增 rendering_jobs 表
- [x] 后端：rendering.generate 改为异步模式（立即返回 jobId，后台生成）
- [x] 后端：新增 rendering.pollJob 接口（轮询生成状态）
- [x] 前端：DesignTools.tsx 改为提交后轮询结果，显示进度状态
- [x] 验证并保存检查点

## Bug 修复：登录后跳转回登录页
- [x] 根本原因：Express 未设置 trust proxy，生产环境 req.protocol 返回 http，导致 cookie 以 secure=false 设置，浏览器拒绝存储
- [x] 修复：在 server/_core/index.ts 中添加 app.set("trust proxy", 1)
- [x] 验证并保存检查点

## Bug 修复：OpenClaw API 认证失败
- [x] 修复 openclawApi.ts 中间件：支持 sk_ 前缀 token（api_tokens 表）和旧版 nplus1_ 前缀 key 双认证
- [x] 验证并保存检查点

## Bug 修复：rendering API 接口缺失与文档不一致
- [x] 后端：/api/v1/ai/render 改为异步模式（立即返回 jobId）
- [x] 后端：新增 GET /api/v1/ai/render/history 历史查询接口
- [x] 后端：新增 GET /api/v1/ai/render/:jobId 轮询接口
- [x] 前端：ApiDocs.tsx 更新效果图 API 文档（异步两步流程、轮询示例代码）
- [x] 验证并保存检查点

## API 文档：Node.js 和 Python 完整调用示例
- [x] ApiDocs.tsx 新增「完整调用示例」区域（语言切换 Tab：Node.js / Python）
- [x] Node.js 示例：认证、项目列表、任务查询、AI 效果图生成（异步轮询）、案例调研报告生成
- [x] Python 示例：认证、项目列表、任务查询、AI 效果图生成（异步轮询）、案例调研报告生成
- [x] 验证并保存检查点

## 功能：任务审核通过按钮
- [x] 后端：新增 tasks.approveTask 接口（设置 approval=true，status=done）
- [x] 前端：ProjectDetail.tsx 任务详情弹窗中，审核人看到「通过审核」按钮
- [x] 前端：Home.tsx 任务详情弹窗中，审核人看到「通过审核」按钮
- [x] 验证并保存检查点

## 功能：会议纪要实时录音转录
- [x] 前端：录音 UI 组件（开始/暂停/停止按钮、录音时长、跨动画效果）
- [x] 前端：使用 MediaRecorder API 分段录音（15 秒一段）并上传到 S3
- [x] 后端：复用现有 meeting.transcribe 接口（Whisper）处理每段音频
- [x] 前端：实时将转录文字追加到会议内容文本框
- [x] 前端：录音进行中禁用「生成纪要」按钮，停止后可立即生成
- [x] 验证并保存检查点

## 功能：会议纪要基本信息字段
- [x] 前端：添加会议名称输入框（含图标）
- [x] 前端：添加会议地点输入框（含图标）
- [x] 前端：添加参会人员输入框（含图标）
- [x] 后端：generateMinutes 接口支持 meetingTitle、meetingLocation、meetingAttendees 字段
- [x] 后端：将新字段传入 AI 提示词，生成纪要时包含完整会议信息
- [x] 验证并保存检查点

## 功能：会议纪要参会人员多选
- [x] 前端：构建 AttendeeSelector 组件（内部成员多选 + 外部客户手动添加）
- [x] 前端：调用 tasks.listTeamMembers 获取团队成员列表供选择
- [x] 前端：已选人员以 Tag 形式展示，可逐个删除（外部客户显示琥珀色标签）
- [x] 前端：替换 MeetingMinutes.tsx 中的参会人员文本输入框
- [x] 后端：序列化参会人员数组为可读字符串传入 AI 提示词
- [x] 验证并保存检查点

## Bug 修复：会议纪要录音功能
- [x] 排查录音分段上传 S3 失败原因
- [x] 修复：btoa 对二进制音频数据抛 RangeError，改用 FileReader.readAsDataURL 安全转换
- [x] 修复：mimeType 带参数（audio/webm;codecs=opus）导致文件名后缀错误，改为裁剪主类型
- [x] 修复：voiceTranscription.ts 不再依赖 S3 返回的 content-type，改为从 URL 路径推断扩展名
- [x] 修复：录音错误被静默吐掉，改为显示 toast 错误提示
- [x] 修复：停止录音后按鈕立即可点导致 transcript 为空，添加 pendingSegments 计数器，转录完成前禁用按鈕
- [x] 验证并保存检查点

## 功能：会议纪要录音文件下载
- [x] 累积所有录音分片到 fullRecordingChunksRef，保留完整录音数据
- [x] 停止录音后生成可下载的 Blob URL
- [x] 在录音控制区显示「下载录音」按鈕，文件名包含会议名称和日期
- [x] 页面离开或重新开始录音时释放 Blob URL 内存
- [x] 验证并保存检查点

## 功能：会议纪要与录音联合存档
- [x] 查看 schema，复用现有 documents 表（type=minutes）存档纪要
- [x] 数据库：documents 表添加 audioUrl、audioKey 字段并迁移
- [x] 后端：generateMinutes 接口支持 audioUrl/audioKey 输入，有 projectId 时自动写入 documents 表
- [x] 前端：生成纪要前先上传录音到 S3，再一并传入 generateMinutes 存档
- [x] 前端：生成按鈕在已关联项目时显示「生成并存入文档库」
- [x] 前端：纪要生成后展示绿色存档成功提示，含「查看文档库 →」跳转链接
- [x] 前端：ProjectDetail.tsx 文档库列表为 minutes 类型条目显示录音下载按鈕（话筒图标）
- [x] 验证并保存检查点

## Bug 修复：AI 平面图彩平图未显示
- [ ] 排查生成接口调用是否成功
- [ ] 排查图片 URL 是否正确返回
- [ ] 排查前端图片展示逻辑
- [ ] 修复并验证彩平图正常显示
- [ ] 保存检查点

## 功能：演示文稿 AI 工具选择 + PPT 预览
- [x] 前端：左侧参数区添加 AiToolSelector（capability=document）
- [x] 前端：生成按钮传入 toolId 参数
- [x] 后端：presentation.generate 接口支持 toolId 参数
- [x] 后端：invokeLLMWithUserTool 支持按 toolId 选择指定工具
- [x] 前端：生成结果区嵌入 Office Online Viewer iframe 预览 PPT
- [x] 验证并保存检查点

## Bug 修复：演示文稿 PPT 预览失败
- [x] 诊断原因：Office Online Viewer 嵌套 iframe 导致浏览器同源策略限制，无法正常渲染
- [x] 改用自定义 React 幻灯片预览组件，直接渲染幻灯片数据（标题、要点、配图）
- [x] 后端在 done 状态中返回 slides 数组（含 imageUrl）
- [x] 前端支持翻页导航（上一页、下一页、圆点导航）
- [x] 验证并保存检查点

## 功能：PPT 版式全面改进 + 出品标准版式管理
- [x] PPT：新增 quote（大字引言）版式
- [x] PPT：新增 comparison（左右对比）版式
- [x] PPT：新增 timeline（时间轴）版式
- [x] PPT：新增 data_highlight（数据大字展示）版式
- [x] PPT：优化封面 cover — 全出血配图 + 半透明蒙层 + 白字
- [x] PPT：section_intro 支持右侧配图
- [x] PPT：配色节奏 — 深色版式与浅色版式交替使用
- [x] PPT：增加引号装饰符、大号数字编号、几何色块等装饰元素
- [x] PPT：更新 AI 提示词，将新版式加入可选列表
- [x] 出品标准：新建「演示文稿版式标准」标签页，可视化展示全部 10 种版式
- [x] 出品标准：每种版式展示小预览、使用场景、内容要素和配色说明
- [x] 出品标准：页面底部添加版式使用规则说明卡片
- [x] 验证并保存检查点

## 功能：AI 学习版式 + 演示文稿版式包选择
- [x] 数据库：新建 layout_packs 表（id, userId, name, description, sourceType, thumbnails, styleGuide, slides, status, createdAt）
- [x] 后端：layoutPacks.upload 接口（接收 PPT/图片/PDF，上传 S3）
- [x] 后端：layoutPacks.extract 接口（AI 分析文件，提取版式特征，生成版式包）
- [x] 后端：layoutPacks.list / delete 接口
- [x] 前端：Standards.tsx 版式标准页新增「AI 学习版式」区域（上传入口、提取进度、版式包卡片）
- [x] 前端：版式包卡片展示缩略图、版式名称、幻灯片数量、AI 提取的风格描述
- [x] 前端：Presentation.tsx 新增版式包选择器（默认内置版式 / 自定义版式包）
- [x] 后端：presentation.generate 支持 layoutPackId，按版式包风格生成 PPT
- [x] 验证并保存检查点

## Bug 修复：AI 版式学习上传失败（413 PayloadTooLarge）
- [x] 后端：新增 multipart/form-data 上传端点 /api/upload/layout-pack，绕过 tRPC JSON body 限制
- [x] 前端：Standards.tsx 改用 FormData + fetch 直接上传文件，不经过 base64 编码
- [x] 后端：提高 body-parser 限制到 200mb 作为保底（兼容其他模块）
- [ ] 验证大文件（>50MB）上传成功

## Bug 修复：AI 版式提取处理失败
- [x] 排查原因：LLM API 不支持 file_url 类型，导致 choices[0] 为 undefined
- [x] 修复：改用 pdftoppm 将 PDF/PPTX 转为截图，再以 image_url 方式传给 LLM 分析
- [x] 新增 layoutPacks.retry 接口，失败的版式包可一键重试
- [x] 前端卡片新增「重试」按鈕
- [x] 验证并保存检查点

## Bug 修复：演示文稿选择版式包后未应用到 PPT
- [x] 排查前端 Presentation.tsx 正确传递 layoutPackId
- [x] 排查后端 presentation.generate 正确读取并查询版式包数据
- [x] 根本原因：PPT 生成时配色/字体常量硬编码，未读取版式包的 colorPalette/typography
- [x] 修复：用版式包配色覆盖 C 常量，用版式包字体覆盖 F 常量
- [x] 增强 LLM 提示词，包含具体配色和版式偏好指导
- [x] 验证并保存检查点

## Bug 修复：演示文稿预览显示旧版本
- [ ] 排查 Presentation.tsx 预览区域是否缓存了旧的 slides 数据
- [ ] 修复预览在新生成后正确刷新显示最新版本

## Bug 修复：版式包未出现在出品标准版式标准中
- [ ] 排查 Standards.tsx 版式标准 Tab 是否有展示版式包的逻辑
- [ ] 在演示文稿版式标准 Tab 中集成版式包列表展示和预览功能

## 重设计：演示文稿版式标准页面（版式包并列展示）
- [x] 内置版式作为「内置版式包」与 AI 学习版式包并列展示，统一用版式包卡片形式
- [x] AI 版式包可点开查看每个版式详情（与内置版式 LayoutCard 一致的卡片形式）
- [x] 版式标准 Tab 改为版式包列表视图（选中一个包后展示其版式详情）

## 改进：AI 版式学习提取逻辑（Lovart 方向）
- [x] 均匀采样：整份文件均匀取最多 10 张截图（替代原来只取前 3 页）
- [x] 视觉参考描述：AI 描述「每张截图看起来像什么」，而非只提取参数
- [x] 版式意图映射：每个版式明确映射到内置版式 ID（cover/toc/case_study 等）
- [x] 改进 LLM prompt：加入内置版式 ID 列表和内容建议，输出 mappedLayoutId + visualDescription + contentSuggestion
- [x] 更新 JSON schema：新字段结构，兼容旧数据
- [x] 前端 AiLayoutSlideCard 展示新字段（版式标签 + 视觉描述 + 适用场景）
- [x] 保存检查点

## 功能：图文排版模块（品牌板块）
- [x] 数据库：新建 graphic_style_packs 表（版式包：id, userId, name, sourceType, thumbnailUrl, styleGuide, status, createdAt）
- [x] 数据库：新建 graphic_layout_jobs 表（排版任务：id, userId, packId, docType, pageCount, contentText, assetUrls, pages, status, errorMessage, createdAt）
- [x] 后端：graphicStylePacks router（list/create/delete/retry）
- [x] 后端：graphicLayout router（generate/status/list/delete/updateTextLayer）
- [x] 后端：multipart 上传端点 /api/upload/layout-pack（复用现有端点）
- [x] 后端：multipart 上传端点 /api/upload/graphic-asset（复用现有端点）
- [x] 后端：AI 提取版式风格（均匀采样截图，视觉描述 + 配色 + 排版规律）
- [x] 后端：AI 生成图文排版（LLM 规划每页排版结构 + 图像生成 API 生成每页图片）
- [x] 前端：MediaLayout.tsx 页面（三列布局：版式包管理 / 内容输入 / 生成预览）
- [x] 前端：版式包上传与展示（支持图片/PDF，AI 提取后展示风格卡片）
- [x] 前端：内容输入区（文档类型选择、页数、标题、文字描述、素材图上传）
- [x] 前端：生成预览区（图片展示、文字层可点击编辑、缩略图导航）
- [x] 前端：App.tsx 注册路由 /media/layout
- [x] 前端：DashboardLayout.tsx 品牌板块添加「图文排版」导航入口
- [x] 测试：18 项 Vitest 测试全部通过
- [x] 保存检查点

## Bug 修复：图文排版模块问题修复
- [x] 修复生成结果文字乱码（改为纯图像底图+前端 HTML 文字叠加方案）
- [x] 修复文字层无法编辑（改为点击文字本身即可进入编辑模式）
- [x] 修复图面混乱重叠（AI 只生成纯视觉底图，不含文字）
- [x] 新增常用图幅选项（3:4/4:3/1:1/16:9/9:16/A4/A3）
- [x] 测试验证：18 项 Vitest 测试全部通过
- [x] 保存检查点

## Bug 修复 + 功能：图文排版第二轮改进
- [x] 彻底修复字体混乱叠加：纯色/几何版式不调用图像 API，只有照片版式才调用图像 API，且 prompt 只描述照片场景
- [x] 新增 AI 工具选择：在图文排版左侧面板生成按鈕上方添加 AiToolSelector（capability="image_generation"）
- [x] 测试验证：18 项 Vitest 测试全部通过
- [x] 保存检查点

## Bug 修复：/admin/ai-tools 页面 API 查询错误
- [x] 排查服务器日志，定位返回 HTML 而非 JSON 的原因
- [x] 修复根本原因：update mutation 中 accessKeyId 逻辑被错误嵌套在 apiKey 判断内，导致括号关闭位置错误
- [x] 验证：18 项测试全部通过，TSC 无错误
- [x] 保存检查点

## Bug 修复：图文排版 AI 工具选择器只显示内置工具
- [x] 排查根本原因：capability="image_generation" 与数据库中工具的 capabilities 字段不匹配（数据库存的是 "rendering"）
- [x] 修复：将 AiToolSelector 的 capability 改为 "rendering"，Gemini 3、即梦等工具均可被列出和选择
- [x] 验证：TSC 无错误，服务器热更新已生效
- [x] 保存检查点

## 功能重构：图文排版第三轮改进
- [x] 研究 Lovart 品牌手册生成方式，参考最佳实践
- [x] 重构生成方案：LLM 直接生成完整 HTML/CSS 页面，前端用 iframe 渲染，彻底解决文字重叠和比例问题
- [x] 版式学习上传：支持多图同时选择（multiple）和文件夹上传（webkitdirectory）
- [x] 数据库新增 htmlPages 字段存储 LLM 生成的 HTML 页面
- [x] 测试验证：18 项 Vitest 测试全部通过
- [x] 保存检查点

## 功能重构：图文排版第四轮 - 整页图像生成 + Inpainting 编辑
- [x] 确认图像生成 API 的 inpainting 调用方式（originalImages + mask）
- [x] 后端：LLM 规划排版并输出文字块坐标（textBlocks: [{text, x, y, width, height, fontSize, color}]）
- [x] 后端：图像 API 生成整页图片（文字、色块、图形、照片都在图片内）
- [x] 后端：新增 inpainting 接口（接收 jobId, pageIndex, blockIndex, newText，生成 mask，调用 inpainting API）
- [x] 前端：图片展示时叠加透明可点击文字区域（根据 textBlocks 坐标）
- [x] 前端：点击文字区域弹出编辑框，输入新文案后调用 inpainting 接口
- [x] 前端：inpainting 完成后更新该页图片
- [x] 测试验证并保存检查点

## 功能：图文排版导出 PDF
- [x] 后端：安装 pdfkit，新增 graphicLayout.exportPdf 接口（下载所有页面图片并合并为 PDF）
- [x] 后端：支持自定义图幅尺寸（3:4/4:3/1:1/16:9/9:16/A4/A3 对应不同页面尺寸）
- [x] 前端：预览区右上角添加「导出 PDF」按钮（仅 done 状态显示）
- [x] 前端：点击后显示 loading 状态，完成后自动触发浏览器下载
- [x] 测试验证并保存检查点

## 功能：图文排版导出图片
- [x] 后端：新增 graphicLayout.exportImages 接口（将所有页面图片打包为 ZIP 上传 S3）
- [x] 前端：预览区导航栏添加「导出图片」按钮（与「导出 PDF」并列）
- [x] 前端：点击后显示 loading 状态，完成后自动触发 ZIP 文件下载
- [x] 测试验证并保存检查点

## 功能：图文排版使用说明弹窗
- [x] 在 MediaLayout.tsx 右上角添加问号按钮（HelpCircle 图标）
- [x] 编写图文排版完整使用说明内容（分步骤：上传参考、填写内容、生成、编辑、导出）
- [x] 弹窗内容用分节排版，包含功能亮点和操作提示
- [x] 保存 checkpoint

## 功能：图文排版素材图重构（按页/按类型）
- [x] 后端：更新 generate 接口 assetConfig 数据结构（支持 per_page 和 by_type 两种模式）
- [x] 后端：生成逻辑按页选取对应素材组（每页最多5张），by_type 模式时 AI 在 prompt 中描述各类型素材供选择
- [x] 前端：素材图区域新增「按页上传」和「按类型文件夹」两种模式切换
- [x] 前端：按页模式下每页独立上传区域（最多5张），按类型模式下支持上传文件夹并自动按文件夹名分组
- [x] 前端：素材组预览和删除管理
- [x] 测试验证并保存检查点

## Bug 修复：图文排版 by_type 素材取用逻辑
- [x] 后端：by_type 模式改为先让 LLM 根据当前页主题选择最合适的文件夹，再从该文件夹取前 5 张（而非整体合并取前5张）
- [x] 测试验证并保存检查点

## Bug 修复：图文排版使用说明弹窗触发全局帮助
- [x] 排查原因：DashboardLayout 全局问号按钮在图文排版页面时显示默认帮助内容
- [x] 将图文排版专属说明注册到 HelpGuide.tsx 的 /media/layout 路由，全局问号按钮在图文排版页面时自动显示专属说明
- [x] 保存 checkpoint

## Bug 修复：index.css HMR 重载失败
- [x] 排查原因：HelpGuide.tsx 中中文双引号导致 Babel 字符串截断，重写文件已修复
- [x] 修复并验证 Vite HMR 正常重载
- [x] 保存 checkpoint

## 功能：团队管理 - 任务视图
- [x] 后端：admin.getMemberTaskStats 接口（按成员汇总：总任务数、已完成、进行中、提前完成、延期完成、逆期未完成）
- [x] 后端：admin.analyzePerformance 接口（用 invokeLLMWithUserTool 生成员工表现分析报告）
- [x] 前端：团队管理页面新增「任务视图」 Tab（与成员列表并列）
- [x] 前端：任务视图展示成员统计卡片（头像、姓名、各类任务数量、完成率、逆期率）
- [x] 前端：任务视图展示汇总图表（recharts 柱状图：各成员完成/延期/进行中对比）
- [x] 前端：AI 分析员工表现按钮（选择 AI 工具，调用 analyzePerformance，展示分析报告）
- [x] 测试验证并保存 checkpoint

## 功能：团队管理任务视图 - AI 平台使用统计
- [x] 查看现有数据表，确认 AI 使用数据来源（aiToolLogs + generationHistory）
- [x] 后端：新增 admin.getMemberAiStats 接口（按成员汇总：AI 工具调用次数、各工具分布、成果生成数）
- [x] 前端：任务视图新增「AI 使用」 Tab，展示成员统计卡片（调用次数、成果数、平均耗时、各模块分布）
- [x] 前端：新增 AI 使用对比图表（recharts 柱状图：各成员 AI 调用次数对比）
- [x] 测试验证并保存 checkpoint

## 功能：案例调研报告嵌入案例图片
- [x] 后端：Phase 2 新增图片搜索（Tavily images），为每个案例搜索 1-2 张图片 URL
- [x] 后端：Phase 3 生成报告时，在每个案例章节 prompt 中注入图片 URL，让 LLM 用 Markdown 图片语法嵌入
- [x] 前端：ReportMarkdown 渲染器添加 CustomImage 组件（圆角、最大高度 256px、加载失败自动隐藏）
- [x] 测试验证并保存 checkpoint

## Bug 修复：案例调研报告生成无结果
- [x] 排查报告生成失败原因（用户离开页面导致组件卸载，报告内容丢失）
- [x] 将 benchmarkJobId 持久化到 localStorage，页面重新加载时自动恢复轮询和 isGenerating 状态

## Bug 修复：即梦（Jimeng）AI 效果图功能不可用
- [ ] 排查即梦功能失败原因（日志、API 调用、错误信息）
- [ ] 修复并验证即梦功能正常

## 功能优化：案例调研案例多样性
- [x] 分析当前搜索逻辑，找到导致重复的原因（未从需求提取关键词，且无排除历史案例）
- [x] 新增 Phase 0：从需求描述中提取 4-6 个设计维度关键词，用于约束案例选择
- [x] 新增历史案例排除：查询用户最近 8 次的历史案例，在 prompt 中明确要求排除
- [x] 新增轮换多样性方向：8 个方向轮换（地域、年代、规模、奖项等）
- [x] 测试验证并保存 checkpoint

## 功能：图文排版生成记录
- [x] 分析图文排版后端实现，找到生成完成的时机
- [x] 在 generateGraphicLayoutAsync 生成完成后保存 generation_history（module = "layout_design"）
- [x] 在 History.tsx 添加 layout_design 模块配置（琥珀色主题），支持图片缩略图展示
- [x] 点击卡片跳转到图文排版页面，过滤器添加图文排版选项
- [x] 测试验证并保存 checkpoint

## Bug 修复：即梦 AI 效果图不可用
- [x] 检查即梦 API 配置：数据库 provider 字段为 null，已更新为 jimeng
- [x] 对照文档修复接口：req_key 由 jimeng_t2i_v3.1 改为 jimeng_t2i_v31
- [x] 修复 Action：提交改为 CVSync2AsyncSubmitTask，查询改为 CVSync2AsyncGetResult，version=2022-08-31
- [x] 修复 status 字段：改为字符串判断（"done"/"failed"），修复 image_urls 字符串数组转换

## 功能：即梦四大功能接入（图生图、视频生成、交互编辑、智能超清）
- [ ] 查看即梦 API 文档：图生图（i2i）、视频生成（t2v/i2v）、交互编辑（inpainting）、智能超清（upscale）
- [ ] 后端：volcengine.ts 实现四个接口的调用逻辑
- [ ] 后端：routers.ts 添加对应 tRPC 路由
- [ ] 前端：AI 效果图页面添加四个功能的 UI 入口和交互
- [ ] 测试验证并保存 checkpoint

## API 调用统计页面
- [x] 后端：aiTools.getCallStats 路由（按工具、按日期、按操作类型统计调用次数/成功率/耗时）
- [x] 前端：AI 工具管理模块新增「调用统计」标签页
- [x] 前端：各工具调用总量、成功/失败分布图表
- [x] 前端：按日期趋势折线图（近 7 天/30 天）
- [x] 前端：按操作类型分类统计（效果图、对标调研、彩平、视频等）
- [x] 前端：最近失败记录列表（含错误信息）

## 调用统计 - 按成员维度视图
- [x] 后端：getAiToolStatsByUser DB helper（按用户统计调用次数/成功率/常用工具/常用功能）
- [x] 后端：tRPC aiTools.getStatsByUser 路由
- [x] 前端：AiToolStats.tsx 新增「按成员」 Tab
- [x] 前端：成员排行榜卡片（总调用量、成功率）
- [x] 前端：每位成员的工具使用分布横向柱状图
- [x] 前端：成员详情展开（点击成员查看其调用明细）
- [x] 测试：getAiToolStatsByUser 单元测试

## 生成记录 - 显示图文排版成果
- [x] 读取生成记录页面现有结构和图文排版数据格式
- [x] 修复 mediaRouter.generate 中 outputContent 写入 null 的 bug
- [x] 在生成记录中为 media_* 模块添加封面图预览（TileCard）
- [x] 内容弹窗结构化展示（封面图 + 标题 + 摘要 + 正文 + 标签）
- [x] 复制按鈕输出可读文本（解析 JSON）
- [x] 保存检查点

## Bug 修复：案例调研每次生成相同固定案例
- [x] 排查根本原因：Phase 1 prompt 中用 Apple Park/腾讯滨海大厦/华为松山湖作为示例，LLM 把示例当推荐案例
- [x] 修复：将示例改为明确禁止列表，并加强“选案必须与需求匹配”约束
- [x] 保存检查点

## Bug 修复：案例调研搜索结果只返回建筑案例
- [x] 查找 Phase 1 prompt 和 tavily.ts 中硬编码的“建筑项目”限制
- [x] 移除 Phase 1 prompt 中的 diversityHints、建筑媒体限制、建筑项目要求
- [x] 移除 tavily.ts 中搜索查询硬编码的 “建筑设计”/“architecture design”/“architecture interior design”后缀
- [x] 保存检查点

## Bug 修复：案例调研历史成果无法显示图片 + 继续编辑功能
- [x] 排查根本原因：BenchmarkChainItem 用 pre 标签渲染，Markdown 图片语法被当纯文本显示
- [x] 修复：将 pre 替换为 ReportMarkdown，图片、链接、标题均可正常渲染
- [x] 在 TileCard 卡片添加「在报告模块中继续编辑」快捷按鈕（跳转到 /design/planning?historyId=xxx）
- [x] 保存检查点

## 案例调研 - 优先近三年项目案例
- [x] Phase 1 prompt 加入时间约束（优先 2022 年至今竣工或公开发布的项目）
- [x] tavily 搜索查询加入年份关键词（中文查询加 currentYear-1，英文查询加近三年年份），并增加无年份备用策略
- [x] 保存检查点

## 提升案例调研链接准确性
- [x] 分析根本原因：图片搜索和链接搜索完全独立，来源不一致；非设计媒体链接分数过低仍被返回
- [x] 修复：图片搜索改为使用与链接搜索相同的可信域名限制
- [x] 提高低分阈値（从 0.3 升至 0.8），不达标则返回 gooood/archdaily 搜索页
- [x] 屏蔽非设计媒体（TripAdvisor、新浪、bilibili 等），并对其降分
- [x] 图片搜索加入 banner 过滤，中文项目自动识别并优先使用 gooood
- [x] 保存检查点

## 案例调研报告图片点击跳转来源网页
- [x] 分析图片 URL 和案例链接的关联方式
- [x] 后端：将图片格式改为 Markdown 链接包裹图片 [![名称](图片URL)](案例URL)
- [x] 前端：CustomImage 添加 hover 效果和 tooltip，提示可点击查看来源
- [x] 保存检查点
- [x] 修复案例调研报告图片点击无法跳转来源链接的问题
- [x] 修复图片跳转链接不正确的问题：改用 Tavily result.images 并绑定真实来源页 URL
- [x] 去掉案例调研 prompt 中的建筑限定词（Phase 0/1/3 及 refine 共 3 处）
- [x] 将图片搜索深度升级为 advanced 模式，提升图片数量和质量
- [x] AI 分析图：新增 analysis_image_prompts 表（存储材质/软装内置提示词）并执行迁移
- [x] AI 分析图：后端 analysisImage router（submit/pollJob）及 analysisPrompts CRUD
- [x] AI 分析图：前端 DesignAnalysis.tsx 页面（上传图片、选工具、选类型、生成）
- [x] AI 分析图：出品标准页面新增「分析图提示词」Tab
- [x] AI 分析图：注册路由、导航项、首页快捷入口
- [x] AI 分析图生图工具选项加入 Gemini 3 支持
- [x] 修复 AI 分析图参考图显示不完整（被裁切）
- [x] 修复 AI 分析图调用 Gemini 3 生成失败
- [x] AI 分析图生成结果自动保存到历史记录
- [x] 修复 AI 效果图 Gemini 3 无法调用的问题
- [x] 修复 Gemini Pro 预览版不支持 aspectRatio 导致 400 错误
- [x] AI 工具配置界面为 Gemini 模型新增"模型名称"输入框
- [x] 增加 Gemini 模型结果返回等待时间（改为 flash 模型）
- [ ] 修复即梦 AI 工具：根据最新火山引擎文档更新 req_key

## AI 分析图功能增强
- [x] AI 分析图：增加图片比例/尺寸选择（1:1、4:3、3:2、16:9 等）
- [x] AI 分析图：增加生成数量选择（1张 / 3张）
- [x] AI 分析图：支持多图并行生成与展示

## API 文档更新
- [x] 更新 AI 分析图 API 文档（新增 aspectRatio、count、pollJobs 参数）
- [x] 更新图文排版 API 文档（反映最新接口参数）

## 待修复问题
- [x] 图文排版版式包学习：上传图片失败（修复 hooks 规则违规，将 trpc.useUtils() 移到组件顶层）
- [x] API 文档页面无法打开（已确认开发预览正常，生产域名需重新发布）

## 图文排版版式学习修复
- [x] 修复 extractGraphicStylePackAsync：用 fetch 替换 https.get（支持重定向）
- [x] 修复 extractGraphicStylePackAsync：图片转换失败时直接报错（不再静默 fallback）

## 图文排版版式学习与出品标准
- [x] 加强版式学习 prompt，使配色/排版更忠实于参考图（减少默认模板偏差）
- [x] 将图文排版默认提示词移入“出品标准”，支持查看和编辑

## 图文排版版式学习 Prompt 改进（Lovart 方法）
- [x] 改进版式学习提取 prompt：从“规则列表”改为“设计师视角的自由描述”
- [x] 改进生成时的 styleGuide 使用方式：作为视觉 DNA 注入而非约束规则

## 图文排版版式学习彻底重构（参考图→提示词→生图）
- [x] 后端：新增 extractStylePrompt 接口（支持 packId 或 imageUrls 输入，使用 gemini-3-flash-preview）
- [x] 后端：invokeLLM 支持传入 model 参数
- [x] 后端：generate 接口新增 stylePrompt 参数，generateGraphicLayoutAsync 优先使用 stylePrompt
- [x] 后端：用户描述中的配色/版式要求优先级高于参考风格（覆盖 styleGuideHint）
- [x] 前端：版式包区域新增"提取风格提示词"按钮和可编辑文本框
- [x] 前端：生成时优先传 stylePrompt，兼容旧版 packId 流程
- [x] 修复背景色默认值（从黑色改为中性白/浅灰）
- [x] 修复 AI 自动填充未提供文字的问题（prompt 明确禁止）

## 图文排版历史记录功能完善
- [ ] 历史记录点击图文排版记录后显示详情弹窗（查看所有页图片）
- [ ] 详情弹窗支持"继续编辑"（跳转到图文排版页并预填参数）
- [ ] 详情弹窗支持关联项目（选择项目后更新 projectId）
- [ ] 详情弹窗支持保存到素材库（将生成图片批量保存到素材库）

## 图文排版历史记录交互增强
- [x] 历史记录点击展开详情面板（缩略图预览、参数信息、操作按钮）
- [x] 「查看排版」按钮：加载该记录到中间预览区
- [x] 「继续编辑」按钮：恢复所有参数（文档类型、比例、页数、标题、内容描述）到左侧表单
- [x] 「关联项目并保存到素材库」Select：选择项目后自动保存到素材库并关联
- [x] 「保存到素材库」按钮：将所有页面图片批量保存到素材库
- [x] 后端：graphicLayout.saveToAssets 接口（批量保存所有页图片到素材库，支持 projectId）
- [x] 后端：graphicLayout.updateJob 接口（更新 projectId 关联）

## Bug 修复：AI 效果图 PNG 格式支持
- [x] 修复后端硬编码 mimeType 为 image/jpeg 的问题（应根据实际文件类型动态设置）
- [x] 前端上传时传递 contentType 字段到后端
- [x] 验证 PNG/JPEG/WEBP 等格式均可正常上传和生成

## AI 效果图：多素材图片上传支持
- [x] 后端：generate 接口新增 materialImageUrls 数组参数（支持多张素材图）
- [x] 后端：generateRenderingInBackground 将多张素材图合并到 originalImages 中
- [x] 前端：素材图片区域改为多图列表（最多 4 张）
- [x] 前端：支持本地上传多张素材图片
- [x] 前端：支持从素材库选取多张素材图片
- [x] 前端：每张素材图显示缩略图和删除按钮

## 演示文稿功能改造：PDF/图片 → 可编辑 PPT（方案 A）
- [x] 后端：安装 pptxgenjs，确认 pdftoppm/sharp 可用
- [x] 后端：新增 presentation.convertFromFile 接口，接收 PDF 或图片 URL 列表
- [x] 后端：AI 视觉识别每页内容（文字、图片、结构），生成内容摘要
- [x] 后端：基于识别内容用 pptxgenjs 重建可编辑 .pptx 文件
- [x] 前端：演示文稿页面新增 Tab（文件转换 / AI 创作）
- [x] 前端：文件转换模式支持 PDF 和图片上传，展示文件列表和上传状态
- [x] 前端：保留历史记录和下载功能

## 演示文稿文件转换 - 还原质量预览
- [x] 后端：convertFromFile 返回每页原始图片 URL（pageImages）和识别内容摘要（pageSummaries）
- [x] 前端：生成完成后展示预览面板（每页缩略图 + 识别内容对比）
- [x] 前端：预览面板支持翻页查看所有幻灯片
- [x] 前端：下载按钮在预览面板下方，确认后再下载

## 演示文稿文件转换 - Inpainting 工具选择
- [x] 后端：convertFromFile tRPC schema 新增 inpaintToolId 参数（z.number().optional()）
- [x] 后端：generatePresentationFromFileInBackground 支持 inpaintToolId，实现 Jimeng（mask 生成）和 Gemini（图像编辑）两种 inpainting 流程
- [x] 前端：文件转换模式新增「文字去除 AI」选择器（AiToolSelector，showBuiltIn=false，仅显示用户配置的外部工具）
- [x] 前端：handleConvertFromFile 将 inpaintToolId 传递给后端
- [x] PPT 幻灯片比例根据原图实际像素尺寸动态计算（非固定 16:9）

## 演示文稿 PPT 真实预览功能
- [x] 后端：convertPptxToPreviewImages 辅助函数（PPTX → PDF → PNG，上传 S3）
- [x] 后端：AI 创作模式生成完成后调用预览图转换，返回 previewImages 字段
- [x] 后端：文件转换模式生成完成后调用预览图转换，返回 previewImages 字段
- [x] 后端：status 接口在 done 状态中返回 previewImages
- [x] 前端：jobStatus done 时保存 previewImages 到 resultPreviewImages state
- [x] 前端：用真实 PPTX 截图替代 React 模拟渲染（两种模式统一）
- [x] 前端：文件转换模式保留原始页面对比面板（可折叠）

## Bug 修复：图文排版页面下滑闪退
- [x] 排查闪退原因（done/failed 后持续轮询 + list 接口返回全量 pages 数据 + stylePacks useEffect 循环）
- [x] 修复闪退问题（停止终态轮询、list 接口只返回第一页缩略图、stylePacks 改为 refetchInterval、jobs staleTime 30s）
- [x] 验证修复并保存 checkpoint

## Bug 修复：图文排版 API 无法按文档调用
- [x] 查阅 API 文档和当前图文排版 API 实现，找出差异（原接口为 tRPC 格式，不支持 Bearer Token）
- [x] 新增 REST API：/api/v1/graphic-layout/generate、/api/v1/graphic-layout/status/:id、/api/v1/graphic-layout/export-pdf/:id
- [x] 将 generateGraphicLayoutAsync 提取到 graphicLayoutService.ts 共享
- [x] 更新 API 文档页面中的接口 URL 和示例
- [x] 测试并保存 checkpoint

## Bug 修复：系统时区为加州时间，任务状态未按北京时间更新
- [x] 排查时区问题：根本原因是 applyAutoStatus 只在首页加载时触发一次，没有服务器端定时任务
- [x] 修复：在 server/_core/index.ts 中添加 node-cron 定时任务，每天北京时间 00:01（UTC 16:01）自动扫描并更新任务状态
- [x] 验证修复并保存 checkpoint

## API 文档改为 OpenAPI 3.0 规范（OpenClaw 可读格式）
- [x] 查看当前 API 文档页面和所有已实现的 REST 接口
- [x] 实现 /api/openapi.json 接口（OpenAPI 3.0 规范，20 个接口）
- [x] API 文档页面顶部添加 OpenAPI 机器可读入口卡片（复制 URL / 查看 JSON）
- [x] 修复示例代码中的 tRPC URL 为 REST API 格式，BASE_URL 改为 window.location.origin
- [x] 验证并保存 checkpoint

## OpenAPI 规范补充：图文排版接口详细参数和响应示例
- [x] 查看 openclawApi.ts 图文排版接口的实际参数结构
- [x] 补充 GraphicLayoutPage Schema：textBlocks 字段增至 13 个（新增 fontFamily/fontWeight/align/lineHeight/role）
- [x] generate 接口：新增 stylePackId 参数，添加 3 个请求示例（品牌手册/项目图板/商品详情页）
- [x] status 接口：添加 4 个响应示例（pending/processing/done/failed），done 状态包含完整 pages 数据
- [x] export-pdf 接口：补充响应示例和错误说明
- [x] 验证 /api/openapi.json 输出正确并保存 checkpoint

## OpenAPI 规范补充：项目看板任务接口详细参数说明
- [x] 查看任务数据库 schema 和接口实现，确认所有字段
- [x] Task Schema 字段扩充至 19 个（新增 progress/progressNote/parentId/reviewerId/sortOrder/approval/createdBy/updatedAt）
- [x] 创建任务接口：参数扩充至 12 个（新增 startDate/dueDate/progress/parentId/reviewerId/approval），添加响应示例
- [x] 更新任务接口：参数扩充至 14 个，添加 4 个使用场景示例（更新状态/进度/指派/时间）
- [x] 验证并保存 checkpoint

## Bug 修复：项目创建接口调用有问题
- [x] 排查项目创建接口的问题：根本原因是 OpenClaw 传入了不在枚举范围内的 status/phase 值，导致数据库插入失败
- [x] 修复 POST /projects 和 PATCH /projects/:id：验证 status/phase 枚举值、记录详细错误、返回完整项目对象
- [x] 更新 OpenAPI 规范：Project Schema 字段扩充至 15 个，修复 status/phase 枚举值，添加 3 个请求示例和验证错误示例
- [x] 验证并保存 checkpoint

## 项目看板甘特图视图
- [x] 查看当前项目看板代码结构和数据库 schema
- [x] 后端：实现甘特图数据接口（汇总项目下所有任务的时间范围）
- [x] 前端：在项目看板添加甘特图视图切换按钮和甘特图组件
- [x] 验证并保存 checkpoint

## Bug 修复：项目文档上传后无法下载
- [x] 排查文档上传流程（S3 存储路径、URL 生成）
- [x] 排查文档下载流程（前端下载按鈕逻辑、URL 有效性）
- [x] 修复并验证：根本原因是文件名包含中文字符导致 CloudFront 403；修复上传接口对文件名 encodeURIComponent，修复前端下载按鈕对 URL 进行正确编码，同时修复数据库中已存在的错误 URL
- [x] 保存 checkpoint

## 文档在线预览功能
- [x] 分析现有文档列表结构，确定预览方案（PDF 原生 + Word Office Online）
- [x] 实现 DocumentPreviewModal 组件（全屏弹窗，PDF 用 iframe 原生渲染，Word/PPT 用 Office Online Viewer）
- [x] 在文档列表中添加预览按鈕（眼睛图标），点击打开预览弹窗
- [x] 处理边界情况（非预览格式提示、加载状态、错误处理）
- [x] 保存 checkpoint

## AI 平面图内置提示词加入出品标准
- [x] 找到 AI 平面图模块的内置提示词代码
- [x] 找到出品标准展示区域的代码
- [x] 将内置提示词内容集成到出品标准中展示：新建 color_plan_prompts 表、后端提供 listPrompts/updatePrompt API、出品标准新增《AI 彩平提示词》 Tab
- [x] 保存 checkpoint

## AI 平面图多风格提示词系统
- [x] 分析现有 color_plan_prompts 表结构，规划多风格数据模型
- [x] 数据库迁移：color_plan_prompts 表增加 style 字段（colored/hand_drawn/line_drawing），type 字段保留 base/reference_prefix，联合唯一索引
- [x] 后端：listPrompts 支持按 style 过滤；updatePrompt 支持 style 参数；generate 接口根据 planStyle 读取对应提示词
- [x] 前端：AI 平面图页面上传底图前显示风格选择卡片（彩色平面/手绘平面/平面线稿），默认彩色平面
- [x] 前端：出品标准 AI 平面图提示词 Tab 改为按风格分组展示，每种风格下有基础提示词和参考图前缀提示词
- [x] 插入三种风格的默认提示词数据
- [x] 保存 checkpoint

## 删除出品标准中 AI 版式学习功能
- [x] 找到 Standards.tsx 中 AI 版式学习相关的 Tab、组件和代码
- [x] 删除 AI 版式学习 TabsTrigger 和 TabsContent（AILayoutLearning 组件保留但不再展示）
- [x] 保存 checkpoint

## 案例调研提示词加入出品标准
- [x] 分析案例调研模块的提示词结构（三个阶段：关键词提取/案例筛选/报告生成）
- [x] 数据库迁移：新建 case_study_prompts 表，插入三条默认提示词
- [x] 后端：listPrompts / updatePrompt 接口，注册 caseStudyPromptsRouter
- [x] 出品标准新增《案例调研》 Tab，支持三个阶段提示词的在线编辑
- [x] 保存 checkpoint

## 案例调研提示词从数据库动态读取
- [x] 找到 generateBenchmarkInBackground 函数中三个阶段的硬编码提示词
- [x] 修改函数在生成前从数据库读取提示词，替换硬编码内容；占位符 {referenceCount}/{excludeSection}/{currentDate}/{caseRefs} 在运行时动态替换
- [x] TypeScript 编译验证：0 errors
- [x] 保存 checkpoint

## Bug 修复：AI 平面图历史记录无法打开
- [x] 查看历史记录读取接口和前端加载逻辑
- [x] 查看数据库中历史记录的实际数据结构
- [x] 定位“记录不完整”的根本原因：color_plan 未加入 MODULE_MAP/isRender，导致走文字内容弹窗而非图片灯箱
- [x] 修复：将 color_plan 加入 MODULE_MAP、MODULE_ORDER、isRender 判断和筛选器
- [x] 保存 checkpoint

## AI 平面图历史记录关联项目功能
- [x] 分析现有关联项目实现（ai_render 等模块如何支持）
- [x] 确认 color_plan 缺少关联项目 UI 入口：图片类模块走灯箱路径，无内容弹窗
- [x] 修复：在 TileCard 上新增 Popover 关联项目按鈕，支持 color_plan 和 analysis_image
- [x] 保存 checkpoint

## AI 平面图历史记录保留生成提示词并可复制
- [x] 查看 colorPlan generate 接口中历史记录写入的提示词字段：summary 字段被截断到 200 字符
- [x] 修复后端：将完整提示词（不截断）写入 summary 字段
- [x] 在 TileCard 上为 color_plan 添加复制提示词按鈕（right-14 位置，关联项目按鈕左侧）
- [x] 保存 checkpoint

## Bug 修复：AI 平面图生成失败（彩平生成失败，请稍后重试）
- [x] 查看服务器日志定位具体错误：Gemini API 响应超过 3 分钟超时限制
- [x] 修复：将 Gemini 超时时间从 180s 延长到 300s，并在彩平生成接口中增加超时自动重试逻辑（最多重试 1 次）
- [x] TypeScript 0 errors
- [x] 保存 checkpoint

## AI 平面图局部修改（Inpainting）功能
- [x] 分析 AI 效果图局部修改的实现（CanvasMaskEditor、inpaint 接口）
- [x] 后端：colorPlanRouter 添加 inpaint 接口，支持 mask + prompt 局部修改
- [x] 前端：ColorPlan.tsx 生成结果区域添加「局部修改」按钮，集成画笔圈选弹窗
- [x] 生成记录中保留修改记录（parentId 关联原始记录）
- [x] 保存 checkpoint

## Bug 修复：AI 平面图 504 Gateway Timeout（API Mutation 返回 HTML 非 JSON）
- [x] 定位根本原因：AWS ELB 网关 60s 超时，Gemini API 耗时超过 5 分钟，网关返回 HTML 504 页面
- [x] 修复：将 colorPlan.generate 和 colorPlan.inpaint 均改为异步后台任务模式（立即返回 jobId）
- [x] 新增 colorPlan.jobStatus 轮询接口（每 2 秒查询一次）
- [x] 前端 ColorPlan.tsx 使用 useEffect + jobStatus 轮询替代直接等待结果
- [x] TypeScript 0 errors
- [x] 保存 checkpoint

## AI 平面图历史记录：展示提示词 + 重新编辑功能
- [x] 历史卡片点击打开详情弹窗（与 AI 效果图一致）
- [x] 展示 inputParams（风格、含参考图、局部修改标签、提示词）
- [x] 添加「重新编辑」按钮，将历史参数回填到生成表单（URL query params）
- [x] ColorPlan.tsx 读取 URL 参数并自动回填表单
- [x] 保存 checkpoint

## Bug 修复：AI 平面图局部修改功能未实现
- [x] 移除 InpaintDialog 弹窗，改为直接在图片上叠加 ImageMaskEditor（完全复刻 DesignTools.tsx 模式）
- [x] 添加 editImgRef + requestAnimationFrame 双帧读取尺寸
- [x] 标注完成后显示 amber 提示条 + 修改说明输入框 + 提交按钮
- [x] TypeScript 0 errors
- [x] 保存 checkpoint

## Bug 修复：AI 平面图局部修改入口不可见
- [x] 重构右侧结果面板：拆分为「AI 生成」和「局部修改」两个 Tab
- [x] AI 生成结果下方添加「局部修改」快捷按钮，点击自动切换到局部修改 Tab
- [x] 局部修改 Tab：允许直接上传已有彩平图，或使用当前生成结果
- [x] 保存 checkpoint

## Bug 修复：将 AI 效果图局部标注功能完整复制到 AI 平面图
- [ ] 读取 DesignTools.tsx 局部标注完整实现
- [ ] 复制到 ColorPlan.tsx，替换现有实现
- [ ] 保存 checkpoint

## Bug 修复：局部修改 Tab 上传图片后未直接进入标注工作区
- [x] 上传图片成功后自动触发 readDims + setEditingMask(true)，直接进入 ImageMaskEditor
- [x] 「使用当前生成结果」按钮同样自动进入标注模式
- [x] AI 生成结果下方「局部修改」按钮同样自动进入标注模式
- [x] TypeScript 0 errors
- [x] 保存 checkpoint

## 重构：AI 平面图局部修改交互完全对齐 AI 效果图
- [ ] 去掉「局部修改」独立 Tab 和上传入口
- [ ] 在生成结果图上直接叠加 ImageMaskEditor（悬停显示「局部标注」按钮）
- [ ] 标注完成后显示修改说明输入框，提交调用 inpaint 接口
- [ ] 保存 checkpoint

## 重构完成：AI 平面图局部修改交互完全对齐 AI 效果图（最终版）
- [x] 彻底移除 Tab 切换、独立上传入口、inpaintSourceUrl 等旧逻辑
- [x] 在 AI 生成结果图上直接叠加 ImageMaskEditor（悬停显示「局部标注」按钮）
- [x] 标注完成后显示 amber 提示条 + 修改说明输入框 + 提交按钮
- [x] 局部修改完成后结果图自动更新，mask 状态自动重置
- [x] TypeScript 0 errors，Vite HMR 正常
- [x] 保存 checkpoint

## Bug 修复：ColorPlan.tsx trpc hooks 重复定义导致 Failed to fetch
- [x] 删除废弃的 InpaintDialog 组件（第 275-501 行），该组件内部重复定义了 inpaintMutation 和 inpaintJobStatus hooks
- [x] 确认所有 import 均有实际使用，无废弃引用
- [x] TypeScript 0 errors，Vite HMR 正常
- [x] 保存 checkpoint

## Bug 修复：演示文稿功能 pdftoppm 命令未找到
- [x] 找到所有 4 处 pdftoppm 调用（第 81、4290、4925、5695 行）
- [x] 创建 server/pdfToImages.ts，用 pdfjs-dist + canvas 替代 pdftoppm
- [x] 安装 pdfjs-dist + canvas npm 包
- [x] 替换所有 4 处 pdftoppm 调用，包括 pdfinfo 命令
- [x] TypeScript 0 errors
- [x] 保存 checkpoint

## Bug 修复：pdfjs-dist GlobalWorkerOptions.workerSrc 未设置
- [x] 重写 server/pdfToImages.ts，将 workerSrc 设置为 pdf.worker.mjs 的绝对路径
- [x] 添加 standardFontDataUrl 消除字体警告
- [x] 单元测试通过：2 页 PDF 正常渲染为 PNG，TypeScript 0 errors
- [x] 保存 checkpoint

## Bug 修复：pdfToImages "image or canvas expected" 错误
- [x] 确认错误原因：部署容器缺少 libcairo 等系统依赖，导致 canvas npm 包无法加载
- [x] 改用 @napi-rs/canvas（预编译二进制，无系统依赖）替代 canvas npm 包
- [x] 本地测试通过：pdfjs-dist + @napi-rs/canvas 正常渲染 PDF 页面
- [x] TypeScript 0 errors
- [x] 保存 checkpoint

## PDF 上传逐页进度显示
- [ ] 后端 pdfToImages 增加 onProgress 回调（每渲染一页触发）
- [ ] convertFromFile 路由：PDF 转换阶段实时更新 job store（stage: pdf_converting, currentPage, totalPages）
- [ ] 前端 Presentation.tsx：新增 pdf_converting 阶段显示「正在解析第 X/Y 页…」进度条


## AI 平面图功能分区工具
- [x] 后端：colorPlan.generate 接口增加 zones 参数（功能分区数组：name, x, y, w, h, color）
- [x] 后端：generateColorPlanInBackground 将 zones 信息注入 prompt，按功能区名称指导布置
- [x] 前端 ColorPlan.tsx：底图上传后立即在右侧工作区显示底图（而非空白工作区）
- [x] 前端 ColorPlan.tsx：右侧工作区增加功能分区绘制工具（矩形框选+填写区域名称+颜色标注）
- [x] 前端 ColorPlan.tsx：分区列表管理（添加/删除/编辑分区名称）
- [x] 前端 ColorPlan.tsx：生成时将 zones 数据传给后端

## AI 平面图布局修复
- [x] 缩窄左侧输入面板（改为固定宽度或更小比例）
- [x] 扩大右侧工作区，确保生成图片可完整显示（overflow 和 max-h 修复）

## AI 平面图保留底图比例
- [x] 后端：colorPlan.generate 接口增加 floorPlanWidth/floorPlanHeight 参数，计算 size 字符串传给 generateImageWithTool
- [x] 前端：上传底图后读取图片自然尺寸，生成时传入 floorPlanWidth/floorPlanHeight

## AI 平面图工作区底图显示修复
- [x] 修复上传底图后工作区图片被截断、无法完整显示的问题

## AI 平面图生成结果显示修复
- [x] 修复生成结果图片无法完整显示（被截断）的问题

## 图文排版素材图接入素材库
- [x] 图文排版素材图上传区域增加「从素材库选择」按鈕，接入 AssetPickerDialog

## Bug 修复：会议纪要转录失败
- [x] 排查转录失败原因（日志、API 调用、文件上传流程）
- [x] 修复转录失败问题

## 接入讯飞语音转文字
- [x] 了解讯飞语音听写 API 协议（WebSocket），查看 AI 工具管理凭证存储结构
- [x] 后端实现讯飞语音听写（将音频转为 PCM/WAV 后通过 WebSocket 发送）
- [x] 凭证（APPID/APIKey/APISecret）存入 AI 工具管理，后端动态读取
- [x] 替换 meeting.transcribe 接口，优先使用讯飞，失败时回退 Whisper

## 实时流式转写
- [x] 后端：Express WebSocket 端点 /api/transcribe-stream，接收前端音频帧，实时转发给讯飞并返回识别结果
- [x] 前端：录音时用 AudioWorklet/ScriptProcessor 实时采集 PCM 帧，通过 WebSocket 发送
- [x] 前端：转写文字实时追加显示，区分“已确认”和“识别中”两种状态

## AI 平面图局部修改缩略图更新
- [x] inpaint 完成后将结果图 URL 更新到左侧基础图缩略图（resultUrl → floorPlanPreview + floorPlanUrl）

## 演示文稿文件转换去除原始文字
- [x] 排查 convertFromFile 流程中图片内文字未被去除的原因
- [x] 修复：在 Step 2.5 默认用 sharp 将文字区域填充为背景色色块，无需 AI 工具即可自动去除文字

## 演示文稿文字去除接入 Gemini/即梦 inpainting
- [x] 演示文稿文字去除：配置了 inpaintToolId 时，用红色高亮标注文字区域（复用 compositeMaskOnImage），调用 generateImageWithTool（支持 Gemini 图生图 inpainting 和即梦专用 inpainting）
- [x] 即梦路径：生成白/黑 mask 图上传 S3，调用 jimengMode="inpaint"
- [x] Gemini 路径：叠加红色高亮 mask 后作为参考图，加 INPAINTING INSTRUCTION prompt
- [x] 无 inpaintToolId 时保留现有 sharp 色块遮盖作为默认兜底

## AI 平面图历史记录「重新编辑」恢复生成结果
- [x] History.tsx：「重新编辑」按钮额外传 resultUrl（chainItem.outputUrl）
- [x] ColorPlan.tsx：从 URL 参数读取 resultUrl 并初始化 resultUrl state，使右侧直接展示历史结果图

## AI 平面图局部修改加入底图作为参考条件
- [x] 前端 ColorPlan.tsx：inpaint 请求中传入 floorPlanUrl
- [x] 后端 routers.ts colorPlan.inpaint：接收 floorPlanUrl 参数
- [x] 后端：Gemini 路径将底图加入 originalImages 列表（底图 + 红色高亮结果图），prompt 中说明底图作用
- [x] 后端：即梦路径在 prompt 中加入底图 URL 作为参考（即梦 inpaint 接口只支持单图，用 prompt 描述底图信息）

## 任务权限控制
- [x] schema：tasks 表加 source 字段（enum: "user" | "api"）
- [x] 迁移 SQL：ALTER TABLE tasks ADD COLUMN source
- [x] tRPC tasks.update：权限改为任务创建者（task.createdBy === ctx.user.id）或管理员可修改
- [x] tRPC tasks.updateStatus：同步更新权限逻辑
- [x] REST API PATCH /tasks/:id：API 创建的任务允许修改；用户创建的任务只有管理员 API key 可修改
- [x] API 创建任务时标记 source = "api"

## 图文排版生成失败修复
- [x] invokeLLM fetch 加 3 分钟超时，防止 socket 挂起
- [x] graphicLayoutService 加页面级重试（超时时自动重试一次）
- [x] 多页生成加页面级错误隔离（某页失败不影响其他页）

## 任务成果提交与审核功能
- [x] tasks 表加成果提交字段（deliverableType/Content/FileUrl/SubmittedAt/reviewComment/reviewStatus）
- [x] 后端 tasks.submitDeliverable 路由（进度=100时才允许）
- [x] 后端 tasks.reviewDeliverable 路由（审核人通过/驳回+批注）
- [x] 前端：进度100%时弹出成果提交弹窗（文件位置/链接/上传三种方式）
- [x] 前端：审核人面板展示成果内容+通过/驳回+批注
- [x] 前端：负责人可看到审核结果和批注

## 任务成果历史版本功能
- [x] 新建 task_deliverable_history 表（taskId/version/deliverableType/Content/FileUrl/FileName/submittedAt/reviewStatus/reviewComment）
- [x] submitDeliverable 时写入历史记录
- [x] reviewDeliverable 时更新对应历史记录的审核结果
- [x] 新增 tasks.getDeliverableHistory 路由
- [x] 前端：审核人面板增加历史版本折叠列表

## 任务负责人查看提交历史
- [x] 负责人进度区域加入「查看提交历史」折叠列表，展示每次提交内容、审核状态和批注

## 图文排版文字块可编辑性修复
- [x] 后端 graphicLayoutService：保存前校验并修复 textBlocks 中重复/空 id
- [x] JSON schema id 字段描述明确要求唯一性
- [x] 前端 TextBlockOverlay：防御性处理重复 id（用 index 作为 fallback key）

## 图文排版历史记录自动修复重复 textBlock id
- [x] 后端 graphicLayout.status 路由：加载时检测并修复重复/空 id，有修复时写回数据库
- [x] 提取 sanitizeTextBlocks 为共享工具函数，供 graphicLayoutService 和 status 路由复用

## 调用统计增加成员使用时间统计
- [x] 数据库：新建 user_sessions 表（userId, sessionStart, lastHeartbeat, durationSeconds）
- [x] 后端：session.start / session.heartbeat / aiTools.getSessionStats 路由
- [x] 前端：全局心跳上报 hook（登录后每 30 秒）
- [x] 前端：「按成员」Tab 表格增加「使用时长」列
- [x] 前端：新增「成员使用时长」柱状图
- [ ] 前端：顶部汇总卡片增加「总使用时长」指标（可选后续改进）

## 去掉 AI 效果图和 AI 平面图的内置 AI 选项
- [x] AI 效果图（DesignTools.tsx）：工具选择器加入 showBuiltIn={false}，去掉内置 AI 选项
- [x] AI 平面图（ColorPlan.tsx）：工具选择器加入 showBuiltIn={false}，去掉内置 AI 选项
- [x] AiToolSelector：修复 showBuiltIn=false 时无默认工具不会回退显示内置 AI，改为显示 placeholder

## 图文排版成果编辑：文字块删除功能
- [x] 定位图文排版编辑器中文字块的数据结构和选中逻辑
- [x] 选中文字块后在编辑 Dialog 中显示删除按钮（小红色垃圾桶图标）
- [x] 后端新增 deleteTextBlock 路由，删除后更新 pages 数据并重新渲染

## 图文排版文字块悬停快速删除
- [x] PageImageViewer 文字块热区悬停时显示编辑（橙色铅笔）+ 删除（红色 X）双图标
- [x] 点击 X 图标直接删除，不进入编辑弹窗

## Bug: 文字块删除后热区仍然显示
- [x] 诊断原因：删除成功后 refetchActiveJob 在 job done 状态下可能不触发重新请求，导致前端缓存未刷新
- [x] 修复：改用乐观更新（onMutate 立即移除缓存中的文字块），onSettled invalidate 兑底刷新，删除后热区即时消失

## Bug: 图文排版调用次数统计为0
- [x] 排查原因：调用统计查询 ai_tool_logs 表，但图文排版只写 generation_history，两张表分离
- [x] 修复：在 graphicLayoutService 生成完成后同时写入 ai_tool_logs（每页一条，action=layout_design）

## 改进: 使用时长统计精度
- [x] 加入用户活跃检测（鼠标/键盘/滚动/点击），非活跃超过5分钟暂停计时
- [x] 页面关闭/刷新时用 sendBeacon 补报最后一段时长
- [x] 防止多标签重复计数（localStorage leader election，同一浏览器只有一个标签上报）

## 成员使用统计：活跃天数指标
- [x] 后端：getSessionStats 路由增加 activeDays（COUNT DISTINCT DATE）
- [x] 前端：成员统计表格增加「活跃天数」列（绿色字体）
- [x] 前端：成员统计区域新增「成员活跃天数」独立柱状图，与使用时长图并排

## AI 生成结果反馈功能（正/负面 + 文字意见）
- [x] 数据库：feedback 表已存在（id, userId, module, historyId, rating, comment, createdAt）
- [x] 后端：feedback.submit / feedback.getByHistory 路由已存在
- [x] 前端：FeedbackButtons 通用组件（满意/不满意 + 文字备注 Popover）已存在
- [x] 已接入：AI 效果图、会议纪要、小红书/公众号/Instagram、案例调研报告、图像分析
- [x] 新增接入：AI 彩平图（ColorPlan）
- [x] 新增接入：图文排版（MediaLayout）
- [x] 新增接入：演示文稿（Presentation），后端已写入 historyId
- [x] 新增接入：视频生成（VideoGeneration），后端返回 recordId

## Bug: 效果图生成页面关联项目按钮无反应
- [x] 排查原因：按钮只设置 parentHistoryId，没有弹出项目选择弹窗
- [x] 修复：改为 Popover 项目选择器，调用 history.updateProject 关联

## Bug: 历史记录图片无法查看
- [x] 排查原因： getEditChain 加载所有用户 ai_render 记录，记录越多越慢导致 listGrouped 请求超时
- [x] 修复：改为迭代 BFS，每次只查询当前批次的直接子节点，不加载全量记录
## AI效果图局部修改工具条移到画面下方
- [x] 定位 ImageMaskEditor.tsx 中工具条的代码（absolute top-2）
- [x] 将工具条改为 absolute bottom-2，提示文字移到顶部

## AI效果图局部修改工具条移到图片外部下方
- [x] 将工具条从 ImageMaskEditor 内部浮层提取出来，移到图片容器外部下方独立区域

## 多 API Key 轮换池
- [x] 新建 ai_tool_keys 数据库表（drizzle schema + 迁移脚本）
- [x] 后端 keyPool.ts：pickKey / reportSuccess / reportFailure / addToolKey / deleteToolKey / listToolKeys
- [x] routers.ts：aiTools.listKeys / addKey / updateKey / deleteKey 路由
- [x] 前端 AiToolsManagement.tsx：备用 Key 池管理 UI（添加/启停/重置冷却/删除）
- [x] generateImageWithTool.ts：接入 Key 池轮换逻辑（成功/失败自动回报）
- [x] llm.ts invokeLLMWithUserTool：接入 Key 池轮换逻辑（成功/失败自动回报）
- [x] keyPool.test.ts：12 个单元测试全部通过

## Key 池状态监控面板
- [x] KeyPoolCard 组件：成功率进度条（绿/黄/红三档）、冷却倒计时（秒级实时更新）、最近失败时间、状态徽章
- [x] useCooldownTimer hook：每秒更新冷却剩余时长
- [x] formatRelativeTime：相对时间格式化（秒/分/时/天前）

## Key 池权重支持
- [x] ai_tool_keys 表添加 weight 字段（默认 1，整数 1-10）
- [x] keyPool.ts pickKey 改为加权随机选取（Weighted Random Sampling）
- [x] addToolKey / updateToolKey 支持 weight 参数
- [x] routers.ts addKey / updateKey 路由支持 weight 字段
- [x] 前端 KeyPoolCard 显示权重标签，支持点击编辑
- [x] addKey 表单添加权重输入（默认 1）
- [x] 更新 keyPool.test.ts 覆盖加权随机逻辑，15 个测试全部通过

## AI 效果图一次生成多张
- [x] 后端渲染路由支持 count 参数（1-3），并行生成多张图
- [x] 前端添加生成数量选择器（1/2/3 按鈕组）
- [x] 结果区域支持展示多张图（逐张追加到列表顶部）
- [x] 生成中骨架屏展示对应数量的占位图
- [x] 多张图各自支持局部标注、下载、收藏操作

## AI 效果图 - 并排对比视图
- [x] 结果区域顶部添加「列表视图 / 并排对比」切换按鈕（仅多张图时显示）
- [x] 并排对比模式：横向滚动布局，每张图等宽显示，图片下方显示序号和操作按鈕
- [x] 切换状态持久化（同一次生成内保持用户选择）

## AI 效果图 - 生成进度实时反馈
- [x] 骨架屏添加模拟进度条（0→90% 平滑动画，完成时跳到 100%）
- [x] 阶段文字提示（初始化 → 解析提示词 → 生成图像 → 细化渲染 → 即将完成）
- [x] 预计剩余时间（基于 30s 基准估算，实时倒计时）
- [x] 多张图时每张独立显示进度，并显示序号

## AI 效果图 - 多张图片逐张展示
- [x] 每完成一张立即追加到结果列表，对应骨架屏消失
- [x] 剩余未完成的骨架屏继续显示进度，已完成的图片正常展示
- [x] 骨架屏底部显示「剩余 N 张等待中」提示

## Bug: AI 效果图局部修改多次生图后标记区域失效
- [x] 定位根本原因：ref 回调中 idx===0 的错误条件导致 editImgRef 始终指向第 0 张图
- [x] 移除 idx===0 的错误条件，ref 仅在 editingImageIdx===idx 时绑定
- [x] 添加 data-editidx 属性，供 readDims DOM 查询备用，避免 ref 未及时绑定导致尺寸读取失败

## Bug: 项目文档生成记录图片无法放大查看
- [x] 定位项目文档中生成记录图片渲染代码
- [x] 缩略图网格悬停时显示放大按鈕（Maximize2 图标）
- [x] 详情弹窗中图片点击可放大，鼠标悬停显示放大图标
- [x] 灯箱全屏显示，点击背景或 X 关闭，右下角支持下载

## 主页添加注册按钮
- [x] 在登录页面登录按钮旁添加注册按钮
- [x] 注册按钮说明注册流程（通过 Manus OAuth 注册，注册后需等待管理员审批）

## 清理素材库测试数据
- [x] 删除素材库（assets 表）中 84 条测试记录（name LIKE 'test-%' 或 'Test Asset%'），保留 46 条真实用户数据

## Bug: 图文排版重绘失败
- [ ] 排查图文排版局部重绘（inpainting）失败的原因
- [ ] 修复重绘失败 bug

- [x] 修复图文排版重绘：改用红色覆盖层方式（与彩平图局部修改一致），替代原有黑白 mask 双图传参方式

## Bug: 任务看板已完成任务仍显示超期时间
- [x] 修复任务看板中已完成任务仍然计算并显示超期时间的问题

## 任务完成时间记录
- [x] 数据库迁移：为 tasks 表添加 completedAt 字段
- [x] 后端：任务状态改为 done 时自动记录 completedAt（不重复覆盖）；状态从 done 改回时清除 completedAt
- [x] 后端：返回任务时计算完成状态（提前/准时/超期 N 天）
- [x] 前端：任务卡片和详情展示完成状态标签（绳色提前/灰色准时/橙色超期 N 天）

## 图文排版版式学习支持素材库选图
- [x] 在版式学习区域添加「从素材库选择」入口（与上传并列）
- [x] 实现素材库选图弹窗（复用素材库图片列表，支持单选/多选）
- [x] 选中的素材库图片作为参考图传入版式学习生成流程

## 图文排版版式学习无需先填写名称
- [x] 版式包上传弹窗：名称改为可选，允许先选文件/素材库，名称自动从文件名/素材名生成，用户可后续修改

## Bug: 生成记录模块图文排版无法打开/重新编辑
- [x] 修复生成记录模块中图文排版记录点击后无法打开或重新编辑的问题

## API 文档更新与 OpenClaw 集成
- [x] 梳理最新平台 API 列表，更新前端 API 文档页面内容
- [x] 生成 OpenAPI 3.0 JSON 格式机器可读文档，添加后端 /api/openapi.json 接口
- [x] 在 API 管理页面添加 OpenClaw 可直接读取的文档链接

## OpenAPI 文档补全：彩平图 / AI 分析图 / 视频生成
- [x] 在 openApiSpec.ts 中添加彩平图（colorPlan）端点
- [x] 在 openApiSpec.ts 中添加 AI 分析图（analysisImage）端点
- [x] 在 openApiSpec.ts 中添加视频生成（video）端点

## Bug: OpenAPI 文档路径与实际 REST 接口不一致
- [x] 将 openApiSpec.ts 的 servers[0].url 改为 {baseUrl}/api/v1，路径去掉 /api/v1 前缀
- [x] 实现了 colorPlan/analysisImage/video REST 端点，文档与实现完全对应
- [x] 确保文档路径与 openclawApi.ts 实际路由完全对应

## 实现彩平图/AI分析图/视频生成 REST 外部接口
- [x] 在 openclawApi.ts 中实现 /color-plan/generate、/color-plan/status/:jobId REST 端点
- [x] 在 openclawApi.ts 中实现 /analysis-image/submit、/analysis-image/status/:jobId REST 端点
- [x] 在 openclawApi.ts 中实现 /video/generate、/video/status/:taskId REST 端点
- [x] 更新 openApiSpec.ts 确保文档与实现完全一致

## API 文档：视频生成 toolId 获取说明
- [x] 在 openApiSpec.ts 视频生成端点中补充 toolId 参数说明（如何通过 GET /ai-tools 获取）

## Webhook callbackUrl 支持（彩平图 / AI 分析图）
- [x] 彩平图 /color-plan/generate 添加 callbackUrl 参数，任务完成后 POST 结果
- [x] AI 分析图 /analysis-image/submit 添加 callbackUrl 参数，任务完成后 POST 结果
- [x] 更新 openApiSpec.ts 文档说明 callbackUrl 参数和 webhook payload 格式

## Webhook callbackUrl 支持（视频生成）
- [x] 视频生成 /video/generate 添加 callbackUrl 参数，任务完成后 POST 结果
- [x] 更新 openApiSpec.ts 文档说明视频生成 callbackUrl 参数和 webhook payload 格式

## Webhook callbackUrl 支持（图文排版局部重绘）
- [x] 图文排版 /graphic-layout/inpaint 添加 callbackUrl 参数，任务完成后 POST 结果
- [x] 更新 openApiSpec.ts 文档说明图文排版重绘 callbackUrl 参数和 webhook payload 格式
- [x] 新增单元测试覆盖图文排版重绘 callbackUrl webhook

## Bug: /api/v1/assets 和 /api/v1/graphic-layout/status/:id 带 Bearer Token 返回 HTML
- [x] 排查路由注册顺序，确认 openclawRouter 是剆正确挂载到 /api/v1（路由本身正常，问题在于调用方缺少 /v1 前缀）
- [x] 修复 API 文档中图文排版接口卡片使用正确的 /api/v1 基址，修正 inpaint curl 示例 URL 缺少路径参数的问题

## Bug: 生产环境 POST /api/graphic-layout/generate 返回 SPA HTML
- [x] 排查生产环境 /api/* 路由是否被转发到后端（nginx/gateway 配置）
- [x] 方案A：在 /api/v1 之外额外挂载 /api 别名路由，使 /api/* 也能访问 OpenClaw 端点（已调整路由注册顺序，确保 /api/trpc、/api/oauth、/api/openapi.json 优先匹配）

## Bug: /api/v1/graphic-layout/inpaint 返回 500 "Failed to generate composite image"
- [x] 排查合成图像失败的根本原因：block.x/y/width/height 为 undefined 时 Math.round(undefined)=NaN，导致 Buffer.alloc(NaN) 抛异常
- [x] 修复合成逻辑：对坐标做防御性处理，超界时降级为直接使用原图，同时修复 tRPC 版本中相同的问题

## Bug: inpaint 500 持续复现（job 1080071, block_1, page 0）
- [x] 查询 DB 中 job 1080071 的 pages[0].imageUrl、textBlocks、imageSize 实际数据
- [x] 定位根本原因：DB 存储的 imageSize (1024x1365) 与实际图片尺寸 (864x1184) 不一致，导致 sharp composite 抛出 "Image to composite must have same dimensions or smaller"
- [x] 修复：先 fetch 图片再用 sharp.metadata() 读取实际尺寸，用实际尺寸计算 overlay 坐标（REST + tRPC 两处均已修复）

## 功能：inpaint 响应体添加 actualWidth/actualHeight 字段
- [x] REST 端点 /api/v1/graphic-layout/inpaint 响应体加入 actualWidth/actualHeight
- [x] tRPC inpaintTextBlock 返回値加入 actualWidth/actualHeight
- [x] 更新 openApiSpec.ts 文档说明新字段

## Bug: API 生成的图文排版中文乱码
- [x] 排查图文排版生成 prompt 中中文文字的处理方式（根本原因：AI 图像生成模型无法正确渲染中文）
- [x] 确认 API 请求编码（JSON body、Content-Type）是否正确（编码正常，不是问题所在）
- [x] 修复乱码问题（方案A：图片不渲染文字，前端 HTML 叠加层渲染）

## Bug: 图文排版中文乱码修复（方案A：HTML叠加层渲染真实文字）
- [x] graphicLayoutService.ts：图像生成 prompt 去掉文字内容，改为版式结构描述（色块留白区域）
- [x] MediaLayout.tsx：叠加层从热区改为真实渲染文字（字体、字号、颜色、对齐）
- [x] 更新 OpenAPI 文档说明 textBlocks 叠加渲染方式

## Bug: 效果图/图文排版已无内置AI选项，但调用记录仍显示内置AI条目
- [ ] 排查 toolId=0 的调用日志来源（createAiToolLog 的调用点）
- [ ] 确认调用记录 UI 如何展示 toolId=0 的条目（是否应过滤或改为显示"内置AI"标签）
- [ ] 修复：移除内置AI选项后，toolId=0 的日志不应再产生或不应在记录中显示

## 调用记录 UI：已删除工具标签 + 内置AI使用清单
- [x] AiToolStats.tsx：getToolDisplayName 将 "工具#N" 改为 "已删除工具"
- [x] 整理内置AI（toolId=0）在平台各模块的使用情况清单

## 功能：四个模块关闭内置AI选项（强制选择外部工具）
- [ ] Presentation.tsx：showBuiltIn=false，未选工具时禁用生成按钮
- [ ] MediaLayout.tsx：showBuiltIn=false，未选工具时禁用生成按钮
- [ ] DesignAnalysis.tsx：showBuiltIn=false，未选工具时禁用生成按钮
- [ ] DesignPlanning.tsx：showBuiltIn=false，未选工具时禁用生成按钮

## 功能：AI分析图和设计规划关闭内置AI选项
- [x] DesignAnalysis.tsx：showBuiltIn=false，未选工具时禁用生成按鈕
- [x] DesignPlanning.tsx：showBuiltIn=false，未选工具时禁用生成按鈕

## Bug：图文排版 API 任务卡在 processing 状态
- [x] 排查 /api/v1/graphic-layout/generate 异步任务卡住原因（根因：Cloud Run 实例关闭中断后台任务 + MySQL REPEATABLE READ 导致 status 端点读取旧快照）
- [x] 修复：status 端点（tRPC + REST）改用 raw SQL 查询，并在每次轮询时自动将超过 15 分钟的 pending/processing 任务标记为 failed
- [x] 验证修复后 API 调用可正常完成并返回结果（6 个 vitest 测试全部通过；已清理 54 个历史卡住任务）

## Bug：API 调用记录次数显示为零
- [x] 排查 API 调用次数统计为零的原因（根因：apiTokens.list 过程返回对象中漏写了 callCount 字段）
- [x] 修复：在 routers.ts 的 apiTokens.list 返回对象中加入 callCount，同时移除前端的 (token as any) 强转
- [x] 验证修复后调用次数显示正确（2 个 vitest 测试通过）

## 项目看板功能改进
- [x] 数据库：projects.status enum 新增 'paused'（已暂停）选项
- [x] 后端：updateProject 支持 status='paused'，listProjects 筛选支持多个 status 値（字符串或数组）
- [x] 前端：项目详情页编辑对话框状态下拉新增"已暂停"选项，项目看板筛选改为多选
- [x] 前端：项目看板筛选栏状态筛选改为多选（Checkbox 下拉）
- [x] 验证：6 个 vitest 测试全部通过

## Bug：会议纪要录音格式不被转写服务支持
- [x] 排查前端录音使用的 MIME 类型（根因：timeslice 模式第 2+ 个 chunk 不含 webm 文件头，Whisper 无法识别格式）
- [x] 修复：WebSocket 流式转写活跃时跳过 Whisper fallback；fallback 时发送全量累积 chunks（含文件头），并做去重只追加新增部分
- [x] 验证：6 个 vitest 测试全部通过

## Bug：会议转写返回幻觉文字（非真实录音内容）
- [ ] 服务端过滤已知 Whisper 幻觉字符串（如"请大家记得点赞..."）
- [ ] 服务端检测音频是否有效（文件大小阈值），跳过静音片段
- [ ] 前端在 fallback 模式下增加音频能量检测，跳过静音 chunk

## 功能：会议纪要允许手动添加外部参会人员
- [x] AttendeeSelector 组件已支持手动输入外部人员姓名+身份备注（功能已存在）
- [x] 外部参会人员与内部成员在显示上已区分（黄色标识区分）
- [x] 手动添加的外部人员已参与会议纪要生成

## 功能：AI工具管理增加语音转录工具默认设置
- [x] AI工具类型增加 'speech_transcription' 类型（toolCapabilities.ts）
- [x] AI工具管理页面新增"语音转录"分类，可配置讯飞/Whisper 工具
- [x] meeting.transcribe 和 streamTranscribe 自动读取 speech_transcription 默认工具凭证
- [x] 8 个 vitest 测试全部通过

## Bug：语音转录工具无法在会议纪要中选择
- [x] 排查 AiToolSelector 过滤逻辑（根因：数据库存储旧值 speech_to_text，前端传旧值 speech_to_text，两者均与新值 speech_transcription 不匹配）
- [x] 修复：数据库更新讯飞工具 capabilities 为 speech_transcription；前端 AiToolSelector capability 改为 speech_transcription

## Bug：会议纪要生成无结果
- [x] 排查 meeting.generateMinutes 过程失败原因（根因：configJson 已是对象，JSON.parse 导致解析失败；apiSecret base64 编码错误）
- [x] 修复生成失败问题（修复 configJson 解析 + 修复数据库 apiSecret 编码 + 传入 toolId 到 invokeLLMWithUserTool）

## Bug 修复：讯飞实时转写有调用记录但无文字输出
- [x] 排查前端 AudioWorklet PCM 采集是否正确发送到 WS
- [x] 检查后端 WS 是否正确接收并转发给讯飞（根因：configJson JSON.parse 错误 + apiSecret base64 编码）
- [x] 修复：streamTranscribe.ts 防御性 JSON 解析 + 数据库 apiSecret 还原为原始值
- [x] AI 工具管理页面新增讯飞专用 AppID/APISecret 输入框

## 功能：会议纪要双模型选择
- [x] 会议纪要页面新增 LLM 总结工具选择器（独立于语音转写工具，标签"纪要总结 LLM"）
- [x] generateMinutes 过程支持传入 toolId（llmToolId）
- [x] 使用选定 LLM 工具调用大模型生成纪要（invokeLLMWithUserTool 第三参数传入 toolId）
- [x] 7 个 vitest 测试全部通过

## Bug 修复：讯飞实时转写有调用记录但无文字（第二轮）
- [x] 修复 AppID/APISecret 凭证填写错误（数据库 configJson 中 appId 和 apiSecret 字段值互换）
- [x] 验证讯飞 WS 连接成功（code=0, message=success）
- [x] 修复 AudioContext 强制 16000Hz 导致麦克风静音（改用系统默认采样率，AudioWorklet 内部重采样）
- [x] 修复 getUserMedia sampleRate 约束导致静音流（移除 sampleRate 约束）
- [x] 修复 source.connect 在 ws.onopen 内导致麦克风不采集（移到 ws.onopen 外立即执行）
- [x] 修复 flush 速率过快导致讯飞关闭会话（按 40ms 间隔发送缓存帧）
- [x] 修复 END 信号在 flush 期间丢失（flush 完成后自动发送结束帧）
- [x] 实时转写成功验证（文字实时出现）

## 优化：讯飞实时转写速度与显示
- [ ] 修复 partial 结果不实时显示（文字到最后才一次性出现）
- [ ] 预连接讯飞 WS（点击录音按钮时立即建立连接，减少 5 秒初始延迟）
- [ ] 长时间会议支持验证（讯飞单次会话最长 60 秒，需要自动续接）

## 优化：讯飞实时转写速度与显示（已完成）
- [x] 修复 partial 结果不实时显示（文字到最后才一次性出现）
- [x] 预连接讯飞 WS（toolId 设置后立即建立连接，减少初始延迟）
- [x] 长时间会议支持（讯飞 60 秒会话自动续接，无限时长）

## Bug 修复：讯飞实时转写连接不稳定（第三轮）
- [x] 修复讯飞 WS 连接失败时直接关闭客户端 WS 的问题（改为最多 3 次重试，指数退避 1.5s/3s/6s）
- [x] 修复 service instance invalid (code: 10008) 错误处理（添加可恢复错误码重试逻辑）
- [x] 增大 xfyunTranscription.ts 文件转写超时时间（60s → 120s）
- [x] 改善用户体验：讯飞连接失败时显示明确提示（重试中/已切换 Whisper）
- [x] 添加 Whisper 幻觉文字过滤（过滤"请大家记得点赞"等已知幻觉字符串）
- [x] 改善停止录音后的提示文字

## 移除 Whisper Fallback
- [x] 移除 ondataavailable 中的 Whisper 15s 分段转写逻辑
- [x] 移除 processAudioChunk、startSegmentTimer、filterHallucinations 等 Whisper 相关函数
- [x] 讯飞连接失败时直接显示错误并自动停止录音（不再静默切换）
- [x] 开始录音提示改为"实时转写连接中…"
- [x] 状态栏显示"实时转写连接中…"和"实时转写追录中"

## 优化讯飞实时转写体验
- [x] 修复停止录音后末尾约20秒内容丢失：stop()后保持WS存活等待final消息（最多15秒超时）
- [x] 停止录音后不立即清空streamingPartial，等onFinal回调后再清空
- [x] 加速缓冲帧flush：每次发4帧（原1帧），减少初始延迟约75%
- [x] vad_eos从5000ms降到3000ms，减少停止后等待时间
- [x] 停止录音提示改为"等待最后识别结果…"，final到来后显示"转写完成！"

## 自动保存草稿功能
- [x] 后端：meetingRouter.saveDraft mutation（创建/更新草稿文档）
- [x] 前端：录音中每5分钟自动保存转写草稿
- [x] 前端：停止录音后2秒自动保存一次（等待onFinal到来）
- [x] 前端：录音界面显示"草稿已保存 HH:MM"状态指示器

## Bug 修复：讯飞可恢复错误导致录音自动停止
- [x] 服务端：将可恢复错误（10165/10008/重试中/冷却重连）改为发送 type:"warning" 而非 type:"error"
- [x] 客户端 useStreamTranscribe：添加 onWarning 回调接口，warning 消息不触发 onError/stopRecording
- [x] MeetingMinutes.tsx：添加 onWarning 回调，只显示 toast 提示，不调用 stopRecording()
- [x] onError 仅用于真正致命的错误（凭证缺失、麦克风权限拒绝等），才触发 stopRecording

## Bug 修复：讯飞转写内容严重缺失（根本原因）
- [x] 服务端：connectXfyun() 清空 partialTexts 前先救援已积累文字（发 final 消息），防止 WS 错误时文字丢失
- [x] 服务端：session 结束时无论 textLen 是否为 0 都发送 final 消息，确保客户端 sentenceMap 始终被清空
- [x] 服务端：添加 partial 日志（sn/pgs/text），便于后续调试
- [x] 服务端：vad_eos 从 5000ms 提高到 10000ms，减少 session 碎片化
- [x] 客户端 useStreamTranscribe：onReady 时清空 sentencesRef，防止跨 session 的 sn 冲突
- [x] 客户端 MeetingMinutes：onReady 时清空 sentenceMapRef 并同步 transcript 状态
- [x] 客户端 MeetingMinutes：onFinal 后始终调用 setTranscript(confirmedTranscriptRef)，保持显示状态一致

## Bug 修复：上传 m4a 音频文件转写失败
- [x] 修复 xfyunTranscription.ts：m4a/mp4 格式需要先写入临时文件再用 ffmpeg 转换（因 moov atom 在文件末尾，无法从 pipe 读取）
- [x] 补充 audio/mp4、audio/m4a、audio/flac 等 MIME 类型映射
- [x] 添加转写日志（下载字节数、PCM 字节数）便于调试

## 功能改进：文件转写改用火山引擎豆包语音大模型
- [x] 实现 volcengineTranscription.ts（REST API，直接提交 S3 URL，无需 ffmpeg）
- [x] routers.ts 中文件转写改用火山引擎，移除讯飞 WebSocket 方案
- [x] 配置 VOLCENGINE_ASR_APP_ID 和 VOLCENGINE_ASR_ACCESS_TOKEN 环境变量

## 功能改进：文件转写改用火山引擎豆包语音大模型
- [x] 实现 volcengineTranscription.ts（REST API，直接提交 S3 URL，无需 ffmpeg）
- [x] routers.ts 中文件转写改用火山引擎，移除讯飞 WebSocket 方案
- [x] 配置 VOLCENGINE_ASR_APP_ID 和 VOLCENGINE_ASR_ACCESS_TOKEN 环境变量
- [x] 验证凭证连通性（状态码 20000000）

## 功能：AI 工具管理支持火山引擎语音识别
- [ ] 扩展 ai_tools 表支持 volcengine provider 和 speech_transcription 能力
- [ ] AI 工具管理页面支持添加火山引擎语音识别工具（App ID + Access Token）
- [ ] 会议纪要模块文件上传转写支持工具选择（火山引擎 / 讯飞）
- [ ] 根据选择的工具调用对应的转写服务

## 功能：AI 工具管理支持火山引擎豆包语音识别
- [x] AiToolsManagement 添加豆包语音工具类型检测（isVolcengineSpeechTool）
- [x] 添加 App ID + Access Token 表单字段（存入 configJson）
- [x] 添加工具卡片显示和凭证编辑功能
- [x] inferCapabilities 添加豆包语音 → speech_transcription 能力映射
- [x] transcribe 过程支持读取 toolId 对应工具的 configJson 凭证
- [x] volcengineTranscription.ts 支持传入自定义凭证（覆盖环境变量）

## 功能：实时录音支持火山引擎流式语音识别
- [ ] 实现 volcengineStreamTranscribe.ts（火山引擎 sauc WebSocket 服务端）
- [ ] streamTranscribe.ts 支持根据 toolProvider 切换讯飞/火山引擎
- [ ] AiToolsManagement 添加火山引擎流式识别工具类型（isVolcengineSpeechTool 复用）
- [ ] 会议纪要实时录音工具选择器支持切换引擎
- [ ] inferCapabilities 确保流式识别工具也映射到 speech_transcription

## Bug 修复：火山引擎实时流式语音识别 provider 字段为 null
- [x] 修复 routers.ts：create 过程 input schema 缺少 provider 字段，导致前端传的 provider="volcengine_speech" 被 zod 过滤掉
- [x] 修复数据库中已有的错误记录（id=1500001）：设置 provider="volcengine_speech"，将 accessToken 从 configJson 移到 apiKeyEncrypted（加密存储），configJson 只保留 appId 和 provider
- [x] 验证 streamTranscribe.ts 路由逻辑：读取 configJson.provider，正确路由到火山引擎

## Bug 修复：火山引擎实时转写停止后会议内容全是重复文字
- [x] 根本原因：火山引擎每次响应的 utterances 数组是累积的（包含从会话开始到当前所有已确认句子），代码每次都把所有 definite utterances 重新发一遍 final 消息
- [x] 修复 volcengineStreamTranscribe.ts：添加 sentDefiniteCount 计数器，用 newDefinite.slice(sentDefiniteCount) 只发送新增的 definite 句子，跳过已发过的

## 会议纪要工具选择区域布局调整
- [x] 将大模型选择和语音转写选择从并列改为上下排列
- [x] 在大模型选择和语音转写选择之间增加录音识别引擎选择（AiToolSelector，capability="speech_transcription"）
- [x] 拆分 speechToolId 为 streamToolId（实时录音识别）和 fileToolId（文件转写），两者独立选择

## AI 工具管理默认工具配置拆分
- [x] 查看默认工具配置的数据库结构（aiToolDefaults 表，capability 字符串为 key）
- [x] 将语音转写默认工具拆分为“实时录音识别”和“文件转写”两个独立配置项
- [x] 更新前端 AiToolsManagement 页面的默认工具配置 UI（DISPLAY_CAPABILITIES 拆分为 stream_transcription 和 file_transcription）
- [x] 更新 toolCapabilities.ts 添加 stream_transcription 和 file_transcription 类型及对应语音工具的能力映射
- [x] 更新 MeetingMinutes.tsx 中 AiToolSelector 的 capability 参数为新 key

## Bug 修复：生产环境火山引擎实时录音超时 (45000081)
- [x] 分析 flushPending 逻辑，找出生产环境延迟导致超时的根本原因
- [x] 修复：提前发送音频帧，减少等待 session_id 的时间，增加心跳保活

## UI 修复：AiToolSelector 模型名称超出显示框
- [x] 修复 AiToolSelector 宽度过窄导致名称被截断的问题

## UI：生成记录每个模块默认显示两排缩略图，超出部分折叠
- [x] 为每个模块的 grid 添加固定两行高度截断（max-height: 240px），超出时显示"展开全部 N 条"按钮，展开后显示"收起"（阈值 >6 条）

## Bug 修复：AI 视频生成记录没有缩略图
- [x] 查看 AI 视频生成代码，了解视频 URL 保存逻辑
- [x] 在视频生成完成后自动生成缩略图（图生视频用输入图，文生视频用 AI 生成预览图）
- [x] 更新 video_history 表添加 thumbnailUrl 字段，更新 toHistoryItem 映射函数

## Bug 修复：AI 视频生成记录无法删除
- [x] 查找删除逻辑 bug 原因：history.delete 过程只操作 generation_history 表，未处理 id > 1000000 的视频记录
- [x] 修复删除逻辑：在 history.delete 过程中加入 id > 1000000 判断，路由到 deleteVideoHistory

## 功能：生成记录批量删除
- [x] 服务端：添加 history.batchDelete 过程，支持混合 ID（普通记录 + 视频记录）
- [x] 前端：添加"选择"按钮切换多选模式，卡片左上角显示复选框
- [x] 前端：顶部工具栏显示已选数量、全选/取消全选、删除按钮
- [x] 前端：批量删除确认弹窗，显示将删除的数量

## Bug 排查：图文排版功能网页与 API 直接调用效果不一致
- [x] 对比前端 tRPC 调用参数与 REST API 调用参数：REST API 缺少 packId 和 assetConfig 新格式支持
- [x] 修复 REST API graphic-layout/generate：添加 packId 支持（验证存在性），assetConfig 新格式支持，更新 OpenAPI 文档

## Bug 修复：图文排版生成图片出现灰色横条装饰元素
- [x] 分析 graphicLayoutService.ts prompt 构建逻辑：文字区域描述中的 SOLID COLOR RECTANGLE 说法导致 AI 生成灰色横条
- [x] 修复：将文字区域描述改为 seamless background continuation，明确禁止 gray bars/rectangles/placeholder shapes，同时在 imageGenStyleSuffix 中加入禁止语句
## 数据库同步：图文排版 image_generation 提示词
- [x] 将数据库 graphic_layout_prompts 表中 type='image_generation' 的 prompt 字段同步更新为修复后版本（禁止灰色横条）
## Bug 修复：图文排版 REST API 中文文字消失
- [x] 安装 @napi-rs/canvas 并下载 Noto Sans CJK SC 中文字体到服务器（已预装）
- [x] 实现 compositeTextOnImage 工具函数（服务端将 textBlocks 绘制到背景图上）
- [x] graphicLayoutService.ts 生成每页后调用合成，存储 compositeImageUrl
- [x] REST API 返回 compositeImageUrl 作为最终图片，网页端继续使用 HTML 叠加层
- [x] 修复 CloudRun 部署环境中文字体缺失：将 NotoSansCJKsc 字体文件打包到 server/assets/fonts/，使用内嵌 family name "Noto Sans CJK SC" 注册
## Bug 修复：图文排版生成记录无法删除（提示“记录不存在”）
- [x] 定位删除逻辑代码路径（tRPC router + History 页面）
- [x] 找到根本原因：generation_history.id 已达 4,230,006，超过视频 ID 偏移量 1,000,000，导致 layout_design 记录被误判为视频记录
- [x] 修复：将视频 ID 偏移量从 1,000,000 改为 100,000,000（db.ts + routers.ts 全部同步更新）
## 重构：彻底消除视频记录 ID 偏移量
- [x] video_history 写入时同步在 generation_history 创建代理条目（module='ai_video', inputParams.videoHistoryId）
- [x] 迁移存量 7 条 video_history 数据到 generation_history 代理条目
- [x] 更新 db.ts listGroupedHistory：不再合并 videoHistory，直接从 generation_history 查询 ai_video
- [x] 更新 routers.ts history.delete/batchDelete/getById：删除所有 100000000 偏移量逻辑，增加级联删除 video_history
- [x] 更新视频生成完成后的状态同步：通过 syncVideoProxyEntry 同步更新 generation_history 代理条目
- [x] 前端 History.tsx：无需修改（不依赖 ID 偏移量）
## 性能优化：历史记录删除响应速度
- [x] 分析删除慢的根本原因：前端无乐观更新 + 服务端删除前多一次全行 SELECT + 递归串行删除子记录
- [x] 前端乐观更新：点击删除立即从列表移除，异步后台完成，失败时回滚（onMutate/onError/onSettled 模式）
- [x] 服务端查询精简：新增 getGenerationHistoryModuleById（只取 module + inputParams），替代全行 SELECT
- [x] 子记录批量删除：改用 BFS + inArray 一次性删除所有后代，替代递归串行 await
- [x] 批量删除并行化：Promise.all 并行处理所有 ID，替代 for 循环串行
## 修复：图文排版历史记录点击行为
- [x] 修复 layout_design 点击缩略图直接跳转页面的问题，改为打开历史记录详情窗口
- [x] 详情窗口展示多页图片轮播（左右箭头、圆点导航），优先使用 compositeImageUrl
- [x] 详情窗口支持下载当前页/下载全部页、复制内容文案、继续编辑按鈕

## Bug 修复：图文排版网页端文字位置与图片构图不对应
- [x] 恢复 textDescriptions 中的文字内容（之前为修复中文乱码而删除），帮助 AI 理解构图意图，同时保留 DO NOT RENDER 指令防止 AI 渲染文字
## Bug 修复：图文排版可编辑状态下出现错位中文标题叠加
- [ ] 排查可编辑视图中背景图是否错误使用了 compositeImageUrl（含烧录文字），导致 HTML 文字层与图片内文字双重叠加且错位
- [ ] 确保网页可编辑视图始终使用纯背景图（rawImageUrl），compositeImageUrl 仅用于导出/API

## Bug 修复：图文排版可编辑状态下出现错位中文标题叠加
- [x] 排查可编辑视图中背景图含文字的根因：AI prompt 包含实际文字内容导致模型渲染文字
- [x] 修复：从 textDescriptions 中移除 [content: "..."] 文字内容，只保留区域位置描述，加强 NO text rendering 指令

## 重构：AI 生图带文字，编辑时才叠加 HTML
- [x] 服务端：prompt 恢复包含文字内容，改为强化"正确渲染中文文字"指令（而非禁止）
- [x] 服务端：compositeImageUrl 生成后作为主显示图（存入 displayImageUrl 或直接覆盖 imageUrl 逻辑）
- [x] 前端：PageImageViewer 默认显示 compositeImageUrl（完整带文字图），不显示 HTML 文字叠加层
- [x] 前端：所有文字块均有透明热区，点击弹出编辑框（不再切换背景图，inpainting 基于 compositeImageUrl）
- [x] 前端：inpainting 完成后重新合成 compositeImageUrl 并更新显示
- [x] 导出 PDF/图片改用 compositeImageUrl

## 图文排版大模型选择功能
- [x] toolCapabilities.ts 增加 layout_plan capability
- [x] AiToolsManagement.tsx 增加图文排版规划工具选项
- [x] graphicLayoutService.ts 增加 planToolId 参数，传给 invokeLLMWithUserTool
- [x] routers.ts generate procedure 增加 planToolId 字段
- [x] MediaLayout.tsx 增加排版规划模型选择栏（在图像生成工具上方）

## Bug 修复：生产环境中文乱码 + 默认图像生成工具失效
- [x] 排查 compositeTextOnImage.ts 字体别名问题：registerFromPath 用了自定义别名（NotoSansCJKsc），但 getFontSpec 使用的是字体内嵌真实名称（"Noto Sans CJK SC"），生产容器无系统字体时匹配失败导致乱码
- [x] 修复字体注册别名：改为 "Noto Sans CJK SC"，与 getFontSpec 中的字体名保持一致
- [x] 修复 ai_tool_defaults 中 image_generation 默认工具：510007 已被删除，更新为 Gemini 3（id=240008）
- [x] 为 Gemini 3 补充 image_generation capability 到数据库

## 素材库去重
- [x] 清除素材库中所有重复图片：136 条记录中删除 92 条重复，保留 44 条（每组保留最早上传的一张）

## 版式包导入素材库
- [x] 将现有版式包图片（Blueprint Minimalist）写入 assets 表，category='layout_pack'
- [x] 素材库前端新增"版式包"分类（LayoutTemplate 图标，靛蓝色）
- [x] 版式包处理完成后自动同步到素材库（extractGraphicStylePackAsync 末尾写入 assets）

## 图文排版：从素材库选择版式包
- [x] 图文排版页面版式包区域增加"从素材库选择"入口
- [x] 选中素材库中的 layout_pack 后，加载对应 graphic_style_packs 的 styleGuide 作为排版提示词
- [x] 后端 tRPC 接口：graphicStylePacks.getByAssetUrl（按 fileUrl 查找版式包）
- [x] 后端 tRPC 接口：assets.listByCategory（按分类查询素材）

## 版式包批量上传
- [x] 后端：graphic_style_packs 新增 sourceFileUrls JSON 字段，支持多图 URL 数组
- [x] 后端：extractGraphicStylePackAsync 支持多图并行下载和处理
- [x] 前端：上传对话框支持多选图片，展示已选缩略图预览，确认后并行上传
- [x] 前端：素材库多选也支持传入所有 URL 创建版式包

## 版式包素材库入口：支持选择任意素材进行学习
- [x] 将"素材库"入口弹窗改为两个标签页：「已学习版式包」和「从素材库学习」
- [x] 「已学习版式包」标签：只显示 layout_pack 分类，选中后直接调用 styleGuide（原有逻辑）
- [x] 「从素材库学习」标签：显示所有素材，选中后触发 createPackMutation AI 学习流程
- [x] 后端新增 assets.listAll 接口（返回所有非文件夹素材，最多 300 条）

## Bug：图文排版生成图片中非标题文字重复/重叠
- [ ] 查找文字重复/重叠的根本原因（排版数据 vs 渲染逻辑）
- [ ] 修复重复和重叠问题

## Bug 修复：图文排版文字重叠（AI 图已含文字 + canvas 二次合成）
- [x] 确认根本原因：image prompt 要求 AI 渲染文字，canvas 又二次叠加，造成双重文字
- [ ] 修改 graphicLayoutService.ts：取消 canvas 合成，直接用 AI 生成图作为 compositeImageUrl

## Bug 修复：图文排版文字重叠（方案1）
- [x] 修改 graphicLayoutService.ts image prompt：去掉 RENDER text 指令，改为留白区域
- [x] 更新数据库存储的 image_generation prompt，明确禁止 AI 渲染任何文字

## 版式包板块按钮整合
- [x] 「上传学习」改名为「图片学习」，功能不变
- [x] 「素材库」改名为「版式包库」，去掉「从素材库学习」标签页，只展示已学习版式包

## 版式包选择 UX 改造
- [x] StylePack 接口添加 thumbnails 和 sourceFileUrls 字段
- [x] StylePackCard 卡片顶部展示缩略图（取 sourceFileUrls 前几张或 sourceFileUrl）
- [x] 版式包库弹窗改为直接使用 stylePacks 数据，展示名称+缩略图，点击只做选中（不自动提取提示词）
- [x] 修复：从版式包库选中后 selectedPackId 正确更新，左侧卡片高亮

## Bug 修复：版式包卡片缩略图裁切 + 图文排版生成图异常
- [x] StylePackCard 缩略图改为 object-contain，完整展示参考图不裁切
- [x] 版式包库弹窗缩略图同步修改为 object-contain
- [x] 排查 graphicLayoutService.ts 中 image prompt 导致生成工程图/蓝图风格的原因
- [x] 修复 prompt：禁止生成技术制图、标注线、百分比数字、工程图样式；确保生成中文排版图

## Bug 修复：图文排版生成核心问题（第二轮）
- [x] 修复文字合成失败：用 sharp+SVG 方案重写 compositeTextOnImage，解决 @napi-rs/canvas 中文渲染失败问题
- [x] 修复风格传递：将版式包参考图（sourceFileUrls）加入 originalImages，让 AI 直接看到参考图学习视觉风格
- [x] 修复 assetDesc prompt：明确区分「风格参考图」和「内容素材图」，避免 AI 混淆两类图片的用途

## 图文排版「继续编辑」功能
- [x] 生成记录「继续编辑」按钮点击后，打开图文排版页面并恢复版式包、素材、提示词等参数
- [x] 数据库 graphicLayoutJobs 表新增 stylePrompt 字段（已迁移）
- [x] 服务端 generate mutation 存储 stylePrompt，list 接口返回 stylePrompt
- [x] handleContinueEdit 函数：恢复版式包、素材（per_page/by_type/legacy 三种模式）、风格提示词
- [x] URL 参数 jobId 恢复：从 History 页跳转时自动恢复所有表单参数（docType、aspectRatio、pageCount、contentText、title、stylePrompt、packId、assets）

## 版式包风格提示词保存与复用
- [x] 数据库 graphic_style_packs 表新增 savedStylePrompt 字段（已迁移）
- [x] 服务端新增 graphicStylePacks.saveStylePrompt mutation（保存提示词到版式包）
- [x] 前端新增「保存提示词」按钮（绿色，位于「提取提示词」左侧）
- [x] 版式包标题旁显示「已保存」绿色徽章（当该版式包有 savedStylePrompt 时）
- [x] 点击版式包卡片时，若有 savedStylePrompt 则自动加载到提示词输入框并 toast 提示

## 图文排版重构：AI直接渲染文字 + Inpainting编辑
- [x] graphicLayoutService.ts：修改 imageGenStyleSuffix prompt，改为主动要求 AI 渲染所有文字到指定位置
- [x] graphicLayoutService.ts：取消 canvas 合成步骤（compositeTextOnImage），compositeImageUrl 直接等于 imageUrl
- [x] routers.ts inpaintTextBlock：更新 inpainting prompt，要求 AI 在遗罩区域重新渲染指定文案，保持周边设计不变
- [x] 前端 MediaLayout.tsx：保留透明热区点击机制，移除对 compositeImageUrl 的特殊处理（直接用 imageUrl）
- [x] 前端 MediaLayout.tsx：编辑弹窗标题改为「 AI 重绘文字」，添加重绘时间说明（需 5–15 秒）

## 移除 generateImageWithTool 静默 fallback
- [x] 去掉 toolId 为空时静默用内置 AI 的 fallback，改为抛出明确错误
- [x] 去掉工具无 apiEndpoint/apiKeyEncrypted 时的静默 fallback
- [x] 去掉 key pool 无可用 key 时的静默 fallback
- [x] 去掉 unknown provider 时的静默 fallback

## 图文排版生成记录展示大模型名称
- [x] 数据库 graphic_layout_jobs 表新增 modelsUsed 字段（JSON 数组，存所有页用到的模型名去重）
- [x] graphicLayoutService.ts：每页收集 genResult.modelName，完成后写入 modelsUsed
- [x] list/status 接口返回 modelsUsed 字段（list 和 getGraphicLayoutJobRaw 均已更新）
- [x] 生成记录 UI 展示模型名 badge（支持多个）：MediaLayout.tsx 结果页头部 + History.tsx 详情面板均展示

## 历史记录页图文排版面板按钮调整
- [x] 去掉重复的下载按钮（保留「下载全部」，去掉单页下载）
- [x] 添加「保存到素材库」按钮

## 历史记录弹窗顶部通用下载按钮调整
- [x] layout_design 模块隐藏顶部通用「下载」按钮（避免与内容区「下载全部」重复且只下载第一页）

## AI效果图/AI平面图详情弹窗 UI 优化
- [x] 提示词整体移到图片下方（ai_render 和 color_plan 均已调整）
- [x] 顶部只保留标签行（初始生成/第N次修改 + 时间 + 模型 + 参数badges）和右侧操作按钮

## 图文排版版式包「保存提示词」自动加载修复
- [x] 修复版式包数据刷新后 savedStylePrompt 未自动填入 stylePrompt 输入框的问题（新增 useEffect 监听 selectedPackId + stylePacks 变化，当输入框为空时自动填入）

## 关联项目时自动同步图片到素材库
- [x] 在 history.updateProject 中，关联项目时自动将 ai_render/color_plan/analysis_image 的 outputUrl 同步到素材库
- [x] layout_design 通过 inputParams.jobId 找到 graphicLayoutJob，逐页同步所有页面图片
- [x] 已有去重检查（findAssetByUrl），已存在但未关联项目的素材自动补充 projectId
- [x] 同步失败不阻断关联项目主流程（try/catch）

## 全局 UI 优化：模块标题移入 header
- [x] DashboardLayout：侧边栏展开时顶部显示 logo，header 左侧改为显示当前模块名称
- [x] 批量删除各页面内容区顶部的 h1 模块标题（已移入 header 显示）

## Header 模块简介
- [ ] 在 header 模块名称旁加一行小字简介，替代原内容区描述文字

##- [x] Header 进一步优化
- [x] 简介改为行内显示（模块名称 | 简介），压缩 header 高度，AI 效果图页面 header 下方加工具栏（AI 工具选择器）
## 设计任务书功能
- [x] 数据库：design_briefs 表（任务书）+ design_brief_inputs 表（输入素材记录）
- [x] 后端：designBriefsRouter（generate/list/get/delete/extractUrl）
- [x] 后端：db helpers（listDesignBriefs/getDesignBriefById/createDesignBrief/updateDesignBrief/deleteDesignBrief/listDesignBriefVersions/createDesignBriefInputs/listDesignBriefInputsByHistory）
- [x] 前端：DesignBrief.tsx（多源输入：文字/文件/URL/素材库/项目文档；版本历史；迭代生成；Markdown 输出+复制+下载）
- [x] 路由注册：/design/brief，导航已存在

## 会议纪要功能修复
- [x] 会议纪要生成结果支持直接在页面内编辑，编辑后点击保存按钮存入项目文档
- [x] 修复项目文档内会议纪要文件无法打开的问题

## 会议纪要工具选择器修复
- [ ] 修复会议纪要 LLM 工具选择器未生效问题：llmToolId 未传给后端，导致始终使用平台默认模型

## AI工具选择器修复
- [x] 修复 MeetingMinutes/DesignPlanning 的 AiToolSelector 用 category 而非 capability 过滤导致工具列表为空
- [x] 去掉 invokeLLMWithUserTool 的静默回退逻辑，工具不可用时直接报错

## AI工具一键测试
- [x] AI 工具管理页面添加一键测试按鈕，验证 API Key 和接口地址是否可用

## 测试工具修复
- [x] 修复 testTool 改为走 invokeLLMWithUserTool（与实际调用路径一致），而非直接 fetch apiEndpoint

## 测试工具非LLM工具处理- [x] testTool 对语音识别/图像生成等非语言模型工具跳过测试并给出明确提示，不走LLM回退

## 侧边栏手风琴模式
- [x] 侧边栏改为手风琴模式：每次只展开一个下拉菜单，打开新菜单时自动收起上一个

## 会议纪要生成记录编辑与下载
- [x] 修复 Gemini 3 Flash model 名称格式错误（添加 models/ 前缀，使用 configJson.modelName）
- [x] 会议纪要生成结果（MeetingMinutes 页面）添加下载 Markdown 按钮
- [x] 历史记录页面（History 页面）会议纪要记录添加编辑按钮（内联编辑 + 保存到数据库）
- [x] 历史记录页面会议纪要记录添加下载 MD 按钮
- [x] 后端 history.updateContent tRPC 过程（更新 outputContent）
- [x] 后端 db.updateGenerationHistoryContent 辅助函数

## 会议纪要弹窗与项目文档改进
- [x] 项目文档页面（ProjectDetail）会议纪要记录添加编辑和下载 MD 功能
- [x] 生成记录（History）会议纪要弹窗 UI 参照图文排版弹窗形式重新设计（全宽内容区、工具栏样式统一）

## 会议纪要弹窗细节优化
- [x] 删除 header 工具栏中的复制按钮（meeting_minutes）
- [x] 将 AI 工具/模型名信息从 header 移到底部操作区显示

## 设计任务书 AI 工具选择器
- [x] 在内容区右上角添加 AI 工具选择器，样式和间距参考 AI 效果图页面标准

## 设计任务书 UI 大调整
- [ ] 去掉左右两侧分栏（版本历史列表、右侧信息栏）
- [ ] 输入卡片在上、输出卡片在下（上下布局）
- [ ] 生成逻辑改为：先选择项目 → 添加文件/描述需求变更 → AI 自动整合新信息与该项目最新一版任务书生成新版
- [ ] 新上传的文件和链接自动同步到项目文档
- [ ] 底部添加 AI 修订对话框（输入修改意见，AI 基于当前版本润色/补充）

## 设计任务书 UI 大调整
- [x] 去掉左右两侧分栏（版本历史列表、右侧信息栏）
- [x] 输入卡片在上、输出卡片在下（上下布局）
- [x] 生成逻辑改为：先选择项目 → 添加文件/描述需求变更 → AI 自动整合新信息与该项目最新一版任务书生成新版
- [x] 底部添加 AI 修订对话框（输入修改意见，AI 基于当前版本润色/补充）
- [x] 输出卡片全文显示设计任务书，不截断内容
- [ ] 新上传的文件和链接自动同步到项目文档（待后续实现）

## 出品标准 - 提示词管理
- [x] 在出品标准页面添加会议纪要和设计任务书的系统提示词查看和编辑功能
- [x] 后端支持保存/读取模块提示词（meeting_minutes_prompts 和 design_brief_prompts 表）
- [ ] 会议纪要和设计任务书的 LLM 调用改为从数据库读取提示词（有自定义则用自定义，否则用默认）

## 出品标准 - 删除演示文稿 Tab
- [x] 删除出品标准页面的「演示文稿」 Tab（仅删除 Tab 展示，不动功能代码）

## 设计任务书页面优化
- [x] 打开页面时工作区保持空白，不自动加载上一版任务书
- [x] 选择项目后再加载该项目的上一版任务书到工作区
- [x] 宽屏时左右排列，左卡（输入）占 1/3 宽度，右卡（输出）占 2/3 宽度

## 设计任务书 - 接入自定义提示词
- [x] 在设计任务书生成路由中，从 design_brief_prompts 表读取自定义提示词，有自定义则用自定义，否则用代码内置默认値

## 所长 AI 助手
- [x] 数据库：新增 director_conversations（对话历史）和 director_workspace_items（工作区成果）表
- [x] 后端：所长对话路由，支持 system prompt、工具调用（查项目/任务/成员）、对话历史
- [x] 前端：重构工作台首页（删除快捷入口/最近项目/最近AI生成，改为问候卡+项目卡片+任务列表）
- [x] 前端：新增对话页面（左侧1/3聊天栏 + 右侧2/3图片工作区网格，支持缩放和选中继续编辑）
- [x] 前端：对话中支持上传素材的交互提示

## 所长 - 接入 AI 工具管理
- [x] 所长 LLM 调用改用 invokeLLMWithUserTool，走 AI 工具管理里的默认工具

## 所长 - 独立模型配置
- [x] 在 AI 工具管理页面给所长添加独立的模块模型配置（与会议纪要、设计任务书等模块一致）
- [x] directorRouter 改为读取所长专属模块配置，而非默认工具

## 管理板块 - 删除工作流模块
- [x] 删除侧边栏工作流入口
- [x] 删除工作流路由和页面组件

## 所长 - 直接调用功能模块
- [x] 所长对话框支持图片上传（本地上传 + 从素材库选图）
- [x] 所长后端新增 generate_image 工具（text-to-image + image-to-image），生成结果存入工作区
- [x] 所长接入设计任务书生成（generate_document 工具）
- [x] 所长接入案例调研报告生成（generate_document 工具）
- [x] 所长接入内容创作生成（generate_document 工具，支持小红书/公众号/Instagram）
- [x] 消息底部显示可下载文件按钮（.md）

## AI 工具管理 - 添加模型 ID 字段
- [x] 在"添加 AI 工具"表单中新增"模型 ID"输入框（写入 configJson.modelName），方便添加 Gemini 3.1 Pro 等需要指定模型 ID 的工具

## Bug 修复：AI 工具测试按钮 Failed to fetch
- [x] 诊断原因：testTool 向 Gemini 3.1 Pro 等慢速模型发请求超过 30s，被代理层超时切断
- [x] 修复：在 testTool 后端加 25s 超时，超时后返回友好错误而非崩溃

## Bug 修复：任务详情弹窗删除按钮不可见
- [x] 诊断：删除按钮代码存在，但弹窗无 max-h/overflow 设置，内容多时底部被截断
- [x] 修复：为任务详情 DialogContent 添加 max-h-[90vh] overflow-y-auto

## AI 工具管理 - 启用/停用开关
- [x] 在 aiTools 表中添加 enabled 字段（默认 true）（已有 isActive 字段，无需迁移）
- [x] 后端 listForUser 等查询过滤掉 enabled=false 的工具（管理接口除外）（已内置）
- [x] 管理页面添加启用/停用切换开关，停用工具显示在“暂不启用”分区

## AI 工具管理 - 宽屏左右分栏布局
- [ ] 宽屏下改为左右分栏：左栏工具列表，右栏统计/能力默认配置

## Bug 修复：AI 效果图批量生成只生成 1 张
- [x] 根因：单/多 job 轮询的 enabled 条件用 <=1 / >=2 导致竞态，count=3 时单 job 轮询先启动
- [x] 修复：改为严格等于（=== 1 / > 1），彻底消除竞态

## Bug 修复：批量生成效果图只成功 1 张（Gemini 并发限制）
- [x] 根因：3 个 job 并发随机抽 Key，概率上 3 次都打到主 Key，触发 503/超时
- [x] 修复：在 keyPool.ts 添加 pickKeyByIndex，批量生成时按 index 轮询分配 Key（job0→主Key, job1→备用Key, job2→主Key...）
- [x] 修改 generateImageWithTool 接受 batchIndex 参数
- [x] 修改 generateRenderingInBackground 接受 batchIndex 并传递给 generateImageWithTool
- [x] 修改批量 for 循环传入 i 作为 batchIndex

## 批量生成数量上限改为 2 张
- [x] 前端 DesignTools.tsx 生成数量选项从 [1,2,3] 改为 [1,2]，最多同时生成 2 张

## Bug 修复：AI 效果图 2048 分辨率实际只生成 1368
- [x] 排查分辨率参数传递链路（前端选项值→后端 resolution 参数→generateImageWithTool→API size 参数）
- [x] 修复 2048 分辨率选项：Gemini 分支现在根据 genOpts.size 的最大边长映射到正确的 imageSize token（≥1536→"2K"，≥3072→"4K"）

## 分辨率选项简化
- [x] 去掉高清 (1536px) 选项，只保留标准 (1024px) 和超高清 (2048px)

## Bug 修复：AI 视频生成记录无法查看视频（只显示图片）
- [ ] 排查视频生成记录存储字段（outputUrl 是否保存的是视频 URL 还是封面图 URL）
- [ ] 排查前端历史记录展示逻辑（是否用 img 标签而非 video 标签渲染视频记录）
- [ ] 修复：视频类型记录用 video 标签展示，支持播放

## Bug 修复：AI 视频生成记录无法查看视频（只显示图片）
- [x] 排查：syncVideoProxyEntry 只把 thumbnailUrl 存入 outputUrl，未存视频 URL
- [x] 修复 db.ts syncVideoProxyEntry：新增 videoUrl 参数，存入 inputParams.videoUrl
- [x] 修复 routers.ts video.getStatus：视频完成时把 permanentVideoUrl 传给 syncVideoProxyEntry
- [x] 修复 routers.ts history.getById：ai_video 记录若 inputParams 无 videoUrl，自动从 video_history 表补查
- [x] 修复 History.tsx：新增 VideoDetailView 组件，优先读 inputParams.videoUrl 播放视频，outputUrl 仅作封面图

## Bug 修复：AI 视频历史记录下载按钮打开的是图片而非视频
- [x] 修复 History.tsx 弹窗下载按钮：ai_video 模块从 inputParams.videoUrl 获取视频地址，下载 .mp4 文件

## 优化：AI 视频历史记录弹窗按钮改为全屏播放
- [x] 将下载按钮改为"全屏播放"按钮，点击打开全屏视频播放窗口（含下载按钮和关闭按钮，点击背景也可关闭）

## Bug 修复：项目文档里 AI 视频链接打开是图片
- [x] ProjectDetail.tsx 文档列表中 ai_video 模块的查看按钮改为全屏视频播放，从 inputParams.videoUrl 读取视频地址

## 功能优化：项目文档中 AI 视频以缩略图卡片形式展示
- [x] ProjectDetail.tsx 中 ai_video 从文档列表移到设计辅助网格区域，以缩略图卡片形式显示（封面图+播放图标+悬停操作）

## 功能：AI 视频增加 480p 分辨率选项
- [x] 前端 AI 视频工具增加 480p 选项，并根据模型（Fast 最高 720p，标准版最高 1080p）动态限制可选分辨率
- [x] 后端 resolution 参数支持 480p 并正确传递给 Seedance API

## 功能：接入 Veo 3 视频生成工具
- [x] 调研 Veo 3 API 接入方式（PiAPI）和参数规格
- [x] 实现后端 Veo 3 生成逻辑（submitVeo3VideoTask + queryVeo3VideoTask，支持文生视频和图生视频）
- [x] 前端视频生成工具支持 Veo 3：时长按鈕改为 4s/6s/8s，分辨率限制为 720p/1080p，选择 Veo3 工具时自动适配

## 功能：任务自动完成
- [x] 排查任务表（tasks）的 progress、status、reviewerId、reviewStatus 字段结构
- [x] 后端： updateProgress 过程增加自动完成逻辑（progress=100 且 reviewerId 为空时自动设置 status='done' + completedAt）
- [x] 后端： reviewDeliverable 审核通过时已自动设置 status='done'（原有逻辑正确）
- [x] 前端： submitProgress 回调检查 autoCompleted 标志，自动更新 UI 状态并弹出成功提示

## Bug 修复：项目状态修改保存失败
- [x] 排查项目状态修改的后端过程（updateProject/updateStatus）和错误日志
- [x] 修复：projects.update 和 projects.create 的 Zod 枚举加入 "paused" 选项

## Bug 修复：演示文稿去除文字功能只显示即梦工具，Gemini 未出现
- [x] 定位去除文字工具选择器的能力标签过滤逻辑
- [x] 给 Gemini 3.1 加上 "image" 能力标签
- [x] AiToolSelector 支持数组 capability （OR 逻辑），Presentation.tsx 使用 ["image", "image_generation"] 过滤

## Bug 修复：演示文稿文件转换图片裁切错位
- [x] 排查文件转换图片裁切坐标计算逻辑（Y轴偏移导致内容偏上）
- [x] 修复：单张图片页面直接用原图铺满整页，不再裁切；多张独立图片时加 1% padding 避免边缘截断
- [x] 优化：将 sizing contain 改为 cover，减少独立图片块的分割感

## Bug 修复：演示文稿文件转换图片位置偏移（二次修复）
- [x] 分析 pptxgenjs sizing:cover 对竖版图片的处理方式（cover 会居中裁切，导致内容偏移）
- [x] 修复：单张图片页面用精确英寸尺寸（x:0, y:0, w:slideW, h:slideH）直接展开，不使用 sizing 属性，彻底消除偏移和裁切

## 重构：演示文稿板块全新工作流
### 工作流：项目描述 → AI提示词生成 → 图文排版生成 → 可编辑PPT导出

**数据库设计**
- [ ] 新增 presentation_projects 表（id, userId, projectId, title, description, designThoughts, targetPages, status, createdAt）
- [ ] 新增 presentation_assets 表（id, presentationId, fileUrl, fileName, mimeType, order）
- [ ] 新增 presentation_slides 表（id, presentationId, order, prompt, imageUrl, status, textElements JSON, regenerateCount）
- [ ] 执行数据库迁移

**后端**
- [ ] presentations.create / get / list / delete CRUD
- [ ] presentations.generatePrompts：AI 根据描述+素材生成每页提示词
- [ ] presentations.updateSlidePrompt：用户编辑单页提示词
- [ ] presentations.generateSlideImage：根据提示词+素材生成整页图文排版图片（含文字坐标存储）
- [ ] presentations.updateSlideText：用户修改文字后 inpainting 局部重绘
- [ ] presentations.regenerateSlide：整页重新生成
- [ ] presentations.exportPptx：读取精确坐标生成可编辑 PPTX

**前端**
- [ ] 演示文稿主页：项目列表 + 新建入口
- [ ] Step 1 输入页：项目描述、设计思路、目标页数、素材上传
- [ ] Step 2 提示词审核页：每页提示词卡片，可编辑/增删页面
- [ ] Step 3 图文排版生成页：每页生成预览，文字编辑、局部重绘、整页重生成
- [ ] Step 4 导出页：下载 PPTX + 整合现有文件转换功能入口

## 演示文稿重构进度更新
- [x] 新增 presentation_projects 表
- [x] 新增 presentation_assets 表
- [x] 新增 presentation_slides 表
- [x] 执行数据库迁移（0056_white_dreadnoughts.sql）
- [ ] 后端 presentationRouter.ts：CRUD + AI 生成流程
- [ ] 前端 Presentation.tsx：4步骤向导 UI

## 演示文稿模块重构（2026-05-11）
- [x] 新建 presentationRouter.ts — 全新 AI 驱动工作流后端（create/list/get/delete/generatePrompts/updateSlidePrompt/addSlide/deleteSlide/generateAllSlides/generateSlideImage/regenerateSlide/exportPptx）
- [x] 注册 presentationProjectsRouter 到 appRouter
- [x] 新建 4 步向导 UI（Presentation.tsx）
  - [x] Step 1: 项目信息输入（标题、描述、设计思路、目标页数、素材上传、项目导入）
  - [x] Step 2: AI 提示词审核（每页可编辑、可增删、可重新生成全部）
  - [x] Step 3: 图像生成预览（实时轮询、单页重新生成、进度条）
  - [x] Step 4: 导出 PPTX（含文件转换入口）
- [x] 保留文件转换功能（作为弹窗，可从列表页和 Step 4 访问）
- [x] 编写 vitest 测试（5 项全部通过）

## 演示文稿 - 素材导入入口（2026-05-11）
- [x] Step 1 素材区新增「从素材库导入」按鈕，打开选择弹窗
- [x] Step 1 素材区新增「从项目文件导入」按鈕，先选项目再选文件
- [x] 素材选择弹窗：素材库 Tab（图片缩略图网格 + 搜索）
- [x] 素材选择弹窗：项目文件 Tab（先选项目 → 再选文件，过滤图片类型）
- [x] 支持多选，选中后追加到已有素材列表

## Bug 修复（2026-05-11）
- [x] 图文排版页面：选择版式包后页面无法下滑（左侧面板缺少 overflow-y-auto + min-h-0）

## Bug 修复（2026-05-11 续）
- [x] 图文排版「排版规划模型」默认应为 Gemini 3.1，但页面显示为「内置 AI」（Gemini 3.1 capabilities 字段缺少 layout_plan 标签，已补充）

## Bug 修复（2026-05-11 续2）- [x] AiToolSelector 选择器直接显示「内置 AI」而非默认工具（capabilityDefaults toolId 类型不一致，用 Number() 统一比较）
- [x] 图文排版右侧面板无法滚动（页面预览容器缺少 overflow-y-auto flex-1）

## UI 改进（2026-05-11）
- [x] 图文排版右侧工作区：底部横向缩略图栏改为右侧竖向排列（单页时隐藏缩略图栏）

## Bug 修复（2026-05-11 续3）
- [x] 图文排版文字编辑：旧文字未消失、新增了一行文字、字体大小不正确（用 Sharp SVG 像素级替换方案替代 AI inpainting）

## 图文排版 - 热区拖拽调整（2026-05-11）
- [x] 热区可拖拽移位（鼠标按住热区拖动）
- [x] 热区可拉伸（8个控制点拖动边缘/角点）
- [x] 保存调整后坐标到 DB（updateTextBlockPosition tRPC mutation）
- [x] 长按进入调整模式，点击进入编辑模式（两种交互不冲突）

## Bug 修复（2026-05-12）
- [ ] 图文排版文字热区编辑后出现红色底色

## Bug 修复（2026-05-18）
- [x] 会议纪要现场转录：录制约 10 分钟后停止出字（前端 AudioContext 自动恢复 + WS ping 保活每 60s）

## 功能改进（2026-05-18）
- [x] 会议纪要文件转录：限制从 16MB 提高到 500MB（FormData multipart 替代 Base64 tRPC，新增 /api/upload/meeting-audio 端点）

## 功能改进（2026-05-18 续）
- [x] 会议纪要文件转录：支持上传多个音频文件，逐一转录后合并结果（文件队列进度列表 + 转录内容追加到文本框）

## Bug 修复（2026-05-18 续）
- [x] 会议纪要文件转录：大文件转录超过 Cloud Run 180s 超时导致 HTML 错误（改为异步 submit+poll 模式，每次轮询 5s，最长 10 分钟）

## 功能改进（2026-05-18 并行转录）
- [x] 会议纪要多文件转录改为并行模式：所有文件同时上传并提交转录任务，并发轮询各自状态，全部完成后合并结果

## Bug 修复（2026-05-18 实时转写）
- [x] 实时录音转写结果没有实时显示在文本框中（修复：新录音开始时清空旧内容；预览框更醒目；文本框增加"实时转写中"标签）

## Bug 修复（2026-05-18 文件转写实时显示）
- [x] 上传文件转写中，转写结果没有实时出现在文本框（修复：每个文件转写完成后立即追加到文本框，多文件时加文件名标题）

## 性能优化（2026-05-21 生图速度）
- [x] 优刖3：参考图发给 Gemini 前先压缩到 1024px 以内，减少上传体积
- [x] 优刖1： S3 上传与 key pool 成功上报并行执行（实际可行优化）

## 性能优化（2026-05-21 批量生图+缓存）
- [x] 批量生图并行：已确认服务端 fire-and-forget + 前端 pollJobs 并行轮询，已是最优状态
- [x] 生图结果缓存：相同 prompt+参考图在 1 小时内命中缓存直接返回，避免重复生成（内存 LRU，最多 200 条）

## P0 功能（2026-05-25 AI Native 战略对齐）
- [x] 会议纪要：增加所属项目字段（关联项目列表）
- [x] 会议纪要：URL ?projectId= 参数自动关联项目，从项目详情页跳转时自动填入
- [x] 会议纪要：纪要生成后增加"提取任务"功能，AI 从纪要中识别待办事项，可勾选写入项目看板
- [x] 项目详情页：增加工作流快捷入口（发起会议记录、发起对标研究、生成汇报、生成内容），点击自动带入项目 ID

## P0 补充 + P1 功能（2026-05-25）
- [x] 任务提取写入看板后，显示成功提示并提供"查看项目看板"跳转链接，形成完整闭环
- [x] P1：案例库模块（上传案例图片+文字描述，AI 自动提取标签，支持检索）
- [x] P1：设计分析增加"前期研究"模式（结构化研究框架：场地/使用者/竞品/趋势），对标调研页面新增模式切换 Tab

## 规范数据库接入（2026-05-25）
- [x] P0：所长助手自动检索规范条文并引用（search_building_codes 工具 + 系统提示强制引用）

## gpt-image-2 (DeepBot API) 集成
- [x] generateImageWithTool.ts 新增 deepbot provider（URL 返回格式，多参考图数组）
- [x] toolCapabilities.ts 已有 gpt-image-2 关键词规则（无需修改）
- [x] AiToolsManagement.tsx 添加 DeepBot 工具检测逻辑，显示端点预填和说明
- [x] 支持 5 种尺寸：1024x1024、1024x768、768x1024、1672x941、941x1672
- [x] 最多传 5 张参考图（URL 数组格式）

## 邮箱注册登录（替代 Manus OAuth）

- [x] users 表新增 passwordHash 字段，迁移 schema
- [x] 后端：emailRegister / emailLogin tRPC 接口 + db helpers（bcryptjs 加密）
- [x] 前端：EmailAuth 页面（注册+登录 tab），DashboardLayout 登录屏改为邮箱登录为主
- [x] 注册后跳转 pending-approval 页，管理员在 AdminTeam 批准
- [x] 注册成功后自动通知 owner
- [x] Vitest 测试：4 项通过

## 线上报销系统

- [x] Schema: expense_reports 表（报销单头）+ expense_items 表（费用明细行）
- [x] Schema: 费用类别枚举（市内交通/出差/办公杂费/餐费/其他）
- [x] 后端: expenseRouter - submit/list/getById/review/projectStats
- [x] 后端: 发票文件上传到 S3
- [x] 前端: Expense.tsx 页面 - 填写报销单 + 上传发票 + 选择项目 + 我的申请列表
- [x] 前端: AdminExpense.tsx 页面 - 审批列表 + 项目支出成本统计
- [x] 侧边栏: 在品牌板块下方添加「报销」入口
- [x] 后台管理板块: 增加「报销管理」入口
- [x] Vitest 测试: 8 项全部通过

## 报销管理导出功能

- [x] 安装 exceljs 和 jszip 依赖
- [x] 后端：expense.export tRPC procedure（生成 Excel 费用清单 + 发票 ZIP 压缩包，返回 S3 URL）
- [x] 前端：AdminExpense 增加多选复选框 + 导出按鈕（选择已审批报销单后导出）

## 报销管理 - 完整报销列表

- [x] 后端：deleteReports 接口（批量删除，admin only）
- [x] 后端：exportSingle 接口（单笔报销导出 Excel + 发票 ZIP）
- [x] 后端：listAll 接口（全量列表，支持状态/日期筛选）
- [x] 前端：AdminExpense 新增「报销列表」tab，支持筛选（状态/报销人/日期）、多选、删除、单笔导出、批量导出

## 报销表单改进（2026-06-24）
- [x] 基本信息增加「收款人姓名」字段（DB 迁移 + 后端 + 前端）
- [x] 费用明细摘要去掉「需写清楚几张票据」的要求
- [x] 金额栏由发票识别金额自动填入，所有发票均有识别金额时设为只读
- [x] 检测到滴滴发票时，自动显示「滴滴行程报销单」上传区域（必填，否则阻止提交）
- [x] 导出 Excel 增加「收款人」列和「滴滴行程单」列
- [x] 导出 ZIP 包含滴滴行程报销单文件
- [x] 详情弹窗（Expense + AdminExpense）显示收款人和滴滴行程单链接

## 报销管理 - 修改记录模块（2026-07-01）
- [x] Schema: expense_item_changes 表（id, itemId, reportId, changedBy, changedByName, fieldName, oldValue, newValue, changedAt）
- [x] DB 迁移 SQL 执行
- [x] db.ts: insertExpenseItemChange helper + getExpenseItemChanges helper
- [x] updateExpenseItemCategory 在 routers.ts 中调用 insertExpenseItemChange 记录变更
- [x] routers.ts: getItemChanges adminProcedure（按 reportId 查询）
- [x] AdminExpense.tsx: 详情弹窗中在明细表格下方添加「修改记录」折叠区域，显示类别变更历史（时间、操作人、从什么改成什么）

## 报销表单改进 - 发票多选上传（2026-07-01）
- [x] Expense.tsx: 发票上传 input 改为 multiple，允许一次性选择多张发票文件并批量上传

## 报销表单修复 - 多张滴滴发票对应多张行程单（2026-07-01）
- [x] Expense.tsx: 一条报销明细支持上传多张滴滴行程报销单，不因首张上传后隐藏上传按钮
- [x] Schema/提交链路: expense_items 支持保存多张滴滴行程单（JSON 数组）
- [x] Expense.tsx / Expense 详情 / AdminExpense / 导出：统一显示与导出多张滴滴行程单
- [x] 类型检查与回归验证

## 规范标准库接入（2026-07-15）
- [ ] 查看规范库 API 端点（GET /search, POST /ask, GET /stats）
- [ ] 在所长 AI 工具系统中注册 search_building_codes 工具（向量检索）
- [ ] 在所长 AI 工具系统中注册 ask_building_codes 工具（RAG 问答）
- [ ] 实现后端工具调用处理器（调用 http://140.143.202.172:8965）
- [ ] 更新所长系统 prompt，说明可用规范库工具及使用时机
- [ ] TypeScript 检查 + 保存检查点

## 供应商产品库（营建管理）
- [x] 扩展 suppliers 表 schema（subCategory/contact/description/priceLevel/sourceNote/inspectionNote/cooperatedProjects/score/rating/recommender/sourceFile/sourceSheet/isArchived）
- [x] 后端 suppliersRouter（list/get/create/update/archive/delete/categories）
- [x] 前端 SupplierLibrary 页面（按类别分组展示、搜索筛选、新增/编辑表单、归档/删除）
- [x] 导入 SC1供应商库.xlsx 和 SC4供应商提名表.xlsx 历史数据（共 369 条）
- [x] 营建管理侧边栏添加「供应商产品库」入口

## 供应商产品库扩展（产品层）
- [x] suppliers 表加 websiteUrl 字段，新建 supplier_products 表（名称/详情页链接/图片/规格/价格/备注）
- [x] 后端 supplier_products CRUD router
- [x] 前端：供应商卡片展开产品列表，产品新增/编辑表单（支持图片上传或填写URL）
- [x] 修正 SC4 推荐人列映射并重新导入
- [x] 从 Excel 提取产品信息导入 supplier_products

## 供应商产品库三层导航重构
- [x] 品类总览页（/construction/suppliers）：品类卡片展示名称+供应商数量，点击跳转品类列表
- [x] 品类供应商列表页（/construction/suppliers/category/:category）：简略卡片列表，点击跳转详情
- [x] 供应商详情页（/construction/suppliers/:id）：完整信息+产品图片列表，支持编辑/新增产品
- [x] 后端补充 suppliers.get 和 suppliers.categorySummary 接口
- [x] App.tsx 注册三条新路由

## 报销单编辑功能
- [x] 后端 expense.update 接口（仅 submitted/rejected 可编辑，rejected 重提重置为 submitted）
- [x] 前端报销单列表/详情页为 submitted/rejected 状态添加编辑和重新提交入口
- [x] 修复 GitHub 同步后 client/src/pages/Home.tsx 第 543 行 TS1128 语法错误，并验证首页可正常加载
