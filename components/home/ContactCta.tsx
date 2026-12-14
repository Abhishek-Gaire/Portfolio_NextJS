import Link from "next/link";

import { Button } from "@/components/primitives/Button";
import { Reveal } from "@/components/primitives/Reveal";
import { CONTACT_EMAIL } from "@/lib/site-urls";

/**
 * The page closer.
 *
 * It repeats the hero's primary action word for word ("Start a conversation"),
 * which is the point: a visitor who read the whole page should not have to
 * work out what to do next. The email sits beside the button as a plain text
 * alternative for people who would rather not open a form.
 *
 * The heading is an h2 because the hero already owns the page's only h1.
 */
export default function ContactCta() {
  return (
    <section id="contact" className="py-16" aria-labelledby="contact-cta-heading">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <div className="rounded-hero border border-line bg-surface p-8 sm:p-12">
            <p className="mb-2 font-mono text-xs text-accent">NEXT STEP</p>
            <h2
              id="contact-cta-heading"
              className="max-w-[680px] text-3xl font-semibold text-balance text-hi sm:text-4xl"
            >
              Have something to build?
            </h2>
            <p className="mt-4 max-w-[560px] text-base text-pretty text-mid">
              I take on a small number of projects at a time. Tell me what you
              are working on and I will tell you how I would approach it.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button as={Link} href="/contact" variant="primary">
                Start a conversation
              </Button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-mono text-sm text-mid underline-offset-4 transition-colors duration-200 hover:text-accent hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
