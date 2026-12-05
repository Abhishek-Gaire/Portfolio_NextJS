import type { MetadataRoute } from "next";
import { headers } from "next/headers";

import {
  PORTFOLIO_URL,
  TEN_MAHRA_SITE_URL,
  TYPESHala_SITE_URL,
  isMahraHost,
  isTypeshalaHost,
} from "@/lib/site-urls";

/**
 * One app serves all three hosts, so this file answers for whichever one
 * asked. `metadataBase` and the sitemap pointer in app/typeshala/layout.tsx
 * (and app/10mahra/layout.tsx) are already subdomain-aware; a robots.txt
 * that pointed at the portfolio's sitemap while a product subdomain served
 * it would tell a crawler the two were one site.
 */
async function currentHostKind(): Promise<"portfolio" | "typeshala" | "mahra"> {
  const host = (await headers()).get("host");
  if (isTypeshalaHost(host)) return "typeshala";
  if (isMahraHost(host)) return "mahra";
  return "portfolio";
}

/**
 * AI crawlers are listed explicitly, one group per class.
 *
 * A bare `User-agent: *` / `Allow: /` already covers all of them — they honour
 * robots.txt like anything else — so these rules are documentation, not
 * permission. They earn their place for two reasons. First, the two classes
 * behave differently and only one of them is what gets an app cited: the search
 * indexers (OAI-SearchBot, PerplexityBot, Claude-User, Google-Extended) decide
 * whether the app shows up in an answer, while the training crawlers (GPTBot,
 * CCBot, ClaudeBot) only decide whether the text ends up in a model. Second, a
 * future block aimed at training crawlers is then a two-line edit that cannot
 * accidentally take the indexers down with it.
 *
 * The explicit `Allow: /` also matters because several of these bots treat a
 * missing directive group as a full disallow rather than falling through to
 * the `*` group — being explicit removes the ambiguity.
 */
const AI_CRAWLER_GROUPS: string[][] = [
  // Search indexers — these are the ones that surface the app in an answer.
  ["OAI-SearchBot", "ChatGPT-User"],
  ["PerplexityBot", "Perplexity-User"],
  ["Claude-User", "Claude-SearchBot"],
  ["Google-Extended"],
  // Training crawlers — opt in only if you want the source in the training set.
  ["GPTBot", "CCBot", "ClaudeBot"],
];

// Every blog filter/sort/page combination is a distinct URL, and tags are
// multi-select, so the space is effectively unbounded. Crawlers must not
// walk it. Named groups below do NOT inherit from `*`, so the same list is
// repeated in each.
const PORTFOLIO_DISALLOW = ["/admin", "/admin/*", "/login", "/api/", "/blogs?"];

export default async function robots(): Promise<MetadataRoute.Robots> {
  const hostKind = await currentHostKind();
  const siteUrl =
    hostKind === "typeshala"
      ? TYPESHala_SITE_URL
      : hostKind === "mahra"
        ? TEN_MAHRA_SITE_URL
        : PORTFOLIO_URL;
  // The product subdomains have no admin, login or API surface of their
  // own (proxy.ts redirects those routes to the portfolio), so the
  // portfolio disallow list applies only on the portfolio host.
  const onProductSubdomain = hostKind !== "portfolio";

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: onProductSubdomain ? [] : PORTFOLIO_DISALLOW,
      },
      ...AI_CRAWLER_GROUPS.map((group) => ({
        userAgent: group,
        allow: "/",
        disallow: onProductSubdomain ? [] : PORTFOLIO_DISALLOW,
      })),
      // Crawlers that were hitting /blogs filter URLs ~20k times a day.
      {
        userAgent: ["Amazonbot", "Baiduspider", "Bytespider"],
        disallow: "/",
      },
      // Meta's training/indexing crawler. Unlike facebookexternalhit (which
      // generates link previews) and meta-externalfetcher (user-triggered
      // fetches), blocking this one does not cost us social previews. It has
      // been hammering /blogs roughly every 2s. Named groups do not inherit
      // from `*`, so this needs its own explicit disallow. The Vercel firewall
      // rule is the enforcement, since this crawler can ignore robots.txt.
      {
        userAgent: ["meta-externalagent", "meta-webindexer"],
        disallow: "/",
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  };
}