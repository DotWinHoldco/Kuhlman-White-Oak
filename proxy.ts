import { NextResponse, type NextRequest } from "next/server";
import { resolveSite } from "@/lib/sites";
import { updateSession } from "@/lib/supabase/middleware";

const HAS_EXTENSION = /\.[a-z0-9]+$/i;

/**
 * One app, two domains. Resolve the request host to a site and rewrite the path
 * to the matching route tree (/white-oak or /kuhlman) — hidden from the URL.
 * Also refreshes the Supabase auth session cookie.
 */
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const isInternal =
    pathname.startsWith("/api") ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/Logos") ||
    pathname === "/favicon.ico" ||
    HAS_EXTENSION.test(pathname);

  const alreadyScoped = pathname.startsWith("/white-oak") || pathname.startsWith("/kuhlman");
  const site = resolveSite(req.headers.get("host"));

  let res: NextResponse;
  if (!isInternal && !alreadyScoped) {
    const url = req.nextUrl.clone();
    url.pathname = `/${site}${pathname === "/" ? "" : pathname}`;
    res = NextResponse.rewrite(url);
  } else {
    res = NextResponse.next();
  }

  await updateSession(req, res);
  return res;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|Logos/).*)"],
};
