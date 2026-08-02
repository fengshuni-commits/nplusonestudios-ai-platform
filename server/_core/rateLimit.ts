import type { NextFunction, Request, Response } from "express";

type Attempt = { count: number; resetAt: number };

export function createRateLimiter(options: {
  windowMs: number;
  max: number;
  message?: string;
}) {
  const attempts = new Map<string, Attempt>();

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

    // Prevent stale IP entries from accumulating indefinitely.
    if (attempts.size > 10_000) {
      attempts.forEach((value, attemptKey) => {
        if (value.resetAt <= now) attempts.delete(attemptKey);
      });
    }

    next();
  };
}
