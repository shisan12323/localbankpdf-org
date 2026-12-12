import { NextResponse, type NextRequest } from "next/server";

const LOCALE_SEGMENTS = new Set(["de", "fr", "es", "pl", "nl", "it", "sv", "nb", "da", "fi", "ja", "pt"]);

export function middleware(request: NextRequest) {
  const host = (request.headers.get("host") || request.nextUrl.hostname || "")
    .toLowerCase()
    .split(":")[0];

  const firstSeg = request.nextUrl.pathname.split("/").filter(Boolean)[0] || "";
  const siteLocale = LOCALE_SEGMENTS.has(firstSeg) ? firstSeg : "en";
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-site-locale", siteLocale);

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });
  response.headers.set("Content-Language", siteLocale);

  if (
    host.endsWith(".workers.dev") ||
    request.nextUrl.pathname.startsWith("/library") ||
    request.nextUrl.pathname.startsWith("/auth")
  ) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|icon\\.svg|og/.*).*)"],
};
