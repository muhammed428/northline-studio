import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, isAdminCookie } from "@/lib/auth";

/**
 * Edge guard for the admin area. A second, server-side check lives in
 * src/app/admin/(dashboard)/layout.tsx so protection does not depend on
 * middleware alone. API routes verify the cookie themselves as well.
 */
export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const authenticated = isAdminCookie(request.cookies.get(ADMIN_COOKIE)?.value);
  const isLoginPage = pathname === "/admin/login" || pathname.startsWith("/admin/login/");

  if (!authenticated && !isLoginPage) {
    const loginUrl = request.nextUrl.clone();
    loginUrl.pathname = "/admin/login";
    loginUrl.search = `?next=${encodeURIComponent(`${pathname}${search}`)}`;
    return NextResponse.redirect(loginUrl);
  }

  if (authenticated && isLoginPage) {
    const dashboardUrl = request.nextUrl.clone();
    dashboardUrl.pathname = "/admin/enquiries";
    dashboardUrl.search = "";
    return NextResponse.redirect(dashboardUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
