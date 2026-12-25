import { headers } from "next/headers";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { BentoCard } from "@/components/primitives/BentoCard";
import { Button } from "@/components/primitives/Button";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import {
  PORTFOLIO_URL,
  TYPESHala_SITE_URL,
  isTypeshalaHost,
} from "@/lib/site-urls";
import { TYPESHALA_GITHUB_URL, TYPESHALA_NAME } from "@/lib/typeshala-content";

/**
 * Host-aware hrefs for links *within* the Typeshala site.
 *
 * On the typeshala subdomain the pages live at `/` and `/privacy-policy`
 * (proxy.ts rewrites both), so relative hrefs are correct and keep local
 * dev on a `typeshala.*` host working. On the portfolio domain the same
 * pages live under `/typeshala/...`, so a relative `/privacy-policy` would
 * 404 there — those links must be the absolute canonical subdomain URLs.
 * Same rule as MahraChrome, applied to Typeshala.
 */
async function typeshalaHrefs() {
  const host = (await headers()).get("host");
  const onTypeshala = isTypeshalaHost(host);
  return {
    homeHref: onTypeshala ? "/" : TYPESHala_SITE_URL,
    privacyHref: onTypeshala
      ? "/privacy-policy"
      : `${TYPESHala_SITE_URL}/privacy-policy`,
  };
}

/**
 * Minimal top bar for the standalone Typeshala pages (the portfolio
 * Header is hidden here). Rendered from app/typeshala/layout.tsx so the
 * landing page and the privacy policy share it.
 */
export async function TypeshalaTopNav() {
  const { homeHref, privacyHref } = await typeshalaHrefs();

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[rgba(10,10,12,0.72)] backdrop-blur-[14px] pt-[env(safe-area-inset-top,0px)]">
      <div className="mx-auto flex w-full max-w-shell items-center justify-between gap-4 px-6 py-4">
        <a href={homeHref} className="flex min-w-0 items-center gap-2">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-control border border-accent-line bg-accent-soft font-mono text-sm font-semibold text-accent">
            T
          </span>
          <strong className="truncate text-base font-semibold text-hi">
            {TYPESHALA_NAME}
          </strong>
        </a>

        <nav aria-label="Typeshala" className="flex shrink-0 items-center gap-2">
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

type TypeshalaFooterProps = {
  issuesUrl?: string;
};

/**
 * "Go to Portfolio" section + slim footer for the standalone Typeshala
 * pages. Rendered from app/typeshala/layout.tsx because the portfolio
 * Footer is hidden here (see AppShell).
 */
export async function TypeshalaFooter({
  issuesUrl = `${TYPESHALA_GITHUB_URL}/issues`,
}: TypeshalaFooterProps) {
  const year = new Date().getFullYear();
  const { homeHref, privacyHref } = await typeshalaHrefs();

  return (
    <div className="mx-auto max-w-shell px-6 pb-16">
      <BentoCard className="mb-10 rounded-hero p-7 sm:p-10">
        <div className="flex flex-col items-center text-center">
          <Eyebrow className="mb-3">Built by Abhishek Gaire</Eyebrow>

          <h2 className="mb-3 text-title font-bold text-hi">
            Want to see more of my work?
          </h2>

          <p className="mb-7 max-w-140 text-base text-mid">
            Explore my portfolio for more projects, blog posts, and ways to get
            in touch.
          </p>

          <Button as="a" href={PORTFOLIO_URL} variant="primary">
            <span>Go to Portfolio</span>
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </BentoCard>

      <footer className="flex flex-col items-center justify-between gap-4 border-t border-line pt-8 text-sm text-low sm:flex-row">
        <p>
          &copy; {year} Abhishek Gaire. {TYPESHALA_NAME} is free and open source.
        </p>
        <div className="flex items-center gap-6">
          <a
            href={homeHref}
            className="transition-colors duration-200 hover:text-hi"
          >
            {TYPESHALA_NAME}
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
          <a
            href={issuesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-hi"
          >
            Report an issue
          </a>
        </div>
      </footer>
    </div>
  );
}
