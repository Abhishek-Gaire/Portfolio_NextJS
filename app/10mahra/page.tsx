import { headers } from "next/headers";

import { MAHRA_FAQ } from "@/lib/mahra-content";
import { getMahraPageData } from "./_lib/release";
import MahraPageClient from "./MahraPageClient";

/**
 * Landing page for the 10 Mahra subdomain (served at `/` there via the
 * proxy rewrite; also reachable at `/10mahra` on the portfolio domain).
 *
 * Same fetching shape as app/typeshala/page.tsx: the latest GitHub release
 * (and the previous ones) are fetched server-side in ./_lib/release.ts —
 * cached for 300s, GitHub-token aware, rate-limit aware — and handed to the
 * client page as props. The client renders the download cards from the
 * release assets, so publishing a new tag is the only step needed to update
 * this page's downloads; no URL is ever hardcoded here.
 *
 * When GitHub cannot be reached, or no release exists, the client shows
 * the dedicated fallback cards instead of claiming there is nothing to
 * download — see MahraPageClient.tsx.
 */
export default async function MahraPage() {
  const data = await getMahraPageData();
  const nonce = (await headers()).get("x-nonce") ?? "";

  // Built from the same array the visible FAQ section renders, so the schema
  // can never describe an answer that is not on the page.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: MAHRA_FAQ.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <MahraPageClient data={data} />
    </>
  );
}
