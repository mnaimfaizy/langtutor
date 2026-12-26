/**
 * Routes that do not require an authenticated session. Shared by the route-level
 * auth proxy and root-layout client bootstraps so public and offline pages never
 * fire authenticated Server Actions (which redirect to `/login`).
 */
export function isPublicAppPath(pathname: string): boolean {
  return (
    pathname === "/" ||
    pathname === "/manifest.webmanifest" ||
    pathname === "/~offline" ||
    pathname.startsWith("/login") ||
    pathname.startsWith("/sign-up") ||
    pathname.startsWith("/api/auth/")
  );
}
