import type { Metadata } from "next";
import { headers } from "next/headers";

import { Eyebrow } from "@/components/primitives/Eyebrow";
import { Reveal } from "@/components/primitives/Reveal";
import { CONTACT_EMAIL, TEN_MAHRA_SITE_URL } from "@/lib/site-urls";
import {
  MAHRA_AUTHOR,
  MAHRA_AUTHOR_URL,
  MAHRA_DEVANAGARI,
  MAHRA_NAME,
  MAHRA_PACKAGE_ID,
  MAHRA_PRIVACY_LAST_UPDATED,
  MAHRA_PRIVACY_LAST_UPDATED_LABEL,
  MAHRA_PRIVACY_SECTIONS,
} from "@/lib/mahra-content";

const PRIVACY_PATH = "/privacy-policy";
const PRIVACY_TITLE = `Privacy Policy — ${MAHRA_NAME}`;
const PRIVACY_DESCRIPTION =
  "10 Mahra collects nothing: no accounts, no analytics, no advertising, no crash reporting and no tracking. Read what stays on your device and why each permission is used.";

/**
 * Canonical home of the policy is the 10 Mahra subdomain
 * (10mahra.abhishekgaire.com.np/privacy-policy), rewritten to this route
 * by proxy.ts — the same arrangement as the Typeshala landing page.
 * `title.absolute` keeps the portfolio root-layout template from
 * appending "| Abhishek Gaire Portfolio" to this standalone page.
 */
export const metadata: Metadata = {
  metadataBase: new URL(TEN_MAHRA_SITE_URL),
  title: {
    absolute: PRIVACY_TITLE,
  },
  description: PRIVACY_DESCRIPTION,
  applicationName: MAHRA_NAME,
  authors: [{ name: MAHRA_AUTHOR, url: MAHRA_AUTHOR_URL }],
  alternates: {
    canonical: PRIVACY_PATH,
  },
  openGraph: {
    type: "website",
    url: PRIVACY_PATH,
    siteName: MAHRA_NAME,
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/10mahra/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${MAHRA_NAME} — privacy policy`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    images: ["/10mahra/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/**
 * Ported from ~/Desktop/NepaliCardGame/PRIVACY_POLICY.md (see
 * lib/mahra-content.ts for the claim-by-claim source note). The source's
 * `[your email]` placeholder is rendered as CONTACT_EMAIL — update the
 * markdown to match if a different address is wanted.
 */
export default async function MahraPrivacyPolicyPage() {
  // proxy.ts stamps x-nonce on the subdomain rewrite response and re-sets
  // the CSP on it, so this script tag can execute. Do not drop the attribute.
  const nonce = (await headers()).get("x-nonce") ?? "";

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: PRIVACY_TITLE,
    url: `${TEN_MAHRA_SITE_URL}${PRIVACY_PATH}`,
    description: PRIVACY_DESCRIPTION,
    inLanguage: "en",
    dateModified: MAHRA_PRIVACY_LAST_UPDATED,
    isPartOf: {
      "@type": "WebSite",
      name: MAHRA_NAME,
      url: TEN_MAHRA_SITE_URL,
    },
    about: {
      "@type": "MobileApplication",
      name: MAHRA_NAME,
      identifier: MAHRA_PACKAGE_ID,
    },
  };

  return (
    <div className="min-h-screen text-hi">
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(webPageJsonLd),
        }}
      />

      <main className="mx-auto max-w-shell px-6 py-16">
        <article className="max-w-3xl">
          <Reveal>
            <Eyebrow>{MAHRA_NAME} · Privacy Policy</Eyebrow>
            <h1 className="mt-4 max-w-[680px] bg-linear-to-r from-white to-[#9b9b9b] bg-clip-text text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-5xl">
              Privacy Policy — {MAHRA_NAME}
            </h1>
            <p className="mt-4 font-mono text-xs text-low">
              App: {MAHRA_NAME} (<span lang="ne">{MAHRA_DEVANAGARI}</span>) ·{" "}
              <code>{MAHRA_PACKAGE_ID}</code>
              <br />
              Last updated: {MAHRA_PRIVACY_LAST_UPDATED_LABEL}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-mid">
              <p>
                {MAHRA_NAME} is a Nepali card game played with friends on the
                same Wi-Fi network. It does not require an account and it does
                not send your data to us.
              </p>
            </div>
          </Reveal>

          {MAHRA_PRIVACY_SECTIONS.map((section, index) => (
            <Reveal key={section.id} delay={Math.min(index * 40, 200)}>
              <section
                id={section.id}
                aria-labelledby={`${section.id}-heading`}
                className="mt-12"
              >
                <h2
                  id={`${section.id}-heading`}
                  className="text-2xl font-semibold text-hi"
                >
                  {section.heading}
                </h2>

                {"table" in section ? (
                  <div className="mt-5 overflow-x-auto rounded-card border border-line">
                    <table className="w-full min-w-130 border-collapse text-left text-sm leading-relaxed">
                      <thead>
                        <tr className="border-b border-line bg-surface-2">
                          <th
                            scope="col"
                            className="px-4 py-3 font-mono text-xs font-semibold tracking-widest text-low uppercase"
                          >
                            Permission
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3 font-mono text-xs font-semibold tracking-widest text-low uppercase"
                          >
                            Why
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {section.table.map((row) => (
                          <tr
                            key={row.permission}
                            className="border-b border-line last:border-b-0"
                          >
                            <th
                              scope="row"
                              className="px-4 py-3 align-top font-semibold text-hi"
                            >
                              {row.permission}
                            </th>
                            <td className="px-4 py-3 align-top text-mid">
                              {row.why}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : section.id === "contact" ? (
                  <p className="mt-4 text-base leading-relaxed text-mid">
                    Questions about this policy:{" "}
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="text-accent underline decoration-accent-line underline-offset-3 transition-colors duration-200 hover:text-accent/80"
                    >
                      {CONTACT_EMAIL}
                    </a>
                  </p>
                ) : (
                  <>
                    {/*
                      The device-storage section reads: intro sentence, list,
                      then "These files stay on your device…". The list sits
                      between paragraph 0 and the rest, matching the source.
                    */}
                    {section.paragraphs.map((paragraph, paragraphIndex) => (
                      <div key={paragraph}>
                        <p className="mt-4 text-base leading-relaxed text-mid">
                          {paragraph}
                        </p>
                        {section.list && paragraphIndex === 0 ? (
                          <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-mid marker:text-accent">
                            {section.list.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        ) : null}
                      </div>
                    ))}
                  </>
                )}
              </section>
            </Reveal>
          ))}
        </article>
      </main>
    </div>
  );
}
