import { NextResponse, type NextRequest } from "next/server";

import { isAdminRequest } from "@/lib/admin-auth";

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.startsWith("/api/admin") || pathname === "/api/analytics") {
    const authorized = await isAdminRequest(request);

    if (!authorized) {
      return NextResponse.json(
        {
          error: "Unauthorized."
        },
        { status: 401 }
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*", "/api/analytics"]
};
