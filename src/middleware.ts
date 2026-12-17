import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

import { signToken, verifyToken } from "@/lib/auth/session-token";

const SAAS_PROTECTED_PREFIX = "/dashboard";
const INTERIA_PROTECTED_PREFIXES = ["/homeowner", "/designer/onboarding"];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionCookie = request.cookies.get("session");

  const isSaasProtected = pathname.startsWith(SAAS_PROTECTED_PREFIX);
  const isInteriaProtected = INTERIA_PROTECTED_PREFIXES.some((prefix) =>
    pathname.startsWith(prefix),
  );

  if (isSaasProtected && !sessionCookie) {
    return NextResponse.redirect(new URL("/sign-in", request.url));
  }

  if (isInteriaProtected && !sessionCookie) {
    const signIn = new URL("/sign-in", request.url);
    signIn.searchParams.set("redirect", pathname);
    return NextResponse.redirect(signIn);
  }

  const response = NextResponse.next();

  if (sessionCookie && request.method === "GET") {
    try {
      const parsed = await verifyToken(sessionCookie.value);
      const expiresInOneDay = new Date(Date.now() + 24 * 60 * 60 * 1000);

      response.cookies.set({
        name: "session",
        value: await signToken({
          ...parsed,
          expires: expiresInOneDay.toISOString(),
        }),
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        expires: expiresInOneDay,
      });
    } catch (error) {
      console.error("Error updating session:", error);
      response.cookies.delete("session");
      if (isSaasProtected || isInteriaProtected) {
        return NextResponse.redirect(new URL("/sign-in", request.url));
      }
    }
  }

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};