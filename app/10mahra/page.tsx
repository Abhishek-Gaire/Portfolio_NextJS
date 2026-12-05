import { headers } from "next/headers";
import { ShieldOff, Wifi, Users, Download } from "lucide-react";

import { BentoCard } from "@/components/primitives/BentoCard";
import { Button } from "@/components/primitives/Button";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { MonoTag } from "@/components/primitives/MonoTag";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHead } from "@/components/primitives/SectionHead";
import { TEN_MAHRA_SITE_URL, isMahraHost } from "@/lib/site-urls";
import {
  MAHRA_DEVANAGARI,
  MAHRA_INTRO,
  MAHRA_NAME,
  MAHRA_PACKAGE_ID,
} from "@/lib/mahra-content";

/**
 * Landing page for the 10 Mahra subdomain (served at `/` there via the
 * proxy rewrite; also reachable at `/10mahra` on the portfolio domain).
 *
 * This is deliberately a placeholder for downloads: no build is published
 * yet, so there is no download URL to render. When one exists, add the
 * path to lib/mahra-content.ts and render it from the Download section
 * below — this subdomain root is where download paths live, alongside
 * `/privacy-policy`.
 */
export default async function MahraPage() {
  // Same host-aware href rule as MahraChrome: relative on the subdomain,
  // absolute canonical URL on the portfolio domain.
  const host = (await headers()).get("host");
  const privacyHref = isMahraHost(host)
    ? "/privacy-policy"
    : `${TEN_MAHRA_SITE_URL}/privacy-policy`;

  return (
    <div className="min-h-screen text-hi">
      <main>
        <section className="pt-16 pb-16">
          <div className="mx-auto max-w-shell px-6">
            <div className="max-w-184">
              <span className="inline-flex w-fit items-center gap-1.75 rounded-full border border-accent-line bg-accent-soft py-1.5 pl-2 pr-2.5 font-mono text-micro text-accent">
                <span className="animate-pulse-ring h-1.5 w-1.5 rounded-full bg-accent" />
                Nepali card game · Local multiplayer
              </span>

              {/*
                Devanagari inside the h1, lang="ne" on the span — same
                reasoning as app/typeshala/page.tsx: it is text a crawler
                indexes and a screen reader voices correctly, which an
                image would not be.
              */}
              <h1 className="mt-5 mb-3.5 text-display font-bold text-hi">
                {MAHRA_NAME}{" "}
                <span lang="ne" className="text-mid">
                  ({MAHRA_DEVANAGARI})
                </span>
              </h1>

              <p className="mb-4 max-w-measure-narrow text-mid text-lede">
                {MAHRA_INTRO[0]}
              </p>
              <p className="mb-6 max-w-measure-narrow text-mid text-lede">
                {MAHRA_INTRO[1]}
              </p>

              <div className="mb-6 flex flex-wrap items-center gap-2.5">
                <MonoTag accent>No account needed</MonoTag>
                <MonoTag>No ads, analytics or tracking</MonoTag>
                <MonoTag>Wi-Fi &amp; Bluetooth multiplayer</MonoTag>
                <MonoTag>Works on your local network</MonoTag>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <Button as="a" href="#download" variant="primary">
                  <Download className="h-4 w-4" />
                  <span>Get the app</span>
                </Button>
                <Button as="a" href={privacyHref}>
                  <span>Privacy Policy</span>
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-shell px-6">
            <Reveal>
              <SectionHead
                eyebrow="HOW IT WORKS"
                title="A table on your own network"
                lede="There is no game server on the internet. One phone hosts the table; the phones around it join over the same Wi-Fi network — or over Bluetooth — and everything stays between those devices."
              />
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Users,
                  title: "Four players, two teams",
                  desc: "South and North against West and East. No bidding, no points — rounds are independent, and the first team to capture three tens wins the match.",
                },
                {
                  icon: Wifi,
                  title: "Same Wi-Fi, or Bluetooth",
                  desc: "Play with friends on the same local network and discover nearby tables. Traffic stays on your local network.",
                },
                {
                  icon: ShieldOff,
                  title: "Nothing leaves the table",
                  desc: "No accounts, no analytics, no advertising, no crash reporting and no tracking. Settings and statistics stay on your device.",
                },
              ].map(({ icon: Icon, title, desc }, index) => (
                <Reveal key={title} delay={index * 50} className="h-full">
                  <BentoCard interactive className="h-full p-5">
                    <span className="mb-3.5 flex h-9.5 w-9.5 items-center justify-center rounded-control border border-accent-line bg-accent-soft text-accent">
                      <Icon size={17} />
                    </span>
                    <h2 className="text-[15px] font-semibold text-hi">
                      {title}
                    </h2>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-mid">
                      {desc}
                    </p>
                  </BentoCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="download" className="py-16">
          <div className="mx-auto max-w-shell px-6">
            <Reveal>
              <BentoCard className="mx-auto max-w-176 rounded-hero p-7 text-center sm:p-9">
                <Eyebrow className="mb-3">Download</Eyebrow>

                <h2 className="mt-2 mb-3 text-title font-bold text-hi">
                  Downloads will be published here
                </h2>

                <p className="mx-auto mb-7 max-w-measure text-mid text-lede">
                  This subdomain is the home of {MAHRA_NAME} downloads. The
                  first build ({MAHRA_PACKAGE_ID}) has not been published
                  yet — when it is, the download path will appear on this
                  page.
                </p>

                <Button as="a" href={privacyHref} variant="primary">
                  <span>Read the Privacy Policy</span>
                </Button>
              </BentoCard>
            </Reveal>
          </div>
        </section>
      </main>
    </div>
  );
}
