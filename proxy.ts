import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const acceptHeader = request.headers.get("accept") || "";
  const isMarkdown = acceptHeader.includes("text/markdown");
  const pathname = request.nextUrl.pathname;

  // Bypass API routes, static assets, next build internals, and requests initiated by our markdown api
  if (
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.includes(".") ||
    request.headers.get("x-markdown-request") === "true"
  ) {
    return NextResponse.next();
  }

  if (isMarkdown) {
    // Rewrite the request internally to the markdown API endpoint
    const url = request.nextUrl.clone();
    url.pathname = "/api/markdown";
    url.searchParams.set("path", pathname + request.nextUrl.search);
    return NextResponse.rewrite(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
