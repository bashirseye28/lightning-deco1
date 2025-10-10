import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(req: NextRequest) {
  const isLoggedIn = req.cookies.get("ld-admin")?.value === "true"
  const isLoginPage = req.nextUrl.pathname.startsWith("/admin/login")

  // Redirect to login if not authenticated
  if (!isLoggedIn && req.nextUrl.pathname.startsWith("/admin") && !isLoginPage) {
    return NextResponse.redirect(new URL("/admin/login", req.url))
  }

  // Redirect to dashboard if already logged in and on login page
  if (isLoggedIn && isLoginPage) {
    return NextResponse.redirect(new URL("/admin", req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/admin/:path*"],
}