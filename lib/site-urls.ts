// Central place for cross-site URLs.
//
// In production the portfolio lives at https://abhishekgaire.com.np, the
// Typeshala page lives at https://typeshala.abhishekgaire.com.np and the
// 10 Mahra page lives at https://10mahra.abhishekgaire.com.np. Links
// between the sites MUST be absolute — a relative link like "/" would
// stay on the current subdomain and never reach the other site.
//
// Override with env vars if the domains ever change:
//   NEXT_PUBLIC_PORTFOLIO_URL=https://abhishekgaire.com.np
//   NEXT_PUBLIC_TYPESHala_SITE_URL=https://typeshala.abhishekgaire.com.np
//   NEXT_PUBLIC_10MAHRA_SITE_URL=https://10mahra.abhishekgaire.com.np
//
// NOTE: this file is imported by proxy.ts (edge runtime), so keep it free
// of Node-only APIs — plain string operations only.

const stripTrailingSlash = (url: string): string => url.replace(/\/+$/, "");

export const PORTFOLIO_URL: string = stripTrailingSlash(
  process.env.NEXT_PUBLIC_PORTFOLIO_URL ||
    process.env.NEXT_PUBLIC_SITE_URL ||
    "https://abhishekgaire.com.np",
);

export const TYPESHala_SITE_URL: string = stripTrailingSlash(
  process.env.NEXT_PUBLIC_TYPESHala_SITE_URL ||
    "https://typeshala.abhishekgaire.com.np",
);

/** Canonical origin of the 10 Mahra site (landing + downloads + privacy). */
export const TEN_MAHRA_SITE_URL: string = stripTrailingSlash(
  process.env.NEXT_PUBLIC_10MAHRA_SITE_URL ||
    "https://10mahra.abhishekgaire.com.np",
);

/** True when the request is served from the typeshala subdomain. */
export function isTypeshalaHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const hostname = host.split(":")[0].toLowerCase();
  return (
    hostname === "typeshala.abhishekgaire.com.np" ||
    hostname.startsWith("typeshala.")
  );
}

/**
 * True when the request is served from the 10 Mahra subdomain
 * (10mahra.abhishekgaire.com.np). Hostnames are case-insensitive, so
 * `10Mahra.abhishekgaire.com.np` and the lowercase canonical form are the
 * same host; `startsWith("10mahra.")` also covers local dev hosts such as
 * `10mahra.localhost`, mirroring `isTypeshalaHost`.
 */
export function isMahraHost(host: string | null | undefined): boolean {
  if (!host) return false;
  const hostname = host.split(":")[0].toLowerCase();
  return (
    hostname === "10mahra.abhishekgaire.com.np" ||
    hostname.startsWith("10mahra.")
  );
}

/**
 * The one place the contact address is written down.
 *
 * It used to be a literal duplicated across the home contact card and the
 * contact page, which is exactly the arrangement that lets the two drift
 * apart. Anything that renders a mailto or displays the address imports this.
 */
export const CONTACT_EMAIL: string = "abhishekgaire@protonmail.com";
