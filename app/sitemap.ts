import type { MetadataRoute } from "next";
import { headers } from "next/headers";

import {
  PORTFOLIO_URL,
  TEN_MAHRA_SITE_URL,
  TYPESHala_SITE_URL,
  isMahraHost,
  isTypeshalaHost,
} from "@/lib/site-urls";
import { MAHRA_PRIVACY_LAST_UPDATED } from "@/lib/mahra-content";
import { TYPESHALA_PRIVACY_LAST_UPDATED } from "@/lib/typeshala-content";
import { getSupabaseServerClient } from "../lib/supabase/server";

/**
 * Three sitemaps out of one route handler, because proxy.ts serves this app
 * on the portfolio domain and both product subdomains.
 *
 * The portfolio sitemap lists the portfolio's pages plus each product page
 * at its own canonical subdomain URL — the `/typeshala` (and `/10mahra`)
 * routes here are the same pages, but the copies people share, and the ones
 * with the keyword in the domain, are the subdomains. Each product sitemap
 * lists only its own pages: the subdomains redirect every other route to
 * the portfolio, so listing anything else would be a sitemap of 301s.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const host = (await headers()).get("host");
  const now = new Date();

  if (isTypeshalaHost(host)) {
    return [
      {
        url: TYPESHala_SITE_URL,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        // The policy's own "Last updated" date, not `now`: this page changes
        // only when the policy changes, and stamping it weekly would claim
        // otherwise.
        url: `${TYPESHala_SITE_URL}/privacy-policy`,
        lastModified: new Date(TYPESHALA_PRIVACY_LAST_UPDATED),
        changeFrequency: "yearly",
        priority: 0.5,
      },
    ];
  }

  if (isMahraHost(host)) {
    return [
      {
        url: TEN_MAHRA_SITE_URL,
        lastModified: now,
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        // The policy's own "Last updated" date, not `now`: this page changes
        // only when the policy changes, and stamping it weekly would claim
        // otherwise.
        url: `${TEN_MAHRA_SITE_URL}/privacy-policy`,
        lastModified: new Date(MAHRA_PRIVACY_LAST_UPDATED),
        changeFrequency: "yearly",
        priority: 0.5,
      },
    ];
  }

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: PORTFOLIO_URL,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${PORTFOLIO_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${PORTFOLIO_URL}/projects`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${PORTFOLIO_URL}/blogs`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${PORTFOLIO_URL}/contact`,
      lastModified: now,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      // The canonical home of the product page. Not `${PORTFOLIO_URL}/typeshala`
      // — that URL is only reachable by rewriting the subdomain root, and
      // proxy.ts 302s every other subdomain path back here, so it is not a place
      // a visitor can be sent or a crawler should be sent.
      url: TYPESHala_SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // Canonical home of the 10 Mahra landing page, for the same reason as
      // the Typeshala entry above — not `${PORTFOLIO_URL}/10mahra`.
      url: TEN_MAHRA_SITE_URL,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      // Canonical home of the 10 Mahra privacy policy. App stores and
      // reviewers follow this URL, so it belongs in a sitemap a crawler
      // (or a reviewer) signing-posted from the portfolio can find.
      url: `${TEN_MAHRA_SITE_URL}/privacy-policy`,
      lastModified: new Date(MAHRA_PRIVACY_LAST_UPDATED),
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      // Canonical home of the Typeshala privacy policy, same reason as the
      // 10 Mahra policy above.
      url: `${TYPESHala_SITE_URL}/privacy-policy`,
      lastModified: new Date(TYPESHALA_PRIVACY_LAST_UPDATED),
      changeFrequency: "yearly",
      priority: 0.5,
    },
  ];

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const supabase = getSupabaseServerClient();
    const { data: posts } = await supabase
      .from("Blogs")
      .select("slug, id, updated_at, created_at")
      .eq("publish", true);

    blogRoutes = (posts ?? []).map((post) => ({
      url: `${PORTFOLIO_URL}/blogs/${post.slug ?? post.id}`,
      lastModified: new Date(post.updated_at ?? post.created_at),
      changeFrequency: "monthly",
      priority: 0.7,
    }));
  } catch {
    console.error("[sitemap] Failed to fetch blog posts");
  }

  return [...staticRoutes, ...blogRoutes];
}