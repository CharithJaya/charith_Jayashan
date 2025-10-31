import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();

  // Protect /dashboard route
  if (url.pathname.startsWith("/dashboard")) {
    const isAuth = req.cookies.get("isAuthenticated")?.value;

    if (isAuth !== "true") {
      url.pathname = "/login";
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"], // protect /dashboard and any subpath
};
