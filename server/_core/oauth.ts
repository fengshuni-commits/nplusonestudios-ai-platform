import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";

function getQueryParam(req: Request, key: string): string | undefined {
  const value = req.query[key];
  return typeof value === "string" ? value : undefined;
}

/**
 * Parse the origin from the state parameter.
 * state is base64-encoded redirectUri, e.g.:
 *   btoa("https://platform.nplusonestudios.com/api/oauth/callback")
 * We extract the origin so we can redirect back to the correct domain.
 */
function parseOriginFromState(state: string): string | null {
  try {
    const decoded = Buffer.from(state, "base64").toString("utf-8");
    const url = new URL(decoded);
    return url.origin;
  } catch {
    return null;
  }
}

function getRequestOrigin(req: Request): string | null {
  // Use req.hostname which respects the `trust proxy` setting, NOT the raw
  // x-forwarded-host header. x-forwarded-host is not filtered by Express's
  // trust proxy and can be spoofed by an attacker to inject an arbitrary
  // origin into the allow-list.
  const host = req.hostname;
  if (!host) return null;

  try {
    return new URL(`${req.protocol}://${host}`).origin;
  } catch {
    return null;
  }
}

function getConfiguredFrontendOrigins(): Set<string> {
  const origins = new Set<string>();
  for (const value of (process.env.APP_ALLOWED_ORIGINS || "").split(",")) {
    const candidate = value.trim();
    if (!candidate) continue;
    try {
      origins.add(new URL(candidate).origin);
    } catch {
      console.warn(`[OAuth] Ignoring invalid APP_ALLOWED_ORIGINS entry: ${candidate}`);
    }
  }
  return origins;
}

/**
 * Only redirect to the host that received the callback, or to an explicitly
 * configured frontend host. The OAuth state is client supplied and base64 is
 * not an integrity check, so it must never be trusted as an arbitrary URL.
 */
export function resolveOAuthFrontendOrigin(req: Request, state: string): string | null {
  const requestOrigin = getRequestOrigin(req);
  const stateOrigin = parseOriginFromState(state);
  if (!stateOrigin) return null;

  const allowedOrigins = getConfiguredFrontendOrigins();
  if (requestOrigin) allowedOrigins.add(requestOrigin);
  return allowedOrigins.has(stateOrigin) ? stateOrigin : null;
}

export function registerOAuthRoutes(app: Express) {
  app.get("/api/oauth/callback", async (req: Request, res: Response) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");

    if (!code || !state) {
      res.status(400).json({ error: "code and state are required" });
      return;
    }

    const frontendOrigin = resolveOAuthFrontendOrigin(req, state);
    if (!frontendOrigin) {
      console.warn("[OAuth] Rejected callback with an untrusted redirect origin");
      res.status(400).json({ error: "Invalid OAuth redirect origin" });
      return;
    }

    try {
      const tokenResponse = await sdk.exchangeCodeForToken(code, state);
      const userInfo = await sdk.getUserInfo(tokenResponse.accessToken);

      if (!userInfo.openId) {
        res.status(400).json({ error: "openId missing from user info" });
        return;
      }

      await db.upsertUser({
        openId: userInfo.openId,
        name: userInfo.name || null,
        email: userInfo.email ?? null,
        loginMethod: userInfo.loginMethod ?? userInfo.platform ?? null,
        lastSignedIn: new Date(),
      });

      // Check if user is approved to access the platform
      const user = await db.getUserByOpenId(userInfo.openId);
      if (!user?.approved) {
        // Not approved: still create session so they can see the pending page,
        // but redirect to the pending-approval page instead of the app
        const sessionToken = await sdk.createSessionToken(userInfo.openId, {
          name: userInfo.name || "",
          expiresInMs: ONE_YEAR_MS,
        });
        const cookieOptions = getSessionCookieOptions(req);
        res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });
        res.redirect(302, `${frontendOrigin}/pending-approval`);
        return;
      }

      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "",
        expiresInMs: ONE_YEAR_MS,
      });

      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

      res.redirect(302, `${frontendOrigin}/`);
    } catch (error) {
      console.error("[OAuth] Callback failed", error);
      res.status(500).json({ error: "OAuth callback failed" });
    }
  });
}
