import { NextResponse } from "next/server";

export async function GET(req: Request) {
  // If middleware validated JWT, we can trust user info is in request headers
  const user = (req as any).user;

  return NextResponse.json({
    message: "This is a protected route",
    user,
  });
}
