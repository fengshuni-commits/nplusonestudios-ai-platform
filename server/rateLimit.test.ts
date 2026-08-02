import type { NextFunction, Request, Response } from "express";
import { describe, expect, it, vi } from "vitest";
import { createRateLimiter } from "./_core/rateLimit";

function response() {
  const headers = new Map<string, string>();
  const res = {
    setHeader: (name: string, value: string) => headers.set(name, value),
    status: vi.fn().mockReturnThis(),
    json: vi.fn(),
  } as unknown as Response;
  return { res, headers };
}

describe("rate limiter", () => {
  it("allows requests up to the limit and then returns 429", () => {
    const limiter = createRateLimiter({ windowMs: 60_000, max: 2 });
    const req = { ip: "127.0.0.1", socket: {} } as Request;
    const { res, headers } = response();
    const next = vi.fn() as NextFunction;

    limiter(req, res, next);
    limiter(req, res, next);
    limiter(req, res, next);

    expect(next).toHaveBeenCalledTimes(2);
    expect(res.status).toHaveBeenCalledWith(429);
    expect(res.json).toHaveBeenCalledOnce();
    expect(headers.get("Retry-After")).toBeDefined();
  });
});
