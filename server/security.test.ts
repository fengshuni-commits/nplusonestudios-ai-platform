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
  it("accepts the origin that received the callback", () => {
    const req = request("platform.example.com");
    const state = stateFor("https://platform.example.com/api/oauth/callback");
    expect(resolveOAuthFrontendOrigin(req, state)).toBe("https://platform.example.com");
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
});
