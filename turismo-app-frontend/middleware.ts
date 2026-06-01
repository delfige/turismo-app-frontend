import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtDecode } from "jwt-decode";

type TokenPayload = {
  id: string;
  rol?: string;
};

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value;

  const isAdminRoute = request.nextUrl.pathname.startsWith("/admin");

  if (isAdminRoute && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isAdminRoute && token) {
    try {
      const decoded = jwtDecode<TokenPayload>(token);

      if (!decoded?.rol || decoded.rol !== "admin") {
        return NextResponse.redirect(new URL("/", request.url));
      }

      return NextResponse.next();

    } catch (err) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};