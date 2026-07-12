import { NextResponse, type NextRequest } from "next/server";

const CANONICAL_HOST = "www.jeselcura.me";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const isAsset = /\.[^/]+$/.test(url.pathname);
  const isLocalhost = url.hostname === "127.0.0.1" || url.hostname === "localhost";
  const needsHost = !isLocalhost && (url.hostname !== CANONICAL_HOST || url.protocol !== "https:");
  const needsSlashCleanup = url.pathname.length > 1 && url.pathname.endsWith("/") && !isAsset;

  if (needsHost || needsSlashCleanup) {
    url.protocol = "https:";
    url.hostname = CANONICAL_HOST;
    if (needsSlashCleanup) url.pathname = url.pathname.replace(/\/+$/, "");
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
