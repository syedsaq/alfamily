import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyJwt } from "@/src/lib/utils/jwt";

export async function middleware(req: NextRequest) {
  const token = req.cookies.get("auth_token")?.value;

  // Protect only /api/protected and /dashboard routes
  if (req.nextUrl.pathname.startsWith("/api/protected") || req.nextUrl.pathname.startsWith("/dashboard")) {
    if (!token) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const decoded = await verifyJwt(token);
    if (!decoded) {
      return NextResponse.json({ error: "Invalid or expired token" }, { status: 401 });
    }

    // Example: block Riders from accessing /api/protected/drivers
    if (
      req.nextUrl.pathname.startsWith("/api/protected/drivers") &&
      decoded.role !== "Driver"
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // attach user info to request (for API routes)
    (req as any).user = decoded;
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/api/protected/:path*", "/dashboard/:path*"],
};
