import { NextRequest, NextResponse } from "next/server";
import { decrypt } from "@/lib/session";

const protectedPaths = ["/account", "/checkout", "/admin"];

export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const isProtected = protectedPaths.some(
    (p) => path === p || path.startsWith(`${p}/`)
  );
  if (!isProtected) return NextResponse.next();

  const cookie = req.cookies.get("session")?.value;
  const session = await decrypt(cookie);

  if (!session?.userId) {
    return NextResponse.redirect(new URL("/login", req.nextUrl));
  }

  if (path.startsWith("/admin") && session.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", req.nextUrl));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|.*\\.png$).*)"],
};
