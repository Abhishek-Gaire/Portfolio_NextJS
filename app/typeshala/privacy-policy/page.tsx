import type { Metadata } from "next";
import { headers } from "next/headers";

import { Eyebrow } from "@/components/primitives/Eyebrow";
import { Reveal } from "@/components/primitives/Reveal";
import { CONTACT_EMAIL, TYPESHala_SITE_URL } from "@/lib/site-urls";
import {
  TYPESHALA_AUTHOR,
  TYPESHALA_AUTHOR_URL,
  TYPESHALA_DEVANAGARI,
  TYPESHALA_NAME,
  TYPESHALA_PRIVACY_LAST_UPDATED,
  TYPESHALA_PRIVACY_LAST_UPDATED_LABEL,
  TYPESHALA_PRIVACY_SECTIONS,
} from "@/lib/typeshala-content";

const PRIVACY_PATH = "/privacy-policy";
const PRIVACY_TITLE = `Privacy Policy — ${TYPESHALA_NAME}`;
const PRIVACY_DESCRIPTION =
  "Typeshala collects nothing: no accounts, no analytics, no advertising, no crash reporting and no tracking. Your typing progress and settings stay on your device.";

/**
 * Canonical home of the policy is the Typeshala subdomain
 * (typeshala.abhishekgaire.com.np/privacy-policy), rewritten to this route
 * by proxy.ts — the same arrangement as the 10 Mahra privacy policy.
 * `title.absolute` keeps the root-layout template from appending
 * "| Abhishek Gaire Portfolio" to this standalone page.
 */
export const metadata: Metadata = {
  metadataBase: new URL(TYPESHala_SITE_URL),
  title: {
    absolute: PRIVACY_TITLE,
  },
  description: PRIVACY_DESCRIPTION,
  applicationName: TYPESHALA_NAME,
  authors: [{ name: TYPESHALA_AUTHOR, url: TYPESHALA_AUTHOR_URL }],
  alternates: {
    canonical: PRIVACY_PATH,
  },
  openGraph: {
    type: "website",
    url: PRIVACY_PATH,
    siteName: TYPESHALA_NAME,
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    locale: "en_US",
    images: [
      {
        url: "/typeshala/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${TYPESHALA_NAME} — privacy policy`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: PRIVACY_TITLE,
    description: PRIVACY_DESCRIPTION,
    images: ["/typeshala/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function TypeshalaPrivacyPolicyPage() {
  // proxy.ts stamps x-nonce on the subdomain rewrite response and re-sets
  // the CSP on it, so this script tag can execute. Do not drop the attribute.
  const nonce = (await headers()).get("x-nonce") ?? "";

  const webPageJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: PRIVACY_TITLE,
    url: `${TYPESHala_SITE_URL}${PRIVACY_PATH}`,
    description: PRIVACY_DESCRIPTION,
    inLanguage: "en",
    dateModified: TYPESHALA_PRIVACY_LAST_UPDATED,
    isPartOf: {
      "@type": "WebSite",
      name: TYPESHALA_NAME,
      url: TYPESHala_SITE_URL,
    },
    about: {
      "@type": "SoftwareApplication",
      name: TYPESHALA_NAME,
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
            <Eyebrow>{TYPESHALA_NAME} · Privacy Policy</Eyebrow>
            <h1 className="mt-4 max-w-170 bg-linear-to-r from-white to-[#9b9b9b] bg-clip-text text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-5xl">
              Privacy Policy — {TYPESHALA_NAME}
            </h1>
            <p className="mt-4 font-mono text-xs text-low">
              App: {TYPESHALA_NAME} (<span lang="ne">{TYPESHALA_DEVANAGARI}</span>)
              <br />
              Last updated: {TYPESHALA_PRIVACY_LAST_UPDATED_LABEL}
            </p>
          </Reveal>

          <Reveal delay={80}>
            <div className="mt-8 space-y-4 text-base leading-relaxed text-mid">
              <p>
                {TYPESHALA_NAME} is a free, open-source typing tutor for
                Nepali and English. It does not require an account and it does
                not send your data to us.
              </p>
            </div>
          </Reveal>

          {TYPESHALA_PRIVACY_SECTIONS.map((section, index) => (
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

                {section.id === "contact" ? (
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
