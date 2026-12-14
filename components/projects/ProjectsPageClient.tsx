"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Download,
  ExternalLink,
  Grid,
  LayoutGrid,
  List,
  Search,
  SearchX,
  X,
} from "lucide-react";

import { Github } from "@/components/icons";
import { TiltCard } from "@/components/motion/TiltCard";
import { CardBody, CardItem } from "@/components/motion/CardItem";
import { BentoCard } from "@/components/primitives/BentoCard";
import { MonoTag } from "@/components/primitives/MonoTag";
import { LmsArchitecture } from "@/components/projects/LmsArchitecture";
import { ProjectTagChips } from "@/components/projects/ProjectTagChips";
import { Reveal } from "@/components/primitives/Reveal";
import { getProjectDownloadUrl } from "@/lib/project-links";
import { cn } from "@/lib/utils";
import type { Project, ProjectCategory } from "../../types/project";

/*
 * Ported from the reference project:
 * ../remix-of-pixel-perfect/src/routes/projects/index.tsx
 *
 * Three places the port does not follow the reference literally, each because
 * the reference's version depends on something this site does not have:
 *
 * 1. The reference's cards link the image and the title to /projects/$slug.
 *    That route now exists here — see app/projects/[slug]/page.tsx — so this
 *    port follows the reference rather than diverging from it. The image and
 *    title are real links, which is why they cannot be nested: the Download
 *    link beside them goes somewhere else entirely, and a link inside a link
 *    is invalid and breaks keyboard and screen-reader navigation.
 *
 * 2. The reference's filter dropdown is decorative. `filter` is written to
 *    state and never read — the `visible` memo filters on `query` only, so
 *    picking a category changes the label and nothing else. Porting that would
 *    be a regression against the working <select> this replaces, so the control
 *    is a native select and it actually filters. The reference's own category
 *    names ("Full-stack", "Frontend", "Automation") are that project's data;
 *    this site's are ProjectCategory, so the reference's values are not used.
 *    The native select is also what globals.css sets `color-scheme: dark` for —
 *    its popup is styled, whereas a custom listbox would have to be rebuilt.
 *
 * 3. The reference's Share button is gone rather than adapted. It copied a
 *    per-project URL, and now that a per-project URL exists, the browser's own
 *    share sheet does the job better — and the icon would have been a third
 *    affordance doing what the title link already does.
 *
 * The reference's CardContainer/CardBody/CardItem 3D tilt is already ported to
 * this repo as TiltCard, unused until now. The reference layers four different
 * translateZ depths inside one card; TiltCard takes a single depth for the
 * whole child, so the tilt is faithful and the layered depth is not.
 *
 * Search still matches description and technologies as well as title. That is
 * the behaviour this replaced, and it is a superset of the reference's
 * title-only match.
 */

const categories: ProjectCategory[] = [
  "All",
  "Full Stack",
  "Backend",
  "Frontend",
  "Collaboration",
];

/*
 * images.unsplash.com, not the images.pexels.com this used to point at.
 * next.config.ts only whitelists **.supabase.co and images.unsplash.com, so a
 * project row with a null or blank image_url hit the fallback and threw at
 * runtime instead of degrading. No current row does, but the branch is one bad
 * row away from taking /projects down.
 */
const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=800&q=80";

type ProjectsPageClientProps = {
  projects: Project[];
};

export default function ProjectsPageClient({
  projects,
}: ProjectsPageClientProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>("All");

  const normalizedSearch = searchQuery.toLowerCase().trim();
  const filteredProjects = projects.filter((project) => {
    const technologies = Array.isArray(project.technologies)
      ? project.technologies
      : [];

    const matchesSearch =
      !normalizedSearch ||
      project.title.toLowerCase().includes(normalizedSearch) ||
      project.description.toLowerCase().includes(normalizedSearch) ||
      technologies.some((tech) =>
        tech.toLowerCase().includes(normalizedSearch),
      );

    const matchesCategory =
      selectedCategory === "All" || project.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

  return (
    <>
      <Reveal>
        <header className="mx-auto mt-12 max-w-[680px] text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-mid">
            <LayoutGrid className="h-3.5 w-3.5 text-accent" />
            Portfolio Collection
          </span>
          <h1 className="mt-5 bg-linear-to-r from-white to-[#9b9b9b] bg-clip-text text-4xl font-semibold tracking-tight text-balance text-transparent sm:text-5xl">
            My projects
          </h1>
          <p className="mx-auto mt-4 max-w-[680px] text-base text-pretty text-mid">
            Full-stack applications, backend systems and collaborative work.
            Every card opens a case study with the stack, the problem and what
            shipped.
          </p>
        </header>
      </Reveal>

      {/*
        View, search and category live in plain useState and are intentionally
        NOT persisted to the URL or localStorage, unlike /blogs. Keep it that
        way: no searchParams, no router.replace, no useSyncExternalStore.
      */}
      <Reveal delay={60}>
        <div className="mt-12 flex w-full flex-col gap-4 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-low"
            />
            <input
              type="search"
              name="search"
              aria-label="Search projects"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="h-10 w-full rounded-control border border-line bg-surface pr-10 pl-10 text-sm text-hi transition-colors duration-200 placeholder:text-low hover:border-line-hi focus:border-accent-line"
            />
            {searchQuery ? (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setSearchQuery("")}
                className="absolute top-1/2 right-2 flex size-6 -translate-y-1/2 items-center justify-center rounded-control text-low transition-colors duration-200 hover:text-hi"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-2">
            <select
              name="category"
              aria-label="Filter projects by category"
              value={selectedCategory}
              onChange={(event) =>
                setSelectedCategory(event.target.value as ProjectCategory)
              }
              className="h-10 rounded-control border border-line bg-surface px-4 text-sm text-hi transition-colors duration-200 hover:border-line-hi"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <div role="group" aria-label="View mode" className="flex gap-2">
              {(
                [
                  ["grid", Grid, "Grid view"],
                  ["list", List, "List view"],
                ] as const
              ).map(([view, Icon, label]) => (
                <button
                  key={view}
                  type="button"
                  aria-label={label}
                  aria-pressed={viewMode === view}
                  onClick={() => setViewMode(view)}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-control border transition-colors duration-200",
                    viewMode === view
                      ? "border-accent bg-accent text-[#08110f]"
                      : "border-line bg-surface text-low hover:text-hi",
                  )}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </Reveal>

      <p aria-live="polite" className="mt-8 font-mono text-xs text-low">
        {filteredProjects.length} of {projects.length} projects
      </p>

      {filteredProjects.length === 0 ? (
        <div className="mt-4 rounded-card border border-line bg-surface p-10 text-center">
          <SearchX className="mx-auto size-6 text-low" aria-hidden="true" />
          <h2 className="mt-4 text-lg font-semibold text-hi">
            No projects match
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-pretty text-mid">
            {searchQuery.trim() ? (
              <>Nothing matches &ldquo;{searchQuery.trim()}&rdquo;</>
            ) : (
              <>Nothing matches this filter</>
            )}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}. Try a
            different search or clear the filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-6 inline-flex items-center gap-2 rounded-control border border-line px-4 py-2 text-sm font-semibold text-hi transition-colors duration-200 hover:border-line-hi hover:text-accent"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div
          className={cn(
            "mt-4 grid gap-6",
            viewMode === "grid"
              ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              : "grid-cols-1",
          )}
        >
          {filteredProjects.map((project, index) => {
            const downloadUrl = getProjectDownloadUrl(project.title);
            const isList = viewMode === "list";

            return (
              <Reveal key={project.id} delay={index * 60} className="h-full">
                <TiltCard wrapperClassName="h-full w-full" className="h-full w-full">
                  <CardBody className="h-full w-full">
                    <BentoCard interactive clip={false} className="h-full w-full">
                      <div
                        className={cn(
                          "flex h-full gap-6 p-6",
                          isList ? "flex-col sm:flex-row" : "flex-col",
                        )}
                      >
                        <CardItem
                          translateZ={100}
                          className={cn(
                            "shrink-0 overflow-hidden rounded-tile",
                            isList ? "sm:w-[38%]" : "w-full",
                          )}
                        >
                          <Link
                            href={`/projects/${project.slug}`}
                            aria-label={`View case study for ${project.title}`}
                            className="block w-full overflow-hidden rounded-tile"
                          >
                            {/*
                              lms-microservices has no image_url, and the
                              generic FALLBACK_IMAGE underneath it is a stock
                              photo of a code editor, which sits under the title
                              "LMS Microservices" as though it were a screenshot
                              of this system. The diagram is drawn from the
                              actual src/backend services instead, and being an
                              SVG it stays legible at this width instead of
                              decaying into a smudge the way a screenshot of
                              seven service boxes would.
                            */}
                            {project.slug === "lms-microservices" ? (
                              /*
                                The wrapper carries the SAME fixed height the
                                <Image> branch carries. An SVG sizes by its
                                viewBox ratio, so letting it size itself gave this
                                card a 150px visual band next to 192px on every
                                other card, and the title sat 42px above its
                                neighbours in the same grid row. The diagram
                                letterboxes inside the band it is given, which
                                reads as padding; the alternative read as a
                                layout bug.
                              */
                              <div
                                className={cn(
                                  "w-full bg-surface-2",
                                  isList
                                    ? "h-40 sm:h-full sm:min-h-45"
                                    : "h-48",
                                )}
                              >
                                <LmsArchitecture
                                  variant="compact"
                                  title="LMS microservices: one API gateway, seven services, five datastores"
                                  className="h-full w-full"
                                />
                              </div>
                            ) : (
                              <Image
                              src={project.image_url?.trim() || FALLBACK_IMAGE}
                              alt={project.title}
                              width={1024}
                              height={640}
                              sizes={
                                isList
                                  ? "(min-width: 640px) 38vw, 100vw"
                                  : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                              }
                              unoptimized
                              /*
                                Next.js defaults an <img> to loading="eager",
                                so with no attribute here all ten card images
                                were fetched the moment the page parsed --
                                including seven that are below the fold. Several
                                are 2500px-wide PNGs, so that is real bandwidth
                                for images nobody is waiting on.
                                /blogs already sets this (app/blogs/page.tsx,
                                `index === 0 ? "eager" : "lazy"`), which is why it
                                never raised the LCP advisory this page did.
                                Eager covers the first visible row: three cards in
                                the grid, one in the list.
                              */
                              loading={
                                index < (isList ? 1 : 3) ? "eager" : "lazy"
                              }
                              className={cn(
                                "w-full rounded-tile object-cover",
                                isList ? "h-40 sm:h-full sm:min-h-45" : "h-48",
                              )}
                              />
                            )}
                          </Link>
                        </CardItem>

                        <div className="flex min-w-0 flex-1 flex-col">
                          <CardItem
                            translateZ={50}
                            className="mb-5 flex items-center justify-between gap-3"
                          >
                            <h2 className="text-xl font-semibold text-hi">
                              <Link
                                href={`/projects/${project.slug}`}
                                className="text-left transition-colors duration-200 hover:text-accent"
                              >
                                {project.title}
                              </Link>
                            </h2>
                            {project.completionDate ? (
                              <MonoTag className="shrink-0">
                                {new Date(project.completionDate).getFullYear()}
                              </MonoTag>
                            ) : null}
                          </CardItem>

                          <CardItem
                            as="p"
                            translateZ={30}
                            className="mt-2 line-clamp-3 max-w-sm text-sm text-mid"
                          >
                            {project.description}
                          </CardItem>

                          {/*
                            Provenance, directly under the description and
                            above the technology list. It sits there because it
                            qualifies what the description is claiming -- this
                            is client work, this is coursework -- so reading it
                            after the blurb rather than after a row of
                            framework names.
                          */}
                          {Array.isArray(project.tags) && project.tags.length > 0 ? (
                            <CardItem translateZ={30} className="mt-3">
                              <ProjectTagChips tags={project.tags} />
                            </CardItem>
                          ) : null}

                          {Array.isArray(project.technologies) &&
                          project.technologies.length > 0 ? (
                            <CardItem
                              translateZ={20}
                              className="mt-4 flex flex-wrap gap-2"
                            >
                              {project.technologies.map((tech, techIndex) => (
                                <MonoTag key={`${project.id}-${tech}-${techIndex}`} accent>
                                  {tech}
                                </MonoTag>
                              ))}
                            </CardItem>
                          ) : null}

                          <CardItem
                            translateZ={20}
                            className="mt-6 flex items-center justify-between gap-3"
                          >
                            {downloadUrl ? (
                              <a
                                href={downloadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-control border border-accent bg-accent px-4 py-2 font-mono text-xs font-semibold text-[#08110f] transition-colors duration-200 hover:bg-[#5eead4]"
                              >
                                <Download size={14} /> Download
                              </a>
                            ) : (
                              <div className="flex flex-wrap gap-2">
                                {project.live_url ? (
                                  <a
                                    href={project.live_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-control border border-accent-line px-4 py-2 font-mono text-xs font-semibold text-accent transition-colors duration-200 hover:bg-accent-soft"
                                  >
                                    <ExternalLink size={14} /> Live
                                  </a>
                                ) : null}
                                {project.github_url ? (
                                  <a
                                    href={project.github_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-control border border-line px-4 py-2 font-mono text-xs font-semibold text-hi transition-colors duration-200 hover:border-line-hi"
                                  >
                                    <Github size={14} /> Code
                                  </a>
                                ) : null}
                              </div>
                            )}
                          </CardItem>
                        </div>
                      </div>
                    </BentoCard>
                  </CardBody>
                </TiltCard>
              </Reveal>
            );
          })}
        </div>
      )}
    </>
  );
}
