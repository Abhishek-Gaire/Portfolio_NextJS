import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Breadcrumb } from "@/components/primitives/Breadcrumb";

import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { SectionHead } from "@/components/primitives/SectionHead";
import { KineticDivider } from "@/components/home/KineticDivider";

export const metadata: Metadata = {
  title: "About",
  description:
    "Who Abhishek Gaire is: a full-stack developer in Pokhara, Nepal, the principles behind his work, and the projects that shaped it.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Abhishek Gaire - Full-Stack Developer",
    description:
      "The story behind the code: principles, journey and what Abhishek Gaire is working on now.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Abhishek Gaire - Full-Stack Developer",
    description:
      "The story behind the code: principles, journey and what Abhishek Gaire is working on now.",
  },
};

/*
 * Whole route ported from the reference project:
 * ../remix-of-pixel-perfect/src/routes/about.tsx
 *
 * This replaces a client component that carried skill progress bars, a set of
 * value cards and a "Download CV" button. The CV is still reachable from the
 * hero, the contact page and the footer, so nothing became unreachable.
 *
 * One section from the reference is not ported. Its "Tools" block listed the
 * same frontend / backend / database / tools groups, in the same order, as the
 * home page's Skills section — which carries the fuller version in the orbit
 * rings and the skills terminal. Two copies of the same list on two routes is
 * a maintenance trap: they drift, and then the site contradicts itself. The
 * reference has the same duplication, because its home page and its about page
 * are separate; this site merges them.
 *
 * This is a server component. The previous version was "use client" and
 * shipped its whole 381-line tree to the browser; nothing here needs state or
 * an effect. `Reveal` and `KineticDivider` are client components and nest
 * inside it without pulling the page itself across the boundary.
 *
 * Token mapping, same as the header, footer and home CTA ports: `max-w-5xl
 * px-5` to the shell, `text-foreground` to `text-hi`, `text-muted-foreground`
 * to `text-mid`, `text-primary` to `text-accent`, `border-border` to
 * `border-line`, `bg-card` to `bg-surface`, `rounded-lg` to `rounded-card`,
 * and the Tailwind v3 `bg-gradient-to-b` to the v4 `bg-linear-to-b`. The
 * `gap-px` + `bg-border` hairline grids become `gap-px` + `bg-line`.
 *
 * The reference's `focus-visible:outline-none focus-visible:ring-2
 * focus-visible:ring-ring focus-visible:ring-offset-*` is dropped throughout:
 * `ring-ring` does not exist here, and `outline-none` would suppress the
 * global `:focus-visible` accent outline in globals.css.
 *
 * The reference spells the name "Abhisek". Every other surface here says
 * "Abhishek Gaire", so the correct spelling is used.
 */

const principles = [
  {
    title: "Type the whole path",
    body: "From database schema to API contract to UI props — if it can be checked at compile time, it should be. Runtime surprises are a design failure.",
  },
  {
    title: "Events over sync",
    body: "Realtime systems stay consistent when every mutation is an ordered event: validate, persist, then fan out. Reconnection becomes replay, not recovery.",
  },
  {
    title: "Motion earns its cost",
    body: "Animation is decoration unless it communicates state. Every effect on this site is scroll- or hover-driven, gated behind reduced-motion, and free on first paint.",
  },
  {
    title: "Design for the operator",
    body: "A system that only the person who wrote it can maintain isn't finished. Content models, idempotent writes, and boring failure modes are features.",
  },
];

const journey = [
  {
    period: "2022",
    title: "Started Full-Stack Journey",
    body: "Began my journey into web development, focusing on the MERN stack.",
  },
  {
    period: "2023",
    title: "First Major Projects",
    body: "Built several full-stack applications and gained hands-on experience.",
  },
  {
    period: "2024",
    title: "Advanced Specialization",
    body: "Expanded expertise in modern frameworks and deployment strategies.",
  },
  {
    period: "2025",
    title: "New Frameworks, First Package",
    body: "Learned Next.js, NestJS and Redis caching — and built barshik-nepali-patro, my first package published to npm.",
    link: {
      label: "npmjs.com/package/barshik-nepali-patro",
      href: "https://www.npmjs.com/package/barshik-nepali-patro",
    },
  },
  {
    period: "2026",
    title: "Shipped Typeshala",
    body: "Created and released Typeshala v1.0.0 — a modern, open-source re-creation of the classic Nepali typing tutor, built with Tauri v2 + React, running natively on Windows, macOS and Linux.",
    link: {
      label: "gitlab.com/abhishek_gaire/typeshala",
      href: "https://gitlab.com/abhishek_gaire/typeshala",
    },
  },
];

const now = [
  "Building realtime classroom tooling for a school in Pokhara",
  "Refactoring an automation pipeline to run entirely on schedules",
  "Writing about the MERN stack — what holds up, what doesn't",
];

const beyondCode = [
  {
    title: "Chasing tech trends",
    body: "Exploring the latest developments in web technology keeps the toolkit sharp — there's always a better way to build something.",
  },
  {
    title: "Open-source contributions",
    body: "Giving back to the tools I build with. Community projects are where ideas get tested outside client constraints.",
  },
  {
    title: "Mountain views",
    body: "Pokhara's backdrop does half the thinking. Time away from the screen is part of the craft.",
  },
];

const FACTS = [
  { k: "name", v: "Abhishek Gaire" },
  { k: "role", v: "Full-stack developer" },
  { k: "location", v: "Pokhara, Nepal · UTC+5:45" },
  { k: "status", v: "Open to new work" },
];

const SUMMARY = [
  { k: "focus", v: "Full-stack · Realtime" },
  { k: "based in", v: "Pokhara, Nepal" },
  { k: "status", v: "Open to new work" },
];

export default function AboutPage() {
  return (
    <>
      <section className="mx-auto max-w-shell px-6 py-16">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "About" }]}
        />

        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-[1fr_20rem]">
          <div>
            <Reveal>
              <p className="font-mono text-xs tracking-widest text-accent uppercase">
                About · Pokhara, Nepal
              </p>
            </Reveal>
            <Reveal delay={80}>
              <h1 className="mt-6 max-w-[680px] bg-linear-to-r from-white to-[#9b9b9b] bg-clip-text text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-5xl">
                I build systems that behave the same on day one and day one
                hundred.
              </h1>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-8 max-w-[680px] space-y-5 text-base leading-relaxed text-mid">
                <p>
                  I&apos;m Abhishek Gaire, a full-stack developer based in
                  Pokhara, Nepal. What began as curiosity about how websites
                  work became a habit of building the whole thing: interfaces,
                  APIs, databases, and the deploy that holds them together.
                </p>
                <p>
                  I work mostly in the MERN stack and Next.js, and I&apos;m
                  always picking up whatever makes the next product faster or
                  easier to maintain.
                </p>
              </div>
            </Reveal>
            <Reveal delay={220}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button as={Link} href="/contact" variant="primary">
                  Start a conversation
                </Button>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-1.5 text-sm font-medium text-mid transition-colors duration-200 hover:text-accent"
                >
                  See the work
                  <ArrowRight className="size-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5" />
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200} className="hidden lg:block">
            <div className="relative overflow-hidden rounded-card border border-line bg-surface">
              <div className="grid-pattern flex h-40 items-end justify-center border-b border-line">
                <div className="flex size-24 translate-y-12 items-center justify-center rounded-full border border-line bg-bg font-mono text-xl font-semibold text-accent">
                  AG
                </div>
              </div>
              <dl className="space-y-3 px-6 pt-16 pb-6">
                {FACTS.map((f) => (
                  <div
                    key={f.k}
                    className="flex items-baseline justify-between gap-4"
                  >
                    <dt className="font-mono text-xs tracking-widest text-mid uppercase">
                      {f.k}
                    </dt>
                    <dd className="text-right font-mono text-xs text-hi">
                      {f.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>

        <Reveal delay={240}>
          <dl className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
            {SUMMARY.map((s) => (
              <div key={s.k} className="bg-bg p-6">
                <dt className="font-mono text-xs tracking-widest text-mid uppercase">
                  {s.k}
                </dt>
                <dd className="mt-2 font-mono text-sm text-hi">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <KineticDivider />

      <section
        className="mx-auto max-w-shell px-6 py-16"
        aria-labelledby="principles-heading"
      >
        <Reveal>
          <SectionHead
            id="principles-heading"
            eyebrow="HOW I WORK"
            title="Principles I build by"
            lede="The rules that decide what ships, what gets rewritten, and what never leaves the branch."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-2">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 70} className="bg-bg p-6">
              <h3 className="text-base font-semibold tracking-tight text-hi">
                {p.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mid">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="mx-auto max-w-shell px-6 py-16"
        aria-labelledby="journey-heading"
      >
        <Reveal>
          <SectionHead
            id="journey-heading"
            eyebrow="JOURNEY"
            title="How I got here"
            lede="From the first MERN project to a published npm package and a shipped desktop app."
          />
        </Reveal>
        <div className="relative mt-8">
          {/*
            Solid rule, not a gradient. The design system allows a gradient
            only on hero heading text, so a fading line here would be the one
            decorative gradient left on the page.
          */}
          <div
            aria-hidden
            className="absolute top-0 bottom-0 left-4 w-px bg-accent/30 md:left-1/2 md:-translate-x-1/2"
          />
          <ol className="space-y-12">
            {journey.map((t, i) => (
              <li
                key={t.period}
                className="relative grid grid-cols-1 md:grid-cols-2 md:gap-16"
              >
                <span
                  aria-hidden
                  className="absolute top-10 left-4 size-3 -translate-x-1/2 rounded-full bg-accent ring-4 ring-accent/20 md:left-1/2"
                />
                <Reveal
                  delay={i * 80}
                  className={
                    i % 2 === 0
                      ? "md:col-start-1 md:-mr-2 md:text-right"
                      : "md:col-start-2 md:-ml-2"
                  }
                >
                  <div className="ml-10 rounded-card border border-line bg-surface p-6 md:ml-0">
                    <p className="font-mono text-2xl font-semibold text-accent">
                      {t.period}
                    </p>
                    <h3 className="mt-2 text-base font-semibold tracking-tight text-hi">
                      {t.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-mid">
                      {t.body}
                    </p>
                    {"link" in t && t.link ? (
                      <a
                        href={t.link.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-3 inline-block font-mono text-xs text-accent transition-colors duration-200 hover:text-accent/80"
                      >
                        {t.link.label} ↗
                      </a>
                    ) : null}
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="mx-auto max-w-shell px-6 py-16"
        aria-labelledby="now-heading"
      >
        <Reveal>
          <SectionHead
            id="now-heading"
            eyebrow="NOW"
            title="What I'm on right now"
            lede="The work in progress, updated when it changes."
          />
        </Reveal>
        <Reveal delay={80}>
          <div className="rounded-card border border-line bg-surface p-6">
            <ul className="space-y-3 text-sm text-mid">
              {now.map((n) => (
                <li key={n} className="flex gap-3">
                  <span className="text-accent">▸</span>
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </section>

      <section
        className="mx-auto max-w-shell px-6 py-16"
        aria-labelledby="beyond-heading"
      >
        <Reveal>
          <SectionHead
            id="beyond-heading"
            eyebrow="OFF SCREEN"
            title="Beyond the code"
            lede="What keeps the work interesting when the editor is closed."
          />
        </Reveal>
        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line sm:grid-cols-3">
          {beyondCode.map((b, i) => (
            <Reveal key={b.title} delay={i * 70} className="bg-bg p-6">
              <h3 className="text-base font-semibold tracking-tight text-hi">
                {b.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-mid">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-shell px-6 py-16">
        <Reveal>
          <blockquote className="mx-auto max-w-[680px] text-center text-3xl font-semibold text-balance text-hi sm:text-4xl">
            <span aria-hidden className="text-accent">
              &ldquo;
            </span>
            The best code comes from a balanced life and a curious mind.
            <span aria-hidden className="text-accent">
              &rdquo;
            </span>
          </blockquote>
        </Reveal>
      </section>

      <section className="mx-auto max-w-shell px-6 py-16">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight text-balance text-hi">
            Want the shorter version?
          </h2>
          <p className="mt-3 max-w-[560px] text-base text-pretty text-mid">
            The projects page shows the work; the CV has the details. Or just
            ask.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button as={Link} href="/contact" variant="primary">
              Start a conversation
            </Button>
            <Button as={Link} href="/projects">
              View projects
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
