import type { NextFunction, Request, Response } from "express";

type Attempt = { count: number; resetAt: number };

export function createRateLimiter(options: {
  windowMs: number;
  max: number;
  message?: string;
}) {
  const attempts = new Map<string, Attempt>();

  // Periodically evict expired entries so the Map does not grow unbounded.
  // Running this on a timer keeps the hot-path (middleware) O(1) even during
  // high-traffic attacks, unlike the previous approach which scanned the
  // entire Map inline when it exceeded 10k entries.
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [key, value] of attempts) {
      if (value.resetAt <= now) attempts.delete(key);
    }
  }, 60_000);
  // Allow the Node process to exit even if the timer is still pending.
  if (cleanupTimer.unref) cleanupTimer.unref();

  return (req: Request, res: Response, next: NextFunction) => {
    const now = Date.now();
    const key = req.ip || req.socket.remoteAddress || "unknown";
    let attempt = attempts.get(key);

    if (!attempt || attempt.resetAt <= now) {
      attempt = { count: 0, resetAt: now + options.windowMs };
      attempts.set(key, attempt);
    }

    attempt.count += 1;
    const retryAfterSeconds = Math.max(1, Math.ceil((attempt.resetAt - now) / 1000));
    res.setHeader("RateLimit-Limit", String(options.max));
    res.setHeader("RateLimit-Remaining", String(Math.max(0, options.max - attempt.count)));
    res.setHeader("RateLimit-Reset", String(retryAfterSeconds));

    if (attempt.count > options.max) {
      res.setHeader("Retry-After", String(retryAfterSeconds));
      res.status(429).json({
        error: options.message || "Too many requests. Please try again later.",
      });
      return;
    }

    next();
  };
}
