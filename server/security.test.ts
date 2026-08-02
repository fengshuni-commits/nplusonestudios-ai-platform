import type { Request } from "express";
import { afterEach, describe, expect, it } from "vitest";
import { createApiTokenValue } from "./db";
import { resolveOAuthFrontendOrigin } from "./_core/oauth";

function request(host: string): Request {
  return {
    protocol: "https",
    hostname: host,
    get(name: string) {
      const key = name.toLowerCase();
      if (key === "host") return host;
      return undefined;
    },
  } as Request;
}

function stateFor(url: string): string {
  return Buffer.from(url, "utf8").toString("base64");
}

afterEach(() => {
  delete process.env.APP_ALLOWED_ORIGINS;
});

describe("API token generation", () => {
  it("creates unique tokens with 256 bits of secure random data", () => {
    const tokens = new Set(Array.from({ length: 100 }, createApiTokenValue));
    expect(tokens.size).toBe(100);
    for (const token of tokens) {
      expect(token).toMatch(/^sk_[A-Za-z0-9_-]{43}$/);
    }
  });
});

describe("OAuth redirect validation", () => {
  it("accepts the origin with custom port that received the callback", () => {
    const req = {
      protocol: "http",
      hostname: "localhost",
      get(name: string) {
        if (name.toLowerCase() === "host") return "localhost:3000";
        return undefined;
      },
    } as Request;
    const state = stateFor("http://localhost:3000/api/oauth/callback");
    expect(resolveOAuthFrontendOrigin(req, state)).toBe("http://localhost:3000");
  });

  it("rejects an arbitrary origin supplied through state", () => {
    const req = request("platform.example.com");
    const state = stateFor("https://attacker.example/api/oauth/callback");
    expect(resolveOAuthFrontendOrigin(req, state)).toBeNull();
  });

  it("accepts an explicitly configured frontend origin", () => {
    process.env.APP_ALLOWED_ORIGINS = "https://app.example.com";
    const req = request("oauth-callback.example.com");
    const state = stateFor("https://app.example.com/api/oauth/callback");
    expect(resolveOAuthFrontendOrigin(req, state)).toBe("https://app.example.com");
  });

  it("rejects spoofed x-forwarded-host that differs from req.hostname", () => {
    // Simulate an attacker sending a forged X-Forwarded-Host header.
    // After the fix, getRequestOrigin uses req.hostname (governed by trust
    // proxy) not the raw header, so the attacker's domain is never added
    // to the allowed set.
    const req = {
      protocol: "https",
      hostname: "platform.example.com", // actual host (set by Express trust proxy)
      get(name: string) {
        const key = name.toLowerCase();
        if (key === "x-forwarded-host") return "attacker.example";
        if (key === "host") return "platform.example.com";
        return undefined;
      },
    } as Request;
    const state = stateFor("https://attacker.example/steal-token");
    expect(resolveOAuthFrontendOrigin(req, state)).toBeNull();
  });
});
