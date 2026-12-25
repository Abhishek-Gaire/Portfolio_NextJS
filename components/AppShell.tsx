"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from '@vercel/analytics/next';

import Header from "./Header";
import Footer from "./Footer";
import ToastContainerClient from "./ToastContainerClient";

type AppShellProps = {
  children: ReactNode;
  /** True when served from typeshala.abhishekgaire.com.np (computed server-side in root layout). */
  isTypeshalaHost?: boolean;
  /** True when served from 10mahra.abhishekgaire.com.np (computed server-side in root layout). */
  isMahraHost?: boolean;
};

export default function AppShell({ children, isTypeshalaHost = false, isMahraHost = false }: AppShellProps) {
  const pathname = usePathname();
  const isAuthRoute = pathname === "/login" || pathname.startsWith("/admin");
  const isStandaloneRoute =
    pathname === "/typeshala" ||
    pathname.startsWith("/typeshala/") ||
    pathname === "/10mahra" ||
    pathname.startsWith("/10mahra/");
  // On the product subdomains, proxy.ts rewrites the visible path to the
  // product route, but usePathname() still reports the *visible*
  // (pre-rewrite) pathname — verified: on 10mahra.* /privacy-policy it
  // returns "/privacy-policy", not "/10mahra/privacy-policy", so neither
  // isStandaloneRoute nor a "/"-only check hides the portfolio chrome
  // there (it rendered above MahraTopNav: two stacked navs). Typeshala has
  // the same rewritten privacy-policy route on its subdomain.
  const isProductSubdomainRoute =
    (isTypeshalaHost && (pathname === "/" || pathname === "/privacy-policy")) ||
    (isMahraHost && (pathname === "/" || pathname === "/privacy-policy"));
  const hideChrome =
    isAuthRoute || isStandaloneRoute || isProductSubdomainRoute;

  return (
    <>
      <ToastContainerClient />
      {!hideChrome && <Header />}
      <div className="flex-1">{children}</div>
      {!hideChrome && <Footer />}
      <SpeedInsights />
      <Analytics />

    </>
  );
}
