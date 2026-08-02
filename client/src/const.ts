export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

// Generate login URL safely. Fallback to /auth if OAuth portal URL is not set in local dev.
export const getLoginUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  if (!oauthPortalUrl) {
    return "/auth";
  }
  try {
    const appId = import.meta.env.VITE_APP_ID || "nplusone";
    const redirectUri = `${window.location.origin}/api/oauth/callback`;
    const state = btoa(redirectUri);

    const url = new URL(`${oauthPortalUrl.replace(/\/$/, "")}/app-auth`);
    url.searchParams.set("appId", appId);
    url.searchParams.set("redirectUri", redirectUri);
    url.searchParams.set("state", state);
    url.searchParams.set("type", "signIn");

    return url.toString();
  } catch {
    return "/auth";
  }
};

// Generate register URL safely.
export const getRegisterUrl = () => {
  const oauthPortalUrl = import.meta.env.VITE_OAUTH_PORTAL_URL;
  if (!oauthPortalUrl) {
    return "/auth";
  }
  try {
    const appId = import.meta.env.VITE_APP_ID || "nplusone";
    const redirectUri = `${window.location.origin}/api/oauth/callback`;
    const state = btoa(redirectUri);

    const url = new URL(`${oauthPortalUrl.replace(/\/$/, "")}/app-auth`);
    url.searchParams.set("appId", appId);
    url.searchParams.set("redirectUri", redirectUri);
    url.searchParams.set("state", state);
    url.searchParams.set("type", "signUp");

    return url.toString();
  } catch {
    return "/auth";
  }
};

