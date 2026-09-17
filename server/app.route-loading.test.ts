import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const appPath = path.resolve(process.cwd(), "client/src/App.tsx");
const appSource = readFileSync(appPath, "utf8");

describe("primary route loading", () => {
  it("keeps workspace and email authentication entry routes out of lazy chunks", () => {
    expect(appSource).toContain('import EmailAuth from "./pages/EmailAuth";');
    expect(appSource).toContain('import Home from "./pages/Home";');
    expect(appSource).not.toMatch(/const\s+EmailAuth\s*=\s*lazy\(/);
    expect(appSource).not.toMatch(/const\s+Home\s*=\s*lazy\(/);
  });
});
