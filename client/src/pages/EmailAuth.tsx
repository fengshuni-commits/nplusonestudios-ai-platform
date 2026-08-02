import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  AlertCircle, 
  ArrowLeft, 
  Mail, 
  Lock, 
  User, 
  ShieldCheck, 
  Eye, 
  EyeOff, 
  Sparkles, 
  Cpu, 
  Zap, 
  Layers, 
  Bot, 
  CheckCircle2
} from "lucide-react";
import { getLoginUrl } from "@/const";

// Interactive Cyber Particle Network Canvas
function TechBackgroundCanvas() {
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

    // Particle nodes
    const particleCount = Math.min(Math.floor(width / 25), 60);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.8,
      vy: (Math.random() - 0.5) * 0.8,
      size: Math.random() * 2 + 1,
      color: Math.random() > 0.4 ? "rgba(56, 189, 248, " : "rgba(168, 85, 247, ",
      alpha: Math.random() * 0.5 + 0.2,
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

      // Draw faint grid background
      ctx.strokeStyle = "rgba(30, 41, 59, 0.2)";
      ctx.lineWidth = 1;
      const gridSize = 60;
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

      // Update and draw particles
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
            ctx.strokeStyle = `rgba(56, 189, 248, ${0.15 * (1 - dist / 130)})`;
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
        if (mdist < 150) {
          ctx.strokeStyle = `rgba(168, 85, 247, ${0.3 * (1 - mdist / 150)})`;
          ctx.lineWidth = 1.2;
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
      className="absolute inset-0 pointer-events-none z-0"
    />
  );
}

export default function EmailAuth() {
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<"login" | "register">("login");

  // Show/Hide password toggles
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  const [showRegPassword, setShowRegPassword] = useState(false);

  // Login state
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  // Register state
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [regPassword2, setRegPassword2] = useState("");
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  const loginMutation = trpc.auth.emailLogin.useMutation({
    onSuccess: (data) => {
      if (data.status === "pending_approval") {
        navigate("/pending-approval");
      } else {
        window.location.href = "/";
      }
    },
    onError: (err) => {
      setLoginError(err.message || "登录失败，请检查账号密码");
    },
  });

  const registerMutation = trpc.auth.emailRegister.useMutation({
    onSuccess: () => {
      setRegSuccess(true);
    },
    onError: (err) => {
      setRegError(err.message || "注册失败，请重试");
    },
  });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    if (!loginEmail || !loginPassword) {
      setLoginError("请填写邮箱和密码");
      return;
    }
    loginMutation.mutate({ email: loginEmail, password: loginPassword });
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setRegError("");
    if (!regName || !regEmail || !regPassword || !regPassword2) {
      setRegError("请填写所有必填项");
      return;
    }
    if (regPassword !== regPassword2) {
      setRegError("两次输入的密码不一致");
      return;
    }
    if (regPassword.length < 8) {
      setRegError("密码至少需要 8 位");
      return;
    }
    registerMutation.mutate({ email: regEmail, name: regName, password: regPassword });
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#070913] text-slate-100 overflow-hidden font-sans select-none">
      {/* Dynamic Animated Particle Network Canvas */}
      <TechBackgroundCanvas />

      {/* Ambient Glowing Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Tech Feature Highlights (Visible on Large Screens) */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="hidden lg:flex lg:col-span-6 flex-col space-y-6 pr-4"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono tracking-wide w-fit backdrop-blur-md">
            <span className="h-2 w-2 rounded-full bg-cyan-400 animate-ping" />
            <span>N+1 INTELLIGENCE MATRIX v2.5</span>
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-cyan-400 leading-tight">
              下一代 AI 建筑设计 <br />
              & 项目协同工作平台
            </h1>
            <p className="text-slate-400 text-sm leading-relaxed">
              整合全流程 AI 渲染、方案规划、工程管理与 OpenClaw 自动化矩阵，打造极致智能的创作体验。
            </p>
          </div>

          {/* Feature Grid Cards */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md space-y-1.5 hover:border-cyan-500/50 transition-colors group">
              <div className="h-8 w-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sparkles className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold text-slate-200">全态 AI 渲染引擎</div>
              <div className="text-xs text-slate-400">支持多模型融合渲染与局部修图重构</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md space-y-1.5 hover:border-purple-500/50 transition-colors group">
              <div className="h-8 w-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Bot className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold text-slate-200">OpenClaw 协同接口</div>
              <div className="text-xs text-slate-400">预留 AI Agent 专属 API 与爬虫抓取接口</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md space-y-1.5 hover:border-blue-500/50 transition-colors group">
              <div className="h-8 w-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Layers className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold text-slate-200">三维漫游与精算</div>
              <div className="text-xs text-slate-400">自动生成空间动画与软装软选材料解构</div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/50 border border-slate-800/80 backdrop-blur-md space-y-1.5 hover:border-emerald-500/50 transition-colors group">
              <div className="h-8 w-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ShieldCheck className="h-4 w-4" />
              </div>
              <div className="text-sm font-semibold text-slate-200">企业级权责管控</div>
              <div className="text-xs text-slate-400">基于角色的 RBAC 审批与加密数据合规</div>
            </div>
          </div>

          {/* Footer Ticker */}
          <div className="flex items-center gap-4 text-xs font-mono text-slate-500 pt-2">
            <span className="flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" /> GPT-5.6 / Gemini Ready
            </span>
            <span>•</span>
            <span className="flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-400" /> Latency &lt; 200ms
            </span>
          </div>
        </motion.div>

        {/* Right Side: Auth Glassmorphism Form Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="col-span-1 lg:col-span-6 w-full max-w-md mx-auto"
        >
          <div className="relative rounded-2xl bg-slate-900/70 border border-slate-800/90 shadow-[0_0_60px_-15px_rgba(56,189,248,0.25)] backdrop-blur-2xl p-6 sm:p-8 space-y-6">
            
            {/* Glowing Corner Accents */}
            <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/10 rounded-bl-full pointer-events-none blur-xl" />
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-purple-500/10 rounded-tr-full pointer-events-none blur-xl" />

            {/* Platform Brand Header */}
            <div className="flex flex-col items-center text-center space-y-2">
              <div className="relative flex items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-slate-800/80 to-slate-950/80 border border-slate-700/60 shadow-inner">
                <img
                  src="https://files.manuscdn.com/user_upload_by_module/session_file/310519663304605552/mUUIJFFYrlggMiFb.png"
                  alt="N+1 STUDIOS"
                  className="h-8 w-auto object-contain brightness-110 drop-shadow-[0_0_10px_rgba(56,189,248,0.5)]"
                />
              </div>
              <div>
                <h2 className="text-xl font-bold tracking-tight text-slate-100">
                  N+1 STUDIOS
                </h2>
                <p className="text-xs font-mono tracking-[0.25em] text-cyan-400/90 uppercase mt-0.5">
                  AI WORKSPACE PLATFORM
                </p>
              </div>
            </div>

            {/* Custom Framer Motion Tab Switcher */}
            <div className="relative flex p-1 rounded-xl bg-slate-950/80 border border-slate-800/80">
              <button
                type="button"
                onClick={() => setTab("login")}
                className={`relative flex-1 py-2 text-xs font-semibold tracking-wide transition-colors z-10 ${
                  tab === "login" ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab === "login" && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 shadow-md"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-1.5">
                  <Lock className="h-3.5 w-3.5" /> 账号登录
                </span>
              </button>

              <button
                type="button"
                onClick={() => setTab("register")}
                className={`relative flex-1 py-2 text-xs font-semibold tracking-wide transition-colors z-10 ${
                  tab === "register" ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab === "register" && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 shadow-md"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10 flex items-center justify-center gap-1.5">
                  <User className="h-3.5 w-3.5" /> 注册新账号
                </span>
              </button>
            </div>

            {/* Tab Contents with AnimatePresence */}
            <AnimatePresence mode="wait">
              {tab === "login" ? (
                <motion.div
                  key="login-form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  <form onSubmit={handleLogin} className="space-y-4">
                    {loginError && (
                      <Alert variant="destructive" className="bg-red-500/10 border-red-500/30 text-red-400 text-xs py-2">
                        <AlertCircle className="h-4 w-4 text-red-400" />
                        <AlertDescription>{loginError}</AlertDescription>
                      </Alert>
                    )}

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <Label htmlFor="login-email" className="text-xs font-medium text-slate-300">
                        工作邮箱 / Account Email
                      </Label>
                      <div className="relative group">
                        <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                        <Input
                          id="login-email"
                          type="email"
                          placeholder="name@nplusonestudios.com"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          autoComplete="email"
                          className="pl-10 bg-slate-950/60 border-slate-800 text-slate-100 text-sm placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 rounded-xl h-10 transition-all"
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-1.5">
                      <Label htmlFor="login-password" className="text-xs font-medium text-slate-300">
                        登录密码 / Password
                      </Label>
                      <div className="relative group">
                        <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                        <Input
                          id="login-password"
                          type={showLoginPassword ? "text" : "password"}
                          placeholder="••••••••"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          autoComplete="current-password"
                          className="pl-10 pr-10 bg-slate-950/60 border-slate-800 text-slate-100 text-sm placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 rounded-xl h-10 transition-all"
                        />
                        <button
                          type="button"
                          onClick={() => setShowLoginPassword(!showLoginPassword)}
                          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                        >
                          {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Submit Button */}
                    <Button
                      type="submit"
                      disabled={loginMutation.isPending}
                      className="w-full h-10 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 active:scale-[0.99] transition-all disabled:opacity-50"
                    >
                      {loginMutation.isPending ? (
                        <span className="flex items-center gap-2">
                          <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          安全验证中...
                        </span>
                      ) : (
                        "立即登录 Matrix"
                      )}
                    </Button>
                  </form>

                  {/* OAuth Divider */}
                  <div className="relative my-4">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t border-slate-800" />
                    </div>
                    <div className="relative flex justify-center text-[10px] font-mono uppercase tracking-widest">
                      <span className="bg-slate-900/90 px-3 text-slate-500">OR ENTER VIA</span>
                    </div>
                  </div>

                  {/* Manus OAuth Button */}
                  <Button
                    variant="outline"
                    className="w-full h-10 rounded-xl bg-slate-950/40 border-slate-800 hover:bg-slate-800/50 hover:border-slate-700 text-slate-300 text-xs font-medium gap-2 transition-all"
                    onClick={() => { window.location.href = getLoginUrl(); }}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
                    使用 Manus 统一通行证登录
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="register-form"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4"
                >
                  {regSuccess ? (
                    <div className="space-y-4 text-center py-6">
                      <div className="h-16 w-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/10">
                        <CheckCircle2 className="h-8 w-8" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-semibold text-base text-slate-100">账号已提交，等待授权审批</p>
                        <p className="text-xs text-slate-400 leading-relaxed max-w-xs mx-auto">
                          系统管理员已收到通知。通过安全审查后，你的账户即可访问 N+1 AI 平台。
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 bg-slate-950/60 border-slate-800 hover:bg-slate-800 text-slate-300 text-xs rounded-xl mt-2"
                        onClick={() => navigate("/pending-approval")}
                      >
                        查看当前审批状态
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleRegister} className="space-y-3.5">
                      {regError && (
                        <Alert variant="destructive" className="bg-red-500/10 border-red-500/30 text-red-400 text-xs py-2">
                          <AlertCircle className="h-4 w-4 text-red-400" />
                          <AlertDescription>{regError}</AlertDescription>
                        </Alert>
                      )}

                      {/* Name Input */}
                      <div className="space-y-1.5">
                        <Label htmlFor="reg-name" className="text-xs font-medium text-slate-300">
                          真实姓名 / Real Name
                        </Label>
                        <div className="relative group">
                          <User className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                          <Input
                            id="reg-name"
                            type="text"
                            placeholder="如：张设计师"
                            value={regName}
                            onChange={(e) => setRegName(e.target.value)}
                            autoComplete="name"
                            className="pl-10 bg-slate-950/60 border-slate-800 text-slate-100 text-sm placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 rounded-xl h-10 transition-all"
                          />
                        </div>
                      </div>

                      {/* Email Input */}
                      <div className="space-y-1.5">
                        <Label htmlFor="reg-email" className="text-xs font-medium text-slate-300">
                          工作邮箱 / Work Email
                        </Label>
                        <div className="relative group">
                          <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                          <Input
                            id="reg-email"
                            type="email"
                            placeholder="your@email.com"
                            value={regEmail}
                            onChange={(e) => setRegEmail(e.target.value)}
                            autoComplete="email"
                            className="pl-10 bg-slate-950/60 border-slate-800 text-slate-100 text-sm placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 rounded-xl h-10 transition-all"
                          />
                        </div>
                      </div>

                      {/* Password Input */}
                      <div className="space-y-1.5">
                        <Label htmlFor="reg-password" className="text-xs font-medium text-slate-300">
                          设置密码 / Password (至少 8 位)
                        </Label>
                        <div className="relative group">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                          <Input
                            id="reg-password"
                            type={showRegPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={regPassword}
                            onChange={(e) => setRegPassword(e.target.value)}
                            autoComplete="new-password"
                            className="pl-10 pr-10 bg-slate-950/60 border-slate-800 text-slate-100 text-sm placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 rounded-xl h-10 transition-all"
                          />
                          <button
                            type="button"
                            onClick={() => setShowRegPassword(!showRegPassword)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                          >
                            {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                          </button>
                        </div>
                      </div>

                      {/* Confirm Password Input */}
                      <div className="space-y-1.5">
                        <Label htmlFor="reg-password2" className="text-xs font-medium text-slate-300">
                          确认密码 / Confirm Password
                        </Label>
                        <div className="relative group">
                          <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
                          <Input
                            id="reg-password2"
                            type={showRegPassword ? "text" : "password"}
                            placeholder="再次输入密码"
                            value={regPassword2}
                            onChange={(e) => setRegPassword2(e.target.value)}
                            autoComplete="new-password"
                            className="pl-10 bg-slate-950/60 border-slate-800 text-slate-100 text-sm placeholder:text-slate-600 focus-visible:ring-1 focus-visible:ring-cyan-500 focus-visible:border-cyan-500 rounded-xl h-10 transition-all"
                          />
                        </div>
                      </div>

                      {/* Register Button */}
                      <Button
                        type="submit"
                        disabled={registerMutation.isPending}
                        className="w-full h-10 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-cyan-500/20 active:scale-[0.99] transition-all disabled:opacity-50 mt-2"
                      >
                        {registerMutation.isPending ? (
                          <span className="flex items-center gap-2">
                            <span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                            创建账户中...
                          </span>
                        ) : (
                          "申请注册账号"
                        )}
                      </Button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Back to Home Link */}
            <div className="pt-2 text-center">
              <button
                type="button"
                className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-cyan-400 transition-colors"
                onClick={() => navigate("/")}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                返回工作台首页
              </button>
            </div>

          </div>
        </motion.div>
      </div>
    </div>
  );
}
