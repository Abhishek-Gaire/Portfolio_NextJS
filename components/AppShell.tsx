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
  // On the typeshala/10mahra subdomains, "/" is rewritten to the product
  // route but the visible pathname stays "/", so hide the portfolio
  // chrome there too. (10 Mahra's /privacy-policy rewrite keeps its
  // visible pathname, and the /10mahra/privacy-policy route itself is
  // already covered by isStandaloneRoute.)
  const isProductSubdomainRoot =
    (isTypeshalaHost || isMahraHost) && pathname === "/";
  const hideChrome = isAuthRoute || isStandaloneRoute || isProductSubdomainRoot;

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
