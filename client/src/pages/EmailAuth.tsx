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
  Eye, 
  EyeOff, 
  Sparkles, 
  CheckCircle2 
} from "lucide-react";
import { getLoginUrl } from "@/const";

// Subtle Architectural Particle Canvas matching the website's color palette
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

    // Particle nodes in soft warm gray & subtle copper tone with increased density
    const particleCount = Math.min(Math.floor(width / 12), 120);
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7,
      size: Math.random() * 2.5 + 1.2,
      color: Math.random() > 0.35 ? "rgba(140, 130, 120, " : "rgba(190, 75, 45, ",
      alpha: Math.random() * 0.5 + 0.25,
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
      ctx.strokeStyle = "rgba(200, 190, 180, 0.18)";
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

        // Connect nearby particles with larger radius
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            ctx.strokeStyle = `rgba(150, 140, 130, ${0.18 * (1 - dist / 160)})`;
            ctx.lineWidth = 0.9;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.stroke();
          }
        }

        // Connect to mouse cursor with larger active radius
        const mdx = p.x - mouseX;
        const mdy = p.y - mouseY;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 220) {
          ctx.strokeStyle = `rgba(190, 75, 45, ${0.35 * (1 - mdist / 220)})`;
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
      className="absolute inset-0 pointer-events-none z-0 opacity-80"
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
    <div className="relative min-h-screen w-full flex items-center justify-center bg-background text-foreground px-4 py-8 overflow-hidden select-none">
      {/* Subtle Architectural Grid Particle Canvas */}
      <ArchitecturalCanvas />

      {/* Centered Single Card Layout */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md mx-auto space-y-6"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center text-center space-y-2">
          <motion.div 
            initial={{ opacity: 0, scale: 0.88, y: -6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex items-center justify-center py-1.5"
          >
            <img
              src="/nplusone-logo.png"
              alt="nplusone studios"
              className="h-11 sm:h-12 w-auto object-contain dark:invert drop-shadow-sm"
            />
          </motion.div>
          <div className="overflow-hidden">
            <motion.p 
              initial={{ opacity: 0, y: 10, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs tracking-[0.2em] text-muted-foreground uppercase font-mono font-medium"
            >
              AI工作平台
            </motion.p>
          </div>
        </div>

        {/* Auth Card Container */}
        <div className="bg-card border border-border shadow-sm rounded-2xl p-6 sm:p-7 space-y-5">
          
          {/* Framer Motion Sliding Tab Switcher */}
          <div className="relative flex p-1 rounded-xl bg-muted/60 border border-border/50">
            <button
              type="button"
              onClick={() => setTab("login")}
              className={`relative flex-1 py-2 text-xs font-medium tracking-wide transition-colors z-10 ${
                tab === "login" ? "text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "login" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-lg bg-primary shadow-xs"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                <Lock className="h-3.5 w-3.5" /> 账号登录
              </span>
            </button>

            <button
              type="button"
              onClick={() => setTab("register")}
              className={`relative flex-1 py-2 text-xs font-medium tracking-wide transition-colors z-10 ${
                tab === "register" ? "text-primary-foreground font-semibold" : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab === "register" && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 rounded-lg bg-primary shadow-xs"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center justify-center gap-1.5">
                <User className="h-3.5 w-3.5" /> 注册账号
              </span>
            </button>
          </div>

          {/* Tab Contents */}
          <AnimatePresence mode="wait">
            {tab === "login" ? (
              <motion.div
                key="login-form"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                <form onSubmit={handleLogin} className="space-y-4">
                  {loginError && (
                    <Alert variant="destructive" className="py-2 text-xs">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{loginError}</AlertDescription>
                    </Alert>
                  )}

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <Label htmlFor="login-email" className="text-xs font-medium">
                      邮箱
                    </Label>
                    <div className="relative group">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input
                        id="login-email"
                        type="email"
                        placeholder="your@email.com"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        autoComplete="email"
                        className="pl-9 h-10 rounded-xl bg-background border-input focus-visible:ring-1 focus-visible:ring-primary text-sm"
                      />
                    </div>
                  </div>

                  {/* Password Input */}
                  <div className="space-y-1.5">
                    <Label htmlFor="login-password" className="text-xs font-medium">
                      密码
                    </Label>
                    <div className="relative group">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                      <Input
                        id="login-password"
                        type={showLoginPassword ? "text" : "password"}
                        placeholder="输入密码"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        autoComplete="current-password"
                        className="pl-9 pr-9 h-10 rounded-xl bg-background border-input focus-visible:ring-1 focus-visible:ring-primary text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                      >
                        {showLoginPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={loginMutation.isPending}
                    className="w-full h-10 rounded-xl font-medium text-sm transition-all disabled:opacity-50"
                  >
                    {loginMutation.isPending ? "登录中..." : "登录"}
                  </Button>
                </form>

                {/* Divider */}
                <div className="relative my-3">
                  <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t border-border" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">或</span>
                  </div>
                </div>

                {/* Manus OAuth Button */}
                <Button
                  variant="outline"
                  className="w-full h-10 rounded-xl text-xs gap-2 bg-transparent"
                  onClick={() => { window.location.href = getLoginUrl(); }}
                >
                  <Sparkles className="h-3.5 w-3.5 text-primary" />
                  使用 Manus 账号登录
                </Button>
              </motion.div>
            ) : (
              <motion.div
                key="register-form"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.18 }}
                className="space-y-4"
              >
                {regSuccess ? (
                  <div className="space-y-3.5 text-center py-4">
                    <div className="h-12 w-12 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto">
                      <CheckCircle2 className="h-6 w-6" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-semibold text-sm">注册成功，等待审批</p>
                      <p className="text-xs text-muted-foreground leading-relaxed max-w-xs mx-auto">
                        管理员将在收到通知后审批你的账号，审批通过后即可登录使用。
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      className="gap-2 text-xs rounded-xl bg-transparent"
                      onClick={() => navigate("/pending-approval")}
                    >
                      查看审批状态
                    </Button>
                  </div>
                ) : (
                  <form onSubmit={handleRegister} className="space-y-3.5">
                    {regError && (
                      <Alert variant="destructive" className="py-2 text-xs">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{regError}</AlertDescription>
                      </Alert>
                    )}

                    {/* Name Input */}
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-name" className="text-xs font-medium">
                        姓名
                      </Label>
                      <div className="relative group">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          id="reg-name"
                          type="text"
                          placeholder="你的姓名"
                          value={regName}
                          onChange={(e) => setRegName(e.target.value)}
                          autoComplete="name"
                          className="pl-9 h-10 rounded-xl bg-background border-input focus-visible:ring-1 focus-visible:ring-primary text-sm"
                        />
                      </div>
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-email" className="text-xs font-medium">
                        邮箱
                      </Label>
                      <div className="relative group">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          id="reg-email"
                          type="email"
                          placeholder="your@email.com"
                          value={regEmail}
                          onChange={(e) => setRegEmail(e.target.value)}
                          autoComplete="email"
                          className="pl-9 h-10 rounded-xl bg-background border-input focus-visible:ring-1 focus-visible:ring-primary text-sm"
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-password" className="text-xs font-medium">
                        密码 (至少 8 位)
                      </Label>
                      <div className="relative group">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          id="reg-password"
                          type={showRegPassword ? "text" : "password"}
                          placeholder="至少 8 位"
                          value={regPassword}
                          onChange={(e) => setRegPassword(e.target.value)}
                          autoComplete="new-password"
                          className="pl-9 pr-9 h-10 rounded-xl bg-background border-input focus-visible:ring-1 focus-visible:ring-primary text-sm"
                        />
                        <button
                          type="button"
                          onClick={() => setShowRegPassword(!showRegPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                          {showRegPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Confirm Password Input */}
                    <div className="space-y-1.5">
                      <Label htmlFor="reg-password2" className="text-xs font-medium">
                        确认密码
                      </Label>
                      <div className="relative group">
                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                        <Input
                          id="reg-password2"
                          type={showRegPassword ? "text" : "password"}
                          placeholder="再次输入密码"
                          value={regPassword2}
                          onChange={(e) => setRegPassword2(e.target.value)}
                          autoComplete="new-password"
                          className="pl-9 h-10 rounded-xl bg-background border-input focus-visible:ring-1 focus-visible:ring-primary text-sm"
                        />
                      </div>
                    </div>

                    {/* Register Button */}
                    <Button
                      type="submit"
                      disabled={registerMutation.isPending}
                      className="w-full h-10 rounded-xl font-medium text-sm transition-all disabled:opacity-50 mt-1"
                    >
                      {registerMutation.isPending ? "注册中..." : "注册"}
                    </Button>
                  </form>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Back to Home */}
          <div className="pt-1 text-center">
            <button
              type="button"
              className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => navigate("/")}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              返回首页
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
