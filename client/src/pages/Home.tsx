import { useAuth } from "@/_core/hooks/useAuth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { trpc } from "@/lib/trpc";
import {
  FolderKanban,
  Sparkles,
  ArrowRight,
  Clock,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Bot,
  ChevronRight,
  CalendarDays,
  Circle,
  CircleDot,
  CircleCheck,
  Send,
  Zap,
  TrendingUp,
} from "lucide-react";
import { useState, useMemo, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";

// Subtle Architectural Particle Canvas Background for Homepage
function ArchitecturalCanvas() {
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

    const particleCount = Math.min(Math.floor(width / 20), 70);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.35 ? "rgba(160, 150, 140, " : "rgba(185, 75, 45, ",
      alpha: Math.random() * 0.35 + 0.1,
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

      // Faint architectural grid lines
      ctx.strokeStyle = "rgba(190, 180, 170, 0.12)";
      ctx.lineWidth = 1;
      const gridSize = 64;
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
          if (dist < 130) {
            ctx.strokeStyle = `rgba(160, 150, 140, ${0.12 * (1 - dist / 130)})`;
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
        if (mdist < 180) {
          ctx.strokeStyle = `rgba(185, 75, 45, ${0.28 * (1 - mdist / 180)})`;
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
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0 opacity-70"
    />
  );
}

export default function Home() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const [quickInput, setQuickInput] = useState("");
  const quickInputRef = useRef<HTMLInputElement>(null);

  const handleQuickSend = (msg?: string) => {
    const text = msg || quickInput.trim();
    if (!text) {
      setLocation("/director");
      return;
    }
    // Store message in sessionStorage so Director page can pick it up
    sessionStorage.setItem("director_prefill", text);
    setLocation("/director");
  };

  const { data: stats, isLoading: statsLoading } = trpc.dashboard.stats.useQuery();
  const { data: greetingData, isLoading: greetingLoading } = trpc.director.getGreeting.useQuery(
    undefined,
    { staleTime: 5 * 60 * 1000, refetchOnWindowFocus: false }
  );
  const { data: myTasks, isLoading: myTasksLoading } = trpc.tasks.listMine.useQuery();
  const utils = trpc.useUtils();

  const applyAutoStatus = trpc.tasks.applyAutoStatus.useMutation({
    onSuccess: (data) => {
      if (data.updated > 0) {
        utils.tasks.listMine.invalidate();
        utils.tasks.listAll.invalidate();
      }
    },
  });

  useEffect(() => {
    applyAutoStatus.mutate({});
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // Tasks due within 3 days
  const urgentTasks = useMemo(() => {
    if (!myTasks) return [];
    const now = Date.now();
    return myTasks.filter((t: any) => {
      if (!t.dueDate || t.status === "done") return false;
      const daysLeft = Math.ceil((new Date(t.dueDate).getTime() - now) / 86400000);
      return daysLeft >= 0 && daysLeft <= 3;
    });
  }, [myTasks]);

  const pendingTasks = useMemo(() => {
    if (!myTasks) return [];
    return myTasks.filter((t: any) => t.status !== "done");
  }, [myTasks]);

  return (
    <div className="relative space-y-5 pb-8">
      {/* Dynamic Background Canvas */}
      <ArchitecturalCanvas />

      {/* Header Bar */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative z-10 flex flex-wrap items-center justify-between gap-4"
      >
        <div>
          <span className="text-[11px] font-mono font-medium tracking-[0.2em] text-muted-foreground uppercase block mb-1">
            {new Date().toLocaleDateString("zh-CN", { month: "long", day: "numeric", weekday: "long" })}
          </span>
          <div className="flex items-center gap-2">
            <img
              src="/nplusone-logo.png"
              alt="nplusone studios"
              className="h-3.5 w-auto object-contain dark:invert opacity-75"
            />
            {user?.name && <span className="text-xs text-muted-foreground font-medium">• {user.name}</span>}
          </div>
        </div>

        {/* Top Stat Badges */}
        <div className="flex items-center gap-2">
          <StatBadge 
            icon={<FolderKanban className="h-3.5 w-3.5 text-primary" />} 
            value={statsLoading ? "—" : String(stats?.activeProjects ?? 0)} 
            label="进行中项目" 
            onClick={() => setLocation("/projects")} 
          />
          <StatBadge 
            icon={<CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />} 
            value={statsLoading ? "—" : String(stats?.completedThisWeek ?? 0)} 
            label="本周完成" 
          />
          <StatBadge 
            icon={<Sparkles className="h-3.5 w-3.5 text-amber-500" />} 
            value={statsLoading ? "—" : String(stats?.aiToolCalls ?? 0)} 
            label="AI 调用" 
            onClick={() => setLocation("/history")} 
          />
        </div>
      </motion.div>

      {/* AI Director Greeting Card */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1, ease: "easeOut" }}
        className="relative z-10"
      >
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 via-card to-background shadow-xs hover:border-primary/30 transition-all duration-300">
          <CardContent className="p-4 sm:p-5">
            <div className="flex items-start gap-3.5">
              <button
                onClick={() => handleQuickSend()}
                className="relative h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 hover:bg-primary/20 hover:scale-105 active:scale-95 transition-all shadow-xs group"
                title="与所长交流"
              >
                <Bot className="h-5 w-5 text-primary group-hover:rotate-6 transition-transform" />
                <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-emerald-500 border-2 border-background animate-pulse" />
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-semibold text-primary tracking-wide flex items-center gap-1">
                    <Zap className="h-3 w-3" /> 所长助手
                  </span>
                  <span className="text-xs text-muted-foreground/60">|</span>
                  <span className="text-xs text-muted-foreground font-mono">N加一空间产品研究所 AI工作平台</span>
                </div>
                {greetingLoading ? (
                  <Skeleton className="h-4 w-64 mb-3" />
                ) : (
                  <p className="text-sm text-foreground leading-relaxed mb-3 font-normal">
                    {greetingData?.greeting || `欢迎回来，${user?.name?.split(" ")[0] || "成员"}。`}
                  </p>
                )}
                
                {/* Quick input field */}
                <div className="flex gap-2 items-center">
                  <input
                    ref={quickInputRef}
                    type="text"
                    value={quickInput}
                    onChange={(e) => setQuickInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter" && quickInput.trim()) handleQuickSend(); }}
                    placeholder="向所长提问，或直接生成效果图与任务书…"
                    className="flex-1 h-9 px-3.5 text-sm rounded-xl border border-border bg-background/90 placeholder:text-muted-foreground/60 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-2xs"
                  />
                  <Button
                    onClick={() => handleQuickSend()}
                    size="sm"
                    className="h-9 px-3.5 rounded-xl gap-1.5 text-xs font-medium shrink-0 shadow-xs"
                  >
                    <span>对话</span>
                    <Send className="h-3.5 w-3.5" />
                  </Button>
                </div>

                {/* Quick recommendation chips */}
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {["当前项目进度分析", "我的紧急待办", "生成极简效果图", "提取会议纪要要点"].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => handleQuickSend(suggestion)}
                      className="text-xs px-2.5 py-1 rounded-lg border border-border/80 text-muted-foreground hover:text-foreground hover:border-primary/50 hover:bg-primary/5 active:scale-95 transition-all"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Grid: Tasks & Projects */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* My Tasks Column */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-2"
        >
          <Card className="h-full shadow-2xs border-border hover:border-border/80 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <div className="flex items-center gap-2">
                <CardTitle className="text-sm font-semibold tracking-tight">我的任务</CardTitle>
                {urgentTasks.length > 0 && (
                  <Badge variant="destructive" className="text-xs h-4.5 px-2 py-0 font-normal animate-pulse">
                    {urgentTasks.length} 项即将到期
                  </Badge>
                )}
              </div>
              <Button variant="ghost" size="sm" onClick={() => setLocation("/projects")} className="text-xs h-7 px-2.5 text-muted-foreground hover:text-foreground gap-1">
                全部 <ArrowRight className="h-3 w-3" />
              </Button>
            </CardHeader>
            <CardContent className="pt-0">
              {myTasksLoading ? (
                <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-10 w-full rounded-lg" />)}</div>
              ) : pendingTasks.length > 0 ? (
                <div className="space-y-1.5">
                  {pendingTasks.slice(0, 8).map((task: any, idx: number) => (
                    <motion.div
                      key={task.id}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.04 }}
                    >
                      <TaskRow task={task} onNavigate={setLocation} />
                    </motion.div>
                  ))}
                  {pendingTasks.length > 8 && (
                    <button
                      onClick={() => setLocation("/projects")}
                      className="w-full text-center text-xs text-muted-foreground hover:text-primary py-2.5 transition-colors font-medium"
                    >
                      还有 {pendingTasks.length - 8} 项任务 →
                    </button>
                  )}
                </div>
              ) : (
                <EmptyState message="当前没有待处理任务" />
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Participating Projects Column */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25, ease: "easeOut" }}
        >
          <Card className="h-full shadow-2xs border-border hover:border-border/80 transition-colors">
            <CardHeader className="pb-3 flex flex-row items-center justify-between">
              <CardTitle className="text-sm font-semibold tracking-tight">参与项目</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setLocation("/projects")} className="text-xs h-7 px-2.5 text-muted-foreground hover:text-foreground gap-1">
                全部 <ArrowRight className="h-3 w-3" />
              </Button>
            </CardHeader>
            <CardContent className="pt-0">
              {statsLoading ? (
                <div className="space-y-2">{[1, 2, 3].map(i => <Skeleton key={i} className="h-12 w-full rounded-lg" />)}</div>
              ) : stats?.recentProjects && stats.recentProjects.length > 0 ? (
                <div className="space-y-1.5">
                  {stats.recentProjects.map((project: any, idx: number) => (
                    <motion.button
                      key={project.id}
                      initial={{ opacity: 0, x: 6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2, delay: idx * 0.05 }}
                      onClick={() => setLocation(`/projects/${project.id}`)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-muted/70 active:scale-[0.99] transition-all text-left group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="h-8 w-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                          <FolderKanban className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{project.name}</p>
                          <p className="text-xs text-muted-foreground truncate">{project.clientName || "未指定客户"}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0 ml-2">
                        <Badge variant="outline" className={`text-xs ${statusBadgeProps(project.status).className}`}>
                          {statusBadgeProps(project.status).label}
                        </Badge>
                        <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/50 group-hover:translate-x-0.5 transition-transform" />
                      </div>
                    </motion.button>
                  ))}
                </div>
              ) : (
                <EmptyState message="暂无参与项目" action={{ label: "查看项目看板", onClick: () => setLocation("/projects") }} />
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Task Row ─────────────────────────────────────────────────────────────────
function TaskRow({ task, onNavigate }: { task: any; onNavigate: (path: string) => void }) {
  const now = Date.now();
  const daysLeft = task.dueDate
    ? Math.ceil((new Date(task.dueDate).getTime() - now) / 86400000)
    : null;
  const isUrgent = daysLeft !== null && daysLeft >= 0 && daysLeft <= 3;
  const isOverdue = daysLeft !== null && daysLeft < 0;

  const StatusIcon = task.status === "done"
    ? CircleCheck
    : task.status === "in_progress"
    ? CircleDot
    : Circle;

  const statusColor = task.status === "done"
    ? "text-emerald-500"
    : task.status === "in_progress"
    ? "text-primary"
    : "text-muted-foreground/40";

  return (
    <button
      onClick={() => task.projectId && onNavigate(`/projects/${task.projectId}`)}
      className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-muted/70 active:scale-[0.99] transition-all text-left group"
    >
      <StatusIcon className={`h-4 w-4 shrink-0 ${statusColor} group-hover:scale-110 transition-transform`} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{task.title}</p>
        {task.projectName && (
          <p className="text-xs text-muted-foreground truncate">{task.projectName}</p>
        )}
      </div>
      {task.dueDate && (
        <div className={`flex items-center gap-1 text-xs shrink-0 font-medium ${isOverdue ? "text-red-500" : isUrgent ? "text-orange-500" : "text-muted-foreground"}`}>
          <CalendarDays className="h-3 w-3" />
          <span>
            {isOverdue
              ? `逾期 ${Math.abs(daysLeft!)} 天`
              : daysLeft === 0
              ? "今日到期"
              : `${daysLeft} 天后`}
          </span>
        </div>
      )}
      {!task.dueDate && (
        <Badge variant="outline" className={`text-xs shrink-0 ${taskStatusBadge(task.status).className}`}>
          {taskStatusBadge(task.status).label}
        </Badge>
      )}
    </button>
  );
}

// ─── Stat Badge ───────────────────────────────────────────────────────────────
function StatBadge({ icon, value, label, onClick }: { icon: React.ReactNode; value: string; label: string; onClick?: () => void }) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      disabled={!onClick}
      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border/80 bg-card text-xs font-medium shadow-2xs transition-all ${onClick ? "hover:bg-muted/80 hover:border-primary/30 cursor-pointer" : "cursor-default"}`}
    >
      <span>{icon}</span>
      <span className="font-semibold tabular-nums text-foreground">{value}</span>
      <span className="text-muted-foreground hidden sm:inline">{label}</span>
    </motion.button>
  );
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function EmptyState({ message, action }: { message: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 text-muted-foreground gap-3">
      <AlertCircle className="h-8 w-8 opacity-25" />
      <p className="text-sm font-normal">{message}</p>
      {action && <Button variant="outline" size="sm" onClick={action.onClick} className="text-xs rounded-xl">{action.label}</Button>}
    </div>
  );
}

function statusBadgeProps(status: string): { label: string; className: string } {
  const configs: Record<string, { label: string; className: string }> = {
    planning:     { label: "待启动",   className: "border-slate-300 text-slate-500 bg-slate-50 dark:bg-slate-900/30 dark:text-slate-400" },
    design:       { label: "设计中",   className: "border-blue-400 text-blue-600 bg-blue-50 dark:bg-blue-900/30 dark:text-blue-400" },
    construction: { label: "施工中",   className: "border-orange-400 text-orange-600 bg-orange-50 dark:bg-orange-900/30 dark:text-orange-400" },
    completed:    { label: "已完成",   className: "border-emerald-400 text-emerald-600 bg-emerald-50 dark:bg-emerald-900/30 dark:text-emerald-400" },
    archived:     { label: "已归档",   className: "border-gray-300 text-gray-400 bg-gray-50 dark:bg-gray-900/30 dark:text-gray-500" },
  };
  return configs[status] ?? { label: status, className: "" };
}

function taskStatusBadge(status: string): { label: string; className: string } {
  const map: Record<string, { label: string; className: string }> = {
    backlog:     { label: "待排期", className: "border-slate-200 text-slate-400" },
    todo:        { label: "待开始", className: "border-slate-300 text-slate-500" },
    in_progress: { label: "进行中", className: "border-blue-300 text-blue-600" },
    review:      { label: "待审核", className: "border-orange-300 text-orange-600" },
    done:        { label: "已完成", className: "border-emerald-300 text-emerald-600" },
  };
  return map[status] ?? { label: status, className: "" };
}
}
