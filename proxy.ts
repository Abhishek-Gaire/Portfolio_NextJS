import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import {
  PORTFOLIO_URL,
  isMahraHost,
  isTypeshalaHost,
} from "./lib/site-urls";

function getEnvValue(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

type CookieOptions = {
  domain?: string;
  path?: string;
  maxAge?: number;
  expires?: Date;
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: "lax" | "strict" | "none";
};

type CookieToSet = {
  name: string;
  value: string;
  options?: CookieOptions;
};

export async function proxy(request: NextRequest) {
  const forwardedProto = request.headers.get("x-forwarded-proto");
  const isProd = process.env.NODE_ENV === "production";
  if (forwardedProto === "http" && isProd) {
    const url = request.nextUrl.clone();
    url.protocol = "https:";
    return NextResponse.redirect(url);
  }

  const { pathname } = request.nextUrl;

  // App Router paths are case-sensitive (the route folder is lowercase
  // `10mahra`), but the brand is written "10Mahra" — and hostnames, unlike
  // paths, are case-insensitive, so `10Mahra.…` *looks* like it should
  // work. Canonicalise the two known route spellings with a permanent
  // redirect instead of a case-sensitive 404. Scoped to these exact
  // routes so future case-sensitive download paths are untouched.
  const mahraRouteMatch = pathname.match(/^\/(10mahra)(\/privacy-policy)?$/i);
  if (mahraRouteMatch && pathname !== mahraRouteMatch[0].toLowerCase()) {
    const url = request.nextUrl.clone();
    url.pathname = mahraRouteMatch[0].toLowerCase();
    return NextResponse.redirect(url, 308);
  }

  const nonce = crypto.randomUUID();
  const nonceValue =
    typeof Buffer !== "undefined"
      ? Buffer.from(nonce).toString("base64")
      : btoa(nonce);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-nonce", nonceValue);

  const response = NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });

  const isDev = process.env.NODE_ENV !== "production";
  const scriptSrc = [
    "script-src 'self'",
    `'nonce-${nonceValue}'`,
    "'strict-dynamic'",
    "https://va.vercel-scripts.com",
    isDev ? "'unsafe-eval'" : null,
  ]
    .filter(Boolean)
    .join(" ");

  const csp = [
    "default-src 'self'",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "form-action 'self'",
    "img-src 'self' https: data: blob: https://*.supabase.co",
    "font-src 'self' data: https:",
    "style-src 'self' 'unsafe-inline' https:",
    scriptSrc,
    "connect-src 'self' https: wss: https://*.supabase.co wss://*.supabase.co",
    "upgrade-insecure-requests",
  ].join("; ");

  response.headers.set("Content-Security-Policy", csp);
  response.headers.set("x-nonce", nonceValue);

  // Split-domain hosting: typeshala.abhishekgaire.com.np serves the
  // Typeshala page at its root; everything else lives on the portfolio
  // domain. Localhost / preview deployments are unaffected.
  const host = request.headers.get("host") ?? "";

  // 10 Mahra split-domain hosting, same arrangement as Typeshala below
  // plus one extra public route: on 10mahra.abhishekgaire.com.np, `/` is
  // rewritten to the landing page (`/10mahra`) and `/privacy-policy` to
  // `/10mahra/privacy-policy`. This subdomain is also where download
  // paths will live, so — as with Typeshala — paths containing a `.`
  // (files) and `/api/` are not redirected to the portfolio. Every other
  // page route redirects to the same path on PORTFOLIO_URL.
  if (isMahraHost(host)) {
    const rewriteTo =
      pathname === "/"
        ? "/10mahra"
        : pathname === "/privacy-policy"
          ? "/10mahra/privacy-policy"
          : null;
    if (rewriteTo) {
      const url = request.nextUrl.clone();
      url.pathname = rewriteTo;
      const rewrite = NextResponse.rewrite(url, {
        request: {
          headers: requestHeaders,
        },
      });
      rewrite.headers.set("Content-Security-Policy", csp);
      rewrite.headers.set("x-nonce", nonceValue);
      return rewrite;
    }
    const isPageRoute =
      !pathname.startsWith("/10mahra") &&
      !pathname.startsWith("/api/") &&
      !pathname.startsWith("/_next/") &&
      !pathname.startsWith("/opengraph-image") &&
      !pathname.includes(".");
    if (isPageRoute) {
      const dest = new URL(
        `${request.nextUrl.pathname}${request.nextUrl.search}`,
        PORTFOLIO_URL,
      );
      return NextResponse.redirect(dest);
    }
  }

  // Typeshala split-domain hosting, same arrangement as 10 Mahra above:
  // on typeshala.abhishekgaire.com.np, `/` is rewritten to `/typeshala` and
  // `/privacy-policy` to `/typeshala/privacy-policy`. Every other page route
  // redirects to the same path on PORTFOLIO_URL.
  if (isTypeshalaHost(host)) {
    const rewriteTo =
      pathname === "/"
        ? "/typeshala"
        : pathname === "/privacy-policy"
          ? "/typeshala/privacy-policy"
          : null;
    if (rewriteTo) {
      const url = request.nextUrl.clone();
      url.pathname = rewriteTo;
      const rewrite = NextResponse.rewrite(url, {
        request: {
          headers: requestHeaders,
        },
      });
      rewrite.headers.set("Content-Security-Policy", csp);
      rewrite.headers.set("x-nonce", nonceValue);
      return rewrite;
    }
    const isPageRoute =
      !pathname.startsWith("/typeshala") &&
      !pathname.startsWith("/api/") &&
      !pathname.startsWith("/_next/") &&
      !pathname.startsWith("/opengraph-image") &&
      !pathname.includes(".");
    if (isPageRoute) {
      const dest = new URL(
        `${request.nextUrl.pathname}${request.nextUrl.search}`,
        PORTFOLIO_URL,
      );
      return NextResponse.redirect(dest);
    }
  }

  const requiresAuthCheck =
    pathname.startsWith("/admin") || pathname === "/login";
  if (!requiresAuthCheck) {
    return response;
  }

  const supabaseUrl = getEnvValue("NEXT_PUBLIC_SUPABASE_URL");
  const supabaseAnonKey = getEnvValue("NEXT_PUBLIC_SUPABASE_ANON_KEY");
  const supabase = createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll().map((cookie) => ({
          name: cookie.name,
          value: cookie.value,
        }));
      },
      setAll(cookiesToSet: CookieToSet[]) {
        cookiesToSet.forEach((cookie) => {
          response.cookies.set({
            name: cookie.name,
            value: cookie.value,
            ...cookie.options,
          });
        });
      },
    },
  });

  const { data, error } = await supabase.auth.getUser();
  const isAuthed = !error && Boolean(data.user);

  if (pathname.startsWith("/admin") && !isAuthed) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (pathname === "/login" && isAuthed) {
    return NextResponse.redirect(new URL("/admin", request.url));
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

export default proxy;
