import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";

import { SESSION_COOKIE } from "@/lib/auth/constants";
import { isPublicAppPath } from "@/lib/auth/public-paths";
import { config, proxy } from "@/proxy";

describe("isPublicAppPath", () => {
  it("recognizes public and PWA paths", () => {
    for (const p of [
      "/",
      "/login",
      "/sign-up",
      "/api/auth/sign-in",
      "/manifest.webmanifest",
      "/~offline",
    ]) {
      expect(isPublicAppPath(p)).toBe(true);
    }
    for (const p of ["/home", "/reading", "/deck", "/settings"]) {
      expect(isPublicAppPath(p)).toBe(false);
    }
  });
});

describe("proxy auth gate", () => {
  it("allows /manifest.webmanifest without a session cookie", () => {
    const req = new NextRequest("http://localhost:3000/manifest.webmanifest");
    const res = proxy(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
  });

  it("allows /~offline without a session cookie", () => {
    const req = new NextRequest("http://localhost:3000/~offline");
    const res = proxy(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
  });

  it("excludes /manifest.webmanifest and /~offline from the matcher regex", () => {
    const pattern = new RegExp(`^${config.matcher[0]}$`);
    expect(pattern.test("/manifest.webmanifest")).toBe(false);
    expect(pattern.test("/~offline")).toBe(false);
    expect(pattern.test("/home")).toBe(true);
    expect(pattern.test("/reading")).toBe(true);
  });

  it("redirects protected routes to /login when no session cookie is present", () => {
    for (const pathname of ["/home", "/reading", "/deck", "/settings"]) {
      const req = new NextRequest(`http://localhost:3000${pathname}`);
      const res = proxy(req);
      expect(res.status).toBe(307);
      expect(res.headers.get("location")).toBe("http://localhost:3000/login");
    }
  });

  it("allows protected routes when a session cookie is present", () => {
    const req = new NextRequest("http://localhost:3000/home", {
      headers: { cookie: `${SESSION_COOKIE}=valid-session-token` },
    });
    const res = proxy(req);
    expect(res.status).toBe(200);
    expect(res.headers.get("location")).toBeNull();
  });
});
