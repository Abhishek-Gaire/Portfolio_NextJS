"use client";

import {
  Download,
  Monitor,
  ShieldOff,
  Smartphone,
  Users,
  Wifi,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

import { GitLabIcon, Github } from "@/components/icons";
import { BentoCard } from "@/components/primitives/BentoCard";
import { Button } from "@/components/primitives/Button";
import { Eyebrow } from "@/components/primitives/Eyebrow";
import { MonoTag } from "@/components/primitives/MonoTag";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHead } from "@/components/primitives/SectionHead";
import { DownloadGrid } from "@/components/typeshala/DownloadCards";
import {
  ReleaseNotes,
  PreviousRelease,
} from "@/components/typeshala/ReleaseNotes";
import { useDetectedOS } from "@/components/typeshala/useDetectedOS";
import { PLATFORM_DOWNLOADS } from "@/types/mahra";
import {
  MAHRA_DEVANAGARI,
  MAHRA_INTRO,
  MAHRA_NAME,
} from "@/lib/mahra-content";
import type { MahraPageData } from "./_lib/release";

type Feature = {
  icon: LucideIcon;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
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
];

/**
 * The download/release components (DownloadGrid, ReleaseNotes,
 * PreviousRelease, useDetectedOS) are shared with the Typeshala page: they
 * render any GitHub release against a PlatformDownload[] list, and Mahra's
 * list in types/mahra.ts uses the same platform ids and shape. Only the
 * fetching differs per app — see ./_lib/release.ts.
 */
export default function MahraPageClient({ data }: { data: MahraPageData }) {
  const {
    latestRelease,
    previousReleases,
    repoUrl,
    githubRepoUrl,
    privacyHref,
    releasesUnavailable,
    releasesRateLimited,
  } = data;

  const desktopPlatforms = PLATFORM_DOWNLOADS.filter((p) =>
    [
      "macos-arm64",
      "macos-x64",
      "windows-exe",
      "windows-msi",
      "linux-appimage",
      "linux-deb",
      "linux-rpm",
    ].includes(p.platform),
  );

  const mobilePlatforms = PLATFORM_DOWNLOADS.filter(
    (p) => p.platform === "android",
  );

  const detectedOS = useDetectedOS();
  // Mobile visitors see the Mobile section first — their download at top.
  const mobileFirst = detectedOS === "android" || detectedOS === "ios";
  const platformAssets = latestRelease?.platformAssets ?? {};

  const desktopSection = (
    <div className="mb-12">
      <Eyebrow as="h3" className="mb-5 flex items-center gap-2">
        <Monitor className="h-4 w-4" />
        <span>Desktop</span>
      </Eyebrow>
      <DownloadGrid platforms={desktopPlatforms} assets={platformAssets} />
    </div>
  );

  const mobileSection = (
    <div className="mb-12">
      <Eyebrow as="h3" className="mb-5 flex items-center gap-2">
        <Smartphone className="h-4 w-4" />
        <span>Mobile</span>
      </Eyebrow>
      <DownloadGrid
        platforms={mobilePlatforms}
        assets={platformAssets}
        className="sm:grid-cols-1 lg:grid-cols-1 lg:max-w-104"
      />
    </div>
  );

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

        {latestRelease ? (
          <section id="download" className="py-16">
            <div className="mx-auto max-w-shell px-6">
              <Reveal>
                <SectionHead
                  eyebrow="LATEST RELEASE"
                  title="Latest release"
                  lede={`Published ${latestRelease.publishedAt}`}
                >
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <MonoTag accent>v{latestRelease.version}</MonoTag>
                    <Button
                      as="a"
                      href={latestRelease.url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Github className="h-4 w-4" />
                      <span>View release</span>
                    </Button>
                  </div>
                </SectionHead>
              </Reveal>

              {mobileFirst ? (
                <>
                  {mobileSection}
                  {desktopSection}
                </>
              ) : (
                <>
                  {desktopSection}
                  {mobileSection}
                </>
              )}

              <ReleaseNotes
                version={latestRelease.version}
                name={latestRelease.name}
                publishedAt={latestRelease.publishedAt}
                body={latestRelease.body}
                url={latestRelease.url}
                isPrerelease={latestRelease.isPrerelease}
                isDraft={latestRelease.isDraft}
              />
            </div>
          </section>
        ) : null}

        {previousReleases.length > 0 ? (
          <section className="py-16">
            <div className="mx-auto max-w-shell px-6">
              <Reveal>
                <SectionHead
                  eyebrow="RELEASE HISTORY"
                  title="Previous releases"
                  lede="Earlier builds and the platform downloads they shipped with."
                />
              </Reveal>

              <div className="flex flex-col gap-3">
                {previousReleases.map((release) => (
                  <PreviousRelease
                    key={release!.version}
                    version={release!.version}
                    name={release!.name}
                    publishedAt={release!.publishedAt}
                    body={release!.body}
                    url={release!.url}
                    isPrerelease={release!.isPrerelease}
                    platformAssets={release!.platformAssets}
                  />
                ))}
              </div>

              <Reveal delay={120} className="mt-8 flex justify-center">
                <Button
                  as="a"
                  href={`${githubRepoUrl}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>View all releases on GitHub</span>
                  <Github className="h-4 w-4" />
                </Button>
              </Reveal>
            </div>
          </section>
        ) : null}

        {/*
          The three conditions on each fallback below are load-bearing. Only
          releasesUnavailable separates "the API failed" from "there is
          genuinely nothing published": release.ts treats a GitHub 404 as
          success-with-fallback, so an empty release list with no failure flag
          really does mean the repo has no public releases. releasesRateLimited
          then only changes the copy, never the condition set.
        */}
        {!latestRelease &&
        previousReleases.length === 0 &&
        releasesUnavailable ? (
          <section id="download" className="py-16">
            <div className="mx-auto max-w-shell px-6">
              <BentoCard className="mx-auto max-w-176 rounded-hero p-7 text-center sm:p-9">
                <span className="inline-flex items-center gap-1.75 rounded-full border border-[rgba(167,139,250,0.32)] bg-[rgba(167,139,250,0.1)] py-1.5 pl-2 pr-2.5 font-mono text-micro text-violet">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet" />
                  {releasesRateLimited
                    ? "GitHub API rate limited"
                    : "Release info unavailable"}
                </span>

                <h2 className="mt-5 mb-3 text-title font-bold text-hi">
                  {releasesRateLimited
                    ? "GitHub API rate limit reached"
                    : "Couldn't load release info"}
                </h2>

                <p className="mx-auto mb-7 max-w-measure text-mid text-lede">
                  {releasesRateLimited
                    ? "GitHub API rate limit reached. Please try again in a few minutes — or check releases directly on GitHub."
                    : "Could not reach the GitHub API. Check releases directly on GitHub."}
                </p>

                <Button
                  as="a"
                  href={`${githubRepoUrl}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <Github className="h-4 w-4" />
                  <span>View Releases on GitHub</span>
                </Button>
              </BentoCard>
            </div>
          </section>
        ) : null}

        {!latestRelease &&
        previousReleases.length === 0 &&
        !releasesUnavailable ? (
          <section id="download" className="py-16">
            <div className="mx-auto max-w-shell px-6">
              <BentoCard className="mx-auto max-w-176 rounded-hero p-7 text-center sm:p-9">
                <span className="inline-flex items-center gap-1.75 rounded-full border border-[rgba(240,180,41,0.35)] bg-[rgba(240,180,41,0.1)] py-1.5 pl-2 pr-2.5 font-mono text-micro text-amber">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber" />
                  No releases yet
                </span>

                <h2 className="mt-5 mb-3 text-title font-bold text-hi">
                  No public releases published
                </h2>

                <p className="mx-auto mb-7 max-w-measure text-mid text-lede">
                  The {MAHRA_NAME} project hasn&apos;t published any releases
                  yet. Check the GitLab repository for development progress.
                </p>

                <Button
                  as="a"
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <GitLabIcon className="h-4 w-4" />
                  <span>View Repository</span>
                </Button>
              </BentoCard>
            </div>
          </section>
        ) : null}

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
              {FEATURES.map(({ icon: Icon, title, desc }, index) => (
                <Reveal key={title} delay={index * 50} className="h-full">
                  <BentoCard interactive className="h-full p-5">
                    <span className="mb-3.5 flex h-9.5 w-9.5 items-center justify-center rounded-control border border-accent-line bg-accent-soft text-accent">
                      <Icon size={17} />
                    </span>
                    <h3 className="text-[15px] font-semibold text-hi">
                      {title}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.55] text-mid">
                      {desc}
                    </p>
                  </BentoCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
