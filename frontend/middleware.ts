import { NextRequest, NextResponse } from "next/server";

const searchParameters = new Set(["q", "query", "target", "username", "email", "phone", "scan", "scanid", "result"]);

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const hasSearchParameter = [...request.nextUrl.searchParams.keys()]
    .some((key) => searchParameters.has(key.toLowerCase()));

  if (request.nextUrl.pathname === "/search" || hasSearchParameter) {
    response.headers.set("X-Robots-Tag", "noindex, follow");
    response.headers.set("Cache-Control", "private, no-store");
  }

  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
