"use client";

import { Fragment, useEffect, useRef, useState } from "react";

import { usePrefersReducedMotion } from "@/components/motion/usePrefersReducedMotion";
import { cn } from "@/lib/utils";

const TAGLINE =
  "I ship the whole product: the interface people see and the system that keeps it fast.";
const WORDS = TAGLINE.split(" ");

/**
 * The one big statement between the hero and the work.
 *
 * Each word owns its own IntersectionObserver entry, with the root margin
 * pulling the trigger line up to 65% of the viewport. That way words light up
 * in reading order as they cross the line, rather than the whole block
 * flipping at once. Only `opacity` transitions, on the shared deceleration
 * curve, so this stays off the layout thread.
 *
 * Reduced motion (and the no-JS fallback below) shows the final text at full
 * strength immediately.
 */
export function TaglineReveal() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [activeCount, setActiveCount] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const el = ref.current;
    if (!el) return;

    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-word]"));
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.word);
          setActiveCount((count) => Math.max(count, index + 1));
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -35% 0px" },
    );

    words.forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, [reducedMotion]);

  return (
    <section className="py-16" aria-label="What I do">
      <div className="mx-auto max-w-shell px-6">
        <p
          ref={ref}
          className="max-w-[680px] text-3xl font-semibold text-balance text-hi sm:text-4xl md:text-5xl"
        >
          {WORDS.map((word, index) => (
            <Fragment key={`${word}-${index}`}>
              <span
                data-word={index}
                className={cn(
                  "inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  reducedMotion || index < activeCount ? "opacity-100" : "opacity-30",
                )}
              >
                {word}
              </span>{" "}
            </Fragment>
          ))}
        </p>
        <noscript>
          <style>{`[data-word]{opacity:1 !important}`}</style>
        </noscript>
      </div>
    </section>
  );
}

export default TaglineReveal;
