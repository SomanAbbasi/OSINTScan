import { NextRequest, NextResponse } from "next/server";
import { isAdSensePage } from "@/lib/advertising";
import retiredPlatformSlugs from "../data/retired-platform-slugs.json";

const searchParameters = new Set(["q", "query", "target", "username", "email", "phone", "scan", "scanid", "result"]);
// Adult and other sensitive platform pages removed on 2026-12-18. 410 tells search
// engines the removal is permanent without passing these URLs' signals elsewhere.
const retiredPlatforms = new Set<string>(retiredPlatformSlugs);

function retiredPlatformSlug(pathname: string) {
  const match = /^\/platforms\/([^/]+)\/?$/.exec(pathname);
  if (!match) return null;
  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const retired = retiredPlatformSlug(pathname);
  if (retired && retiredPlatforms.has(retired)) {
    return new NextResponse("This page has been permanently removed.", {
      status: 410,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
  const privateKeys = [...searchParams.keys()].filter((key) => searchParameters.has(key.toLowerCase()));

  let response = NextResponse.next();
  if (privateKeys.length && isAdSensePage(pathname)) {
    const canonicalRequest = request.nextUrl.clone();
    for (const key of privateKeys) canonicalRequest.searchParams.delete(key);
    response = NextResponse.redirect(canonicalRequest, 307);
    response.headers.set("Referrer-Policy", "no-referrer");
  }

  if (pathname === "/search" || privateKeys.length > 0) {
    response.headers.set("X-Robots-Tag", "noindex, follow");
    response.headers.set("Cache-Control", "private, no-store");
  }

  return response;
}

export const config = {
  matcher: ["/((?!api/|_next/|.*\\..*).*)"],
};
