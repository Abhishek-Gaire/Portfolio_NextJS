import { headers } from "next/headers";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { BentoCard } from "@/components/primitives/BentoCard";
import { Button } from "@/components/primitives/Button";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import {
  PORTFOLIO_URL,
  TEN_MAHRA_SITE_URL,
  isMahraHost,
} from "@/lib/site-urls";
import { MAHRA_NAME } from "@/lib/mahra-content";

/**
 * Host-aware hrefs for links *within* the 10 Mahra site.
 *
 * On the 10mahra subdomain the pages live at `/` and `/privacy-policy`
 * (proxy.ts rewrites both), so relative hrefs are correct and keep local
 * dev on a `10mahra.*` host working. On the portfolio domain the same
 * pages live under `/10mahra/...`, so a relative `/privacy-policy` would
 * 404 there — those links must be the absolute canonical subdomain URLs.
 * This is the same rule TypeshalaChrome applies to its Portfolio links,
 * applied in the other direction.
 */
async function mahraHrefs() {
  const host = (await headers()).get("host");
  const onMahra = isMahraHost(host);
  return {
    homeHref: onMahra ? "/" : TEN_MAHRA_SITE_URL,
    privacyHref: onMahra
      ? "/privacy-policy"
      : `${TEN_MAHRA_SITE_URL}/privacy-policy`,
  };
}

/**
 * Minimal top bar for the standalone 10 Mahra pages (the portfolio Header
 * is hidden here — see AppShell). Rendered from app/10mahra/layout.tsx so
 * the landing page and the privacy policy share it.
 */
export async function MahraTopNav() {
  const { homeHref, privacyHref } = await mahraHrefs();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[rgba(10,10,12,0.72)] backdrop-blur-[14px] pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex w-full max-w-shell items-center justify-between gap-4 px-6 py-4">
        <a href={homeHref} className="flex min-w-0 items-center gap-2.5">
          {/* The app icon itself (assets/icons/web/favicon.svg), not a text
              monogram — it is already rounded in the artwork. */}
          <Image
            src="/10mahra/icon.svg"
            alt=""
            aria-hidden
            width={38}
            height={38}
            unoptimized
            className="h-9.5 w-9.5 shrink-0 rounded-control"
          />
          <strong className="truncate text-[15px] font-semibold text-hi">
            {MAHRA_NAME}
          </strong>
        </a>

        <nav aria-label="10 Mahra" className="flex shrink-0 items-center gap-2.5">
          <Button as="a" href={privacyHref} className="shrink-0">
            <span>Privacy Policy</span>
          </Button>
          <Button as="a" href={PORTFOLIO_URL} className="shrink-0">
            <ArrowLeft className="h-4 w-4" />
            <span className="hidden sm:inline">Back to Portfolio</span>
            <span className="sm:hidden">Portfolio</span>
          </Button>
        </nav>
      </div>
    </header>
  );
}

/**
 * "Go to Portfolio" section + slim footer for the standalone 10 Mahra
 * pages. Rendered from app/10mahra/layout.tsx because the portfolio
 * Footer is hidden here (see AppShell).
 */
export async function MahraFooter() {
  const year = new Date().getFullYear();
  const { homeHref, privacyHref } = await mahraHrefs();

  return (
    <div className="mx-auto max-w-shell px-6 pb-16">
      <BentoCard className="mb-10 rounded-hero p-7 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Eyebrow className="mb-3">Built by Abhishek Gaire</Eyebrow>

          <h2 className="mb-3 text-title font-bold text-hi">
            Want to see more of my work?
          </h2>

          <p className="mb-7 max-w-measure text-mid text-lede">
            Explore my portfolio for more projects, blog posts, and ways to get
            in touch.
          </p>

          <Button as="a" href={PORTFOLIO_URL} variant="primary">
            <span>Go to Portfolio</span>
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </BentoCard>

      <footer className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-[13px] text-low sm:flex-row">
        <p>
          &copy; {year} Abhishek Gaire. {MAHRA_NAME} collects no data.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={homeHref}
            className="transition-colors duration-200 hover:text-hi"
          >
            {MAHRA_NAME}
          </a>
          <a
            href={privacyHref}
            className="transition-colors duration-200 hover:text-hi"
          >
            Privacy Policy
          </a>
          <a
            href={PORTFOLIO_URL}
            className="transition-colors duration-200 hover:text-hi"
          >
            Portfolio
          </a>
        </div>
      </footer>
    </div>
  );
}
