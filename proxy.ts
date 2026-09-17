import { NextResponse, type NextRequest } from "next/server";
import { CANONICAL_HOST, needsCanonicalHost } from "@/lib/canonical-host";

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const isAsset = /\.[^/]+$/.test(url.pathname);

  const needsHost = needsCanonicalHost(url.hostname, url.protocol);
  const needsSlashCleanup = url.pathname.length > 1 && url.pathname.endsWith("/") && !isAsset;

  if (needsHost || needsSlashCleanup) {
    // Only rewrite the host when that is what is wrong. A trailing-slash
    // cleanup on a preview deployment has to stay on the preview.
    if (needsHost) {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
    }
    if (needsSlashCleanup) url.pathname = url.pathname.replace(/\/+$/, "");
    return NextResponse.redirect(url, 301);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
