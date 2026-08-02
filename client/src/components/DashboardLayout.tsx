import { useAuth } from "@/_core/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { getLoginUrl, getRegisterUrl } from "@/const";
import {
  LogOut,
  PenTool,
  HardHat,
  FolderKanban,
  Image,
  BookOpen,
  Webhook,
  Settings,
  Key,
  Users,
  FileText,
  Globe,
  History,
  ShoppingCart,
  Ruler,
  Building2,
  ClipboardList,
  Compass,
  PanelLeftOpen,
  PanelLeftClose,
  Megaphone,
  BookMarked,
  MessageCircle,
  Camera,
  BarChart3,
  HelpCircle,
  LayoutDashboard,
  Presentation,
  Palette,
  LayoutTemplate,
  BookImage,
  Film,
  Activity,
  Layers,
  Library,
  Receipt,
  Pencil,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState, useRef, useCallback, useEffect, forwardRef } from "react";
import { useSessionTracker } from "@/hooks/useSessionTracker";
import { HelpGuide } from "./HelpGuide";
import { useLocation } from "wouter";
import { DashboardLayoutSkeleton } from "./DashboardLayoutSkeleton";
import { Button } from "./ui/button";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";
import { Input } from "./ui/input";

type MenuItem = {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  path: string;
  description?: string;
};

type MenuSection = {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  items: MenuItem[];
  adminOnly?: boolean;
};

const homeItem: MenuItem = { icon: LayoutDashboard, label: "工作台", path: "/" };

const menuSections: MenuSection[] = [
  {
    id: "project",
    label: "项目管理",
    icon: ClipboardList,
    items: [
      { icon: FolderKanban, label: "项目看板", path: "/projects", description: "管理所有设计与施工项目" },
      { icon: FileText, label: "会议纪要", path: "/meeting", description: "录音转录，AI 自动生成结构化纪要" },
      { icon: FileText, label: "设计任务书", path: "/design/brief", description: "根据项目信息自动生成标准化任务书" },
      { icon: Compass, label: "案例调研", path: "/design/planning", description: "AI 生成对标案例分析报告" },
      { icon: Library, label: "案例库", path: "/case-library", description: "积累自有案例，AI 自动提取标签，支持检索" },
    ],
  },
  {
    id: "design",
    label: "设计",
    icon: PenTool,
    items: [
      { icon: Ruler, label: "AI效果图", path: "/design/tools", description: "AI 渲染与草图生成，支持图生图迭代" },
      { icon: Layers, label: "AI分析图", path: "/design/analysis", description: "上传参考图，一键生成材质或软装搭配图" },
      { icon: Film, label: "AI视频", path: "/design/video", description: "AI 生成建筑空间漫游视频" },
      { icon: Palette, label: "AI平面图", path: "/design/color-plan", description: "平面图上色与空间色彩方案生成" },
      { icon: Presentation, label: "演示文稿", path: "/design/presentation", description: "AI 生成项目汇报演示文稿" },
    ],
  },
  {
    id: "construction",
    label: "营建",
    icon: Building2,
    items: [
      { icon: HardHat, label: "施工管理", path: "/construction/docs", description: "施工图纸文档管理" },
      { icon: ShoppingCart, label: "采购跟踪", path: "/construction/procurement", description: "材料采购进度与费用跟踪" },
      { icon: BookOpen, label: "供应商产品库", path: "/construction/suppliers", description: "N+1 积累的供应商与产品资源" },
    ],
  },
  {
    id: "media",
    label: "品牌",
    icon: Megaphone,
    items: [
      { icon: BookMarked, label: "小红书", path: "/media/xiaohongshu", description: "AI 生成小红书图文内容" },
      { icon: MessageCircle, label: "公众号", path: "/media/wechat", description: "AI 生成微信公众号文章" },
      { icon: Camera, label: "Instagram", path: "/media/instagram", description: "AI 生成 Instagram 帖子与文案" },
      { icon: LayoutTemplate, label: "图文排版", path: "/media/layout", description: "AI 生成整页图文排版，支持局部重绘" },
      { icon: BookImage, label: "作品集", path: "/media/portfolio", description: "项目作品集整理与展示" },
    ],
  },
  {
    id: "expense",
    label: "报销",
    icon: Receipt,
    items: [
      { icon: Receipt, label: "费用报销", path: "/expense", description: "提交报销申请，上传发票，关联项目" },
    ],
  },
  {
    id: "admin",
    label: "管理",
    icon: Settings,
    adminOnly: true,
    items: [
      { icon: BookOpen, label: "出品标准", path: "/standards", description: "管理 AI 渲染风格库与版式标准" },
      { icon: Image, label: "素材库", path: "/assets", description: "团队共享素材，按分类管理" },
      { icon: Webhook, label: "API 与 Webhook", path: "/integrations", description: "外部系统集成与事件推送" },
      { icon: Users, label: "团队管理", path: "/admin/team", description: "成员审批与权限管理" },
      { icon: Key, label: "AI 工具管理", path: "/admin/ai-tools", description: "配置 AI 工具 API Key" },
      { icon: Globe, label: "案例来源", path: "/admin/case-sources", description: "管理案例调研抓取来源网站" },
      { icon: BarChart3, label: "反馈分析", path: "/admin/feedback", description: "各模块满意度统计与趋势" },
      { icon: Activity, label: "调用统计", path: "/admin/ai-stats", description: "AI 工具调用量与费用统计" },
      { icon: Receipt, label: "报销管理", path: "/admin/expense", description: "审批报销申请，查看项目支出成本统计" },
      { icon: History, label: "生成成果看板", path: "/admin/history", description: "查看所有成员的 AI 生成历史记录" },
    ],
  },
  {
    id: "history",
    label: "历史",
    icon: History,
    items: [
      { icon: History, label: "生成记录", path: "/history", description: "所有 AI 生成记录，按类别分组展示" },
    ],
  },
];

const allMenuItems = menuSections.flatMap((s) => s.items);

const ICON_BAR_WIDTH = 48;
const EXPANDED_WIDTH = 200;

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loading, user } = useAuth();

  if (loading) {
    return <DashboardLayoutSkeleton />;
  }

  if (!user) {
    return <UnauthenticatedLanding />;
  }

  return <IconSidebarLayout>{children}</IconSidebarLayout>;
}

/* ─── Icon Sidebar Layout ─────────────────────────────── */

function IconSidebarLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const utils = trpc.useUtils();
  const [location, setLocation] = useLocation();
  // Track session time for usage statistics
  useSessionTracker();
  const isAdmin = user?.role === "admin";
  const [renameOpen, setRenameOpen] = useState(false);
  const [renameValue, setRenameValue] = useState("");
  const updateNameMutation = trpc.auth.updateName.useMutation({
    onSuccess: (data) => {
      toast.success(`账号名已更新为「${data.name}」`);
      utils.auth.me.invalidate();
      setRenameOpen(false);
    },
    onError: (err) => {
      toast.error(err.message || "更新失败，请重试");
    },
  });
  const [expanded, setExpanded] = useState(() => {
    try {
      return localStorage.getItem("sidebar-expanded") === "true";
    } catch {
      return false;
    }
  });
  const [helpOpen, setHelpOpen] = useState(false);
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);
  const [openSectionId, setOpenSectionId] = useState<string | null>(() => {
    // Auto-open the section that contains the current route
    const active = menuSections.find(s =>
      s.items.some(item => item.path !== "/" && location.startsWith(item.path))
    );
    return active?.id ?? null;
  });
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  const activeMenuItem = allMenuItems.find(
    (item) =>
      item.path === location ||
      (item.path !== "/" && location.startsWith(item.path))
  );

  // Filter sections based on admin role
  const mainSections = menuSections.filter(
    (s) => !s.adminOnly && s.id !== "history" && s.id !== "admin"
  ).filter((s) => !s.adminOnly || isAdmin);

  const bottomSections = menuSections.filter(
    (s) => (s.id === "history" || (s.id === "admin" && isAdmin))
  );

  const toggleExpanded = useCallback(() => {
    setExpanded((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("sidebar-expanded", String(next));
      } catch { /* ignore */ }
      return next;
    });
    // Close any hover popover when toggling
    setHoveredSection(null);
  }, []);

  const handleSectionEnter = useCallback((sectionId: string) => {
    if (expanded) return; // No hover popover in expanded mode
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setHoveredSection(sectionId);
  }, [expanded]);

  const handleSectionLeave = useCallback(() => {
    if (expanded) return;
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredSection(null);
    }, 150);
  }, [expanded]);

  const handlePopoverEnter = useCallback(() => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  }, []);

  const handlePopoverLeave = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredSection(null);
    }, 150);
  }, []);

  // Close popover on navigation
  useEffect(() => {
    setHoveredSection(null);
  }, [location]);

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const hoveredSectionData = hoveredSection
    ? menuSections.find((s) => s.id === hoveredSection)
    : null;

  const sidebarWidth = expanded ? EXPANDED_WIDTH : ICON_BAR_WIDTH;

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar */}
      <div
        className="flex flex-col h-full bg-sidebar border-r border-sidebar-border shrink-0 z-50 transition-[width] duration-200 ease-in-out"
        style={{ width: sidebarWidth }}
      >
        {/* Toggle Button / Logo at Top */}
        {expanded ? (
          <div className="flex items-center justify-between px-3 pt-3 pb-2">
            <img
              src="/nplusone-logo.png"
              alt="nplusone studios"
              className="h-4 w-auto object-contain dark:invert opacity-90"
            />
            <button
              onClick={toggleExpanded}
              className="flex items-center justify-center w-7 h-7 rounded-md text-sidebar-foreground/40 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 transition-colors"
              title="收起侧边栏"
            >
              <PanelLeftClose className="h-[14px] w-[14px]" />
            </button>
          </div>
        ) : (
          <div className="flex justify-center pt-3 pb-2">
            <button
              onClick={toggleExpanded}
              className="flex items-center justify-center w-8 h-8 rounded-md text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 transition-colors"
              title="展开侧边栏"
            >
              <PanelLeftOpen className="h-[16px] w-[16px]" />
            </button>
          </div>
        )}

        {/* Top: Main section icons/items */}
        <div className={`flex flex-col ${expanded ? "px-2" : "items-center"} gap-0.5 flex-1 pt-1`}>
          {/* Home item */}
          {expanded ? (
            <button
              key="home"
              onClick={() => setLocation("/")}
              className={`flex items-center gap-2.5 w-full px-2.5 py-2 rounded-md text-sm transition-colors ${
                location === "/"
                  ? "bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                  : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/60"
              }`}
            >
              <LayoutDashboard className="h-4 w-4 shrink-0" />
              <span>工作台</span>
            </button>
          ) : (
            <button
              key="home"
              onClick={() => setLocation("/")}
              title="工作台"
              className={`flex items-center justify-center w-8 h-8 rounded-md transition-colors ${
                location === "/"
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/60"
              }`}
            >
              <LayoutDashboard className="h-4 w-4" />
            </button>
          )}

          {mainSections.map((section) => (
            expanded ? (
              <ExpandedSection
                key={section.id}
                section={section}
                location={location}
                onNavigate={setLocation}
                isOpen={openSectionId === section.id}
                onToggle={(id) => setOpenSectionId(prev => prev === id ? null : id)}
              />
            ) : (
              <SidebarIconButton
                key={section.id}
                section={section}
                location={location}
                isHovered={hoveredSection === section.id}
                onMouseEnter={() => handleSectionEnter(section.id)}
                onMouseLeave={handleSectionLeave}
                onClick={() => {
                  if (section.items.length === 1) {
                    setLocation(section.items[0].path);
                  }
                }}
              />
            )
          ))}
        </div>

        {/* Bottom: Admin, History, User */}
        <div className={`flex flex-col ${expanded ? "px-2" : "items-center"} pb-3 gap-0.5`}>
          {bottomSections.map((section) => (
            expanded ? (
              <ExpandedSection
                key={section.id}
                section={section}
                location={location}
                onNavigate={setLocation}
                isOpen={openSectionId === section.id}
                onToggle={(id) => setOpenSectionId(prev => prev === id ? null : id)}
              />
            ) : (
              <SidebarIconButton
                key={section.id}
                section={section}
                location={location}
                isHovered={hoveredSection === section.id}
                onMouseEnter={() => handleSectionEnter(section.id)}
                onMouseLeave={handleSectionLeave}
                onClick={() => {
                  if (section.items.length === 1) {
                    setLocation(section.items[0].path);
                  }
                }}
              />
            )
          ))}

          {/* User Avatar */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className={`flex items-center ${expanded ? "gap-2.5 w-full px-2 py-2 rounded-md hover:bg-sidebar-accent" : "justify-center w-10 h-10 rounded-lg hover:bg-sidebar-accent"} transition-colors focus:outline-none mt-1`}>
                <Avatar className="h-7 w-7 border border-sidebar-border shrink-0">
                  <AvatarFallback className="text-[11px] font-medium bg-sidebar-primary text-sidebar-primary-foreground">
                    {user?.name?.charAt(0).toUpperCase() || "U"}
                  </AvatarFallback>
                </Avatar>
                {expanded && (
                  <div className="flex flex-col items-start min-w-0">
                    <span className="text-xs font-medium text-sidebar-foreground truncate max-w-[120px]">
                      {user?.name || "用户"}
                    </span>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent side="right" align="end" className="w-52">
              {renameOpen ? (
                <div className="px-2 py-2 space-y-1.5">
                  <p className="text-xs text-muted-foreground">修改账号名</p>
                  <Input
                    autoFocus
                    value={renameValue}
                    onChange={e => setRenameValue(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === "Enter" && renameValue.trim()) {
                        updateNameMutation.mutate({ name: renameValue.trim() });
                      }
                      if (e.key === "Escape") setRenameOpen(false);
                    }}
                    placeholder="输入新名字"
                    className="h-7 text-xs"
                    maxLength={64}
                  />
                  <div className="flex gap-1">
                    <Button
                      size="sm"
                      className="h-6 text-xs flex-1"
                      disabled={!renameValue.trim() || updateNameMutation.isPending}
                      onClick={() => updateNameMutation.mutate({ name: renameValue.trim() })}
                    >
                      {updateNameMutation.isPending ? "保存中…" : "确认"}
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-6 text-xs"
                      onClick={() => setRenameOpen(false)}
                    >
                      取消
                    </Button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium truncate">{user?.name || "用户"}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email || ""}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={() => { setRenameValue(user?.name || ""); setRenameOpen(true); }}
                    className="cursor-pointer"
                  >
                    <Pencil className="mr-2 h-4 w-4" />
                    <span>修改账号名</span>
                  </DropdownMenuItem>
                  {isAdmin && (
                    <DropdownMenuItem
                      onClick={() => setLocation("/admin/settings")}
                      className="cursor-pointer"
                    >
                      <Settings className="mr-2 h-4 w-4" />
                      <span>设置</span>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    onClick={logout}
                    className="cursor-pointer text-destructive focus:text-destructive"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>退出登录</span>
                  </DropdownMenuItem>
                </>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {/* Help Guide Modal */}
      <HelpGuide open={helpOpen} onOpenChange={setHelpOpen} pageKey={location} />

      {/* Hover Popover - Sub menu (only in collapsed mode) */}
      {!expanded && hoveredSectionData && hoveredSectionData.items.length > 1 && (
        <HoverPopover
          ref={popoverRef}
          section={hoveredSectionData}
          sidebarWidth={ICON_BAR_WIDTH}
          location={location}
          onNavigate={setLocation}
          onMouseEnter={handlePopoverEnter}
          onMouseLeave={handlePopoverLeave}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar - hidden on /director for fullscreen experience */}
        {!location.startsWith("/director") && <header className="h-10 border-b border-border flex items-center justify-between px-5 shrink-0 bg-background/95 backdrop-blur">
          <div className="flex items-center gap-2">
            {activeMenuItem ? (
              <div className="flex items-center gap-2">
                <activeMenuItem.icon className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="text-base font-semibold text-foreground tracking-tight">
                  {activeMenuItem.label}
                </span>
                {activeMenuItem.description && (
                  <>
                    <span className="text-xs text-muted-foreground/40">|</span>
                    <span className="text-xs text-muted-foreground">
                      {activeMenuItem.description}
                    </span>
                  </>
                )}
              </div>
            ) : location === "/" ? (
              <div className="flex items-center gap-2">
                <LayoutDashboard className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="text-base font-semibold text-foreground tracking-tight">工作台</span>
                <span className="text-xs text-muted-foreground/40">|</span>
                <span className="text-xs text-muted-foreground">N+1 STUDIOS AI 工作平台</span>
              </div>
            ) : null}
          </div>
          <button
            onClick={() => setHelpOpen(true)}
            className="flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
            title="查看使用指南"
          >
            <HelpCircle className="h-5 w-5" />
          </button>
        </header>}

        {/* Page Content */}
        <main className={`flex-1 overflow-auto${location.startsWith("/director") ? "" : " px-6 pt-3 pb-6"}`}>{children}</main>
      </div>
    </div>
  );
}

/* ─── Sidebar Icon Button (Collapsed Mode) ───────────── */

function SidebarIconButton({
  section,
  location,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
}: {
  section: MenuSection;
  location: string;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}) {
  const sectionHasActive = section.items.some(
    (item) =>
      location === item.path ||
      (item.path !== "/" && location.startsWith(item.path))
  );

  return (
    <div
      className="relative flex flex-col items-center"
      data-section-id={section.id}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <button
        onClick={onClick}
        className={`
          flex items-center justify-center w-10 h-10 rounded-lg transition-all duration-150
          ${sectionHasActive
            ? "bg-sidebar-accent text-sidebar-primary"
            : isHovered
              ? "bg-sidebar-accent/60 text-sidebar-foreground"
              : "text-sidebar-foreground/60 hover:text-sidebar-foreground"
          }
        `}
        title={section.label}
      >
        <section.icon className="h-[18px] w-[18px]" />
      </button>
    </div>
  );
}

/* ─── Expanded Section (Expanded Mode) ───────────────── */

function ExpandedSection({
  section,
  location,
  onNavigate,
  isOpen,
  onToggle,
}: {
  section: MenuSection;
  location: string;
  onNavigate: (path: string) => void;
  isOpen: boolean;
  onToggle: (id: string) => void;
}) {
  const open = isOpen;

  // Auto-open when navigating to a section item
  useEffect(() => {
    const hasActive = section.items.some(
      (item) =>
        location === item.path ||
        (item.path !== "/" && location.startsWith(item.path))
    );
    if (hasActive) onToggle(section.id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location]);

  return (
    <div className="mb-0.5">
      <button
        onClick={() => {
          if (section.items.length === 1) {
            onNavigate(section.items[0].path);
          } else {
            onToggle(section.id);
          }
        }}
        className="flex items-center gap-2.5 w-full px-2 py-1.5 rounded-md text-xs font-medium text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-accent/40 transition-colors uppercase tracking-wider"
      >
        <section.icon className="h-4 w-4 shrink-0" />
        <span className="truncate">{section.label}</span>
        {section.items.length > 1 && (
          <svg
            className={`h-3 w-3 ml-auto shrink-0 transition-transform duration-150 ${open ? "rotate-90" : ""}`}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18l6-6-6-6" />
          </svg>
        )}
      </button>
      {open && section.items.length > 1 && (
        <div className="ml-4 mt-0.5 flex flex-col gap-0.5">
          {section.items.map((item) => {
            const isActive =
              location === item.path ||
              (item.path !== "/" && location.startsWith(item.path));
            return (
              <button
                key={item.path}
                onClick={() => onNavigate(item.path)}
                className={`
                  flex items-center gap-2 w-full px-2 py-1.5 rounded-md text-sm transition-colors
                  ${isActive
                    ? "bg-sidebar-accent text-sidebar-primary font-medium"
                    : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/50"
                  }
                `}
              >
                <item.icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? "text-sidebar-primary" : "text-sidebar-foreground/40"}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ─── Hover Popover (Collapsed Mode) ─────────────────── */

const HoverPopover = forwardRef<
  HTMLDivElement,
  {
    section: MenuSection;
    sidebarWidth: number;
    location: string;
    onNavigate: (path: string) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
  }
>(function HoverPopover({ section, sidebarWidth, location, onNavigate, onMouseEnter, onMouseLeave }, ref) {
  const [position, setPosition] = useState<{ top?: number; bottom?: number }>({});
  const popoverInnerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = document.querySelector(`[data-section-id="${section.id}"]`);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const viewportH = window.innerHeight;
    const estimatedHeight = 32 + section.items.length * 36 + 12;
    if (rect.top + estimatedHeight > viewportH - 8) {
      setPosition({ bottom: viewportH - rect.bottom });
    } else {
      setPosition({ top: rect.top });
    }
  }, [section.id, section.items.length]);

  return (
    <div
      ref={(node) => {
        (popoverInnerRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
        if (typeof ref === 'function') ref(node);
        else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
      }}
      className="fixed z-[100] bg-popover text-popover-foreground border border-border rounded-lg shadow-lg py-1.5 min-w-[160px] animate-in fade-in-0 zoom-in-95 duration-100"
      style={{
        left: sidebarWidth + 4,
        ...(position.bottom !== undefined
          ? { bottom: position.bottom }
          : { top: position.top ?? 0 }),
      }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="px-3 py-1.5 mb-0.5">
        <span className="text-xs font-medium text-muted-foreground">{section.label}</span>
      </div>
      {section.items.map((item) => {
        const isActive =
          location === item.path ||
          (item.path !== "/" && location.startsWith(item.path));
        return (
          <button
            key={item.path}
            onClick={() => onNavigate(item.path)}
            className={`
              flex items-center gap-2.5 w-full px-3 py-2 text-sm transition-colors
              ${isActive
                ? "bg-accent text-accent-foreground font-medium"
                : "hover:bg-accent/50 text-foreground/80"
              }
            `}
          >
            <item.icon className={`h-4 w-4 shrink-0 ${isActive ? "text-primary" : "text-muted-foreground"}`} />
            <span>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
});

/* ─── Unauthenticated Pre-Login Landing Page ─────────────────────────────── */

function UnauthenticatedLanding() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const particleCount = Math.min(Math.floor(width / 14), 110);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      size: Math.random() * 2.2 + 1,
      color: Math.random() > 0.35 ? "rgba(150, 140, 130, " : "rgba(185, 75, 45, ",
      alpha: Math.random() * 0.45 + 0.2,
    }));

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Faint architectural grid background
      ctx.strokeStyle = "rgba(190, 180, 170, 0.16)";
      ctx.lineWidth = 1;
      const gridSize = 56;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Update & render particles
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(150, 140, 130, ${0.16 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to mouse cursor
        const mdx = p.x - mouseX;
        const mdy = p.y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 200) {
          ctx.strokeStyle = `rgba(185, 75, 45, ${0.32 * (1 - mdist / 200)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouseX, mouseY);
          ctx.stroke();
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-background text-foreground px-4 py-8 overflow-hidden select-none">
      {/* Interactive Architectural Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-0 opacity-80"
      />

      {/* Main Landing Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg mx-auto space-y-6"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <motion.div 
            initial={{ opacity: 0, scale: 0.88, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="flex items-center justify-center py-2"
          >
            <img
              src="/nplusone-logo.png"
              alt="nplusone studios"
              className="h-12 sm:h-14 w-auto object-contain dark:invert drop-shadow-sm"
            />
          </motion.div>
          <div className="overflow-hidden">
            <motion.p 
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm tracking-[0.25em] text-muted-foreground uppercase font-mono font-medium"
            >
              AI工作平台
            </motion.p>
          </div>
        </div>

        {/* Card Box */}
        <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-8 space-y-5">
          {/* Action Buttons */}
          <div className="space-y-3">
            <Button
              onClick={() => { window.location.href = "/auth"; }}
              size="lg"
              className="w-full h-11 rounded-xl text-sm font-semibold shadow-xs"
            >
              <span>邮箱登录 / 注册</span>
              <ArrowRight className="h-4 w-4 ml-1.5" />
            </Button>

            {/* Divider */}
            <div className="relative w-full my-2">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2.5 text-muted-foreground">或</span>
              </div>
            </div>

            <Button
              onClick={() => { window.location.href = getLoginUrl(); }}
              variant="outline"
              size="lg"
              className="w-full h-11 rounded-xl text-xs font-medium gap-2 bg-transparent"
            >
              <Sparkles className="h-4 w-4 text-primary" />
              使用 Manus 账号登录
            </Button>
          </div>

          <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
            注册后需等待管理员审批，审批通过后方可访问工作平台功能
          </p>
        </div>
      </motion.div>
    </div>
  );
}

