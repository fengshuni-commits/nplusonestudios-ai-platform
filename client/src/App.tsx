import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { lazy, Suspense } from "react";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import DashboardLayout from "./components/DashboardLayout";
import EmailAuth from "./pages/EmailAuth";
import Home from "./pages/Home";

// Route-level code splitting keeps the many large feature pages out of the
// initial bundle. The two entry routes stay eager: they are the first screens
// loaded by the workspace and must not depend on a stale preview URL fetching
// a separate route chunk after a preview environment is refreshed.
const NotFound = lazy(() => import("./pages/NotFound"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const DesignPlanning = lazy(() => import("./pages/DesignPlanning"));
const DesignTools = lazy(() => import("./pages/DesignTools"));
const ConstructionDocs = lazy(() => import("./pages/ConstructionDocs"));
const Procurement = lazy(() => import("./pages/Procurement"));
const SupplierLibrary = lazy(() => import("./pages/SupplierLibrary"));
const SupplierCategoryPage = lazy(() => import("./pages/SupplierCategoryPage"));
const SupplierDetailPage = lazy(() => import("./pages/SupplierDetailPage"));
const Assets = lazy(() => import("./pages/Assets"));
const Standards = lazy(() => import("./pages/Standards"));
const Integrations = lazy(() => import("./pages/Integrations"));
const AdminTeam = lazy(() => import("./pages/AdminTeam"));
const AiToolsManagement = lazy(() => import("./pages/AiToolsManagement"));
const AiToolStats = lazy(() => import("./pages/AiToolStats"));
const AdminSettings = lazy(() => import("./pages/AdminSettings"));
const AdminCaseSources = lazy(() => import("./pages/AdminCaseSources"));
const AdminFeedback = lazy(() => import("./pages/AdminFeedback"));
const MeetingMinutes = lazy(() => import("./pages/MeetingMinutes"));
const HistoryPage = lazy(() => import("./pages/History"));
const MediaXiaohongshu = lazy(() => import("./pages/MediaXiaohongshu"));
const MediaWechat = lazy(() => import("./pages/MediaWechat"));
const MediaInstagram = lazy(() => import("./pages/MediaInstagram"));
const PendingApproval = lazy(() => import("./pages/PendingApproval"));
const DesignBrief = lazy(() => import("./pages/DesignBrief"));
const Director = lazy(() => import("./pages/Director"));
const PresentationPage = lazy(() => import("./pages/Presentation"));
const ColorPlan = lazy(() => import("./pages/ColorPlan"));
const DesignAnalysis = lazy(() => import("./pages/DesignAnalysis"));
const MediaLayout = lazy(() => import("./pages/MediaLayout"));
const MediaPortfolio = lazy(() => import("./pages/MediaPortfolio"));
const VideoGeneration = lazy(() => import("./pages/VideoGeneration"));
const OpenClawIntegration = lazy(() => import("./pages/OpenClawIntegration"));
const ApiDocs = lazy(() => import("./pages/ApiDocs"));
const CaseLibrary = lazy(() => import("./pages/CaseLibrary"));
const Expense = lazy(() => import("./pages/Expense"));
const AdminExpense = lazy(() => import("./pages/AdminExpense"));
const AdminHistory = lazy(() => import("./pages/AdminHistory"));

function RouteFallback() {
  return (
    <div className="flex min-h-[40vh] items-center justify-center text-sm text-muted-foreground">
      页面加载中…
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* 等待审批页面（不需要 DashboardLayout） */}
      <Route path="/pending-approval" component={PendingApproval} />
      {/* 邮箱注册/登录页面 */}
      <Route path="/auth" component={EmailAuth} />
      {/* 公开 API 文档（不需要登录） */}
      <Route path="/api-docs" component={ApiDocs} />

      {/* 主应用（带 DashboardLayout） */}
      <Route>
    <DashboardLayout>
      <Switch>
        {/* Home dashboard */}
        <Route path="/" component={Home} />
        <Route path="/director" component={Director} />

        {/* 设计板块 */}
        <Route path="/design/planning" component={DesignPlanning} />
        <Route path="/design/tools" component={DesignTools} />
        <Route path="/design/video" component={VideoGeneration} />
        <Route path="/design/color-plan" component={ColorPlan} />
        <Route path="/design/presentation" component={PresentationPage} />
        <Route path="/openclaw" component={OpenClawIntegration} />

        {/* 营建板块 */}
        <Route path="/construction/docs" component={ConstructionDocs} />
        <Route path="/construction/procurement" component={Procurement} />
        <Route path="/construction/suppliers" component={SupplierLibrary} />
        <Route path="/construction/suppliers/category/:category" component={SupplierCategoryPage} />
        <Route path="/construction/suppliers/:id" component={SupplierDetailPage} />

        {/* 项目管理板块 */}
        <Route path="/projects" component={Projects} />
        <Route path="/projects/:id" component={ProjectDetail} />
        <Route path="/meeting" component={MeetingMinutes} />
        <Route path="/design/brief" component={DesignBrief} />
        <Route path="/design/analysis" component={DesignAnalysis} />
        <Route path="/case-library" component={CaseLibrary} />

        {/* 媒体板块 */}
        <Route path="/media/xiaohongshu" component={MediaXiaohongshu} />
        <Route path="/media/wechat" component={MediaWechat} />
        <Route path="/media/instagram" component={MediaInstagram} />
        <Route path="/media/layout" component={MediaLayout} />
        <Route path="/media/portfolio" component={MediaPortfolio} />

        {/* 报销板块 */}
        <Route path="/expense" component={Expense} />

        {/* 历史板块 */}
        <Route path="/history" component={HistoryPage} />

        {/* 管理板块（管理员） */}
        <Route path="/standards" component={Standards} />
        <Route path="/assets" component={Assets} />
        <Route path="/integrations" component={Integrations} />
        <Route path="/admin/team" component={AdminTeam} />
        <Route path="/admin/ai-tools" component={AiToolsManagement} />
        <Route path="/admin/ai-stats" component={AiToolStats} />
        <Route path="/admin/case-sources" component={AdminCaseSources} />
        <Route path="/admin/settings" component={AdminSettings} />
        <Route path="/admin/feedback" component={AdminFeedback} />
        <Route path="/admin/expense" component={AdminExpense} />
        <Route path="/admin/history" component={AdminHistory} />

        <Route component={NotFound} />
      </Switch>
    </DashboardLayout>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Suspense fallback={<RouteFallback />}>
            <Router />
          </Suspense>
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
