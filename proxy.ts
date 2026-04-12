import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  // Try to find the token in cookies or localStorage isn't available in middleware, 
  // wait, Next.js dashboard had `setToken` which saved to localStorage!
  // If the adminToken is in localStorage, middleware CANNOT read it because it's a client-side storage.
  // The user specifies: "Authentication & Authorization: Migrate existing auth (JWT / cookies). Implement admin protection for dashboard routes"
  
  // So we need to switch from localStorage to cookies if we want middleware protection.
  // Let's create the boilerplate for middleware protection.
  // Since we also just wrote login endpoint which ONLY sent the token as JSON, let's adapt login/register to ALSO set a cookie.
  
  const token = request.cookies.get("adminToken")?.value;

  // Protect /admin routes (except /admin/login and /admin/register)
  if (request.nextUrl.pathname.startsWith("/admin")) {
    if (
      request.nextUrl.pathname === "/admin/login" ||
      request.nextUrl.pathname === "/admin/register"
    ) {
      return NextResponse.next();
    }

    if (!token) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
  }

  // Protect /api mutations (POST, PUT, DELETE) except auth
  if (
    request.nextUrl.pathname.startsWith("/api") &&
    !request.nextUrl.pathname.startsWith("/api/auth")
  ) {
    if (["POST", "PUT", "DELETE"].includes(request.method)) {
      if (!token) {
        return NextResponse.json(
          { success: false, error: "Unauthorized" },
          { status: 401 }
        );
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
