import { Reveal } from "@/components/primitives/Reveal";
import { SectionHead } from "@/components/primitives/SectionHead";

const STEPS = [
  {
    title: "Tell me the problem",
    body: "A short call or a written brief: what the product must do, who it is for, and what already exists.",
  },
  {
    title: "I scope and build",
    body: "You get a working slice early, then steady increments. Decisions happen in the browser, not in a slide deck.",
  },
  {
    title: "Launch and iterate",
    body: "Deploy, watch real traffic, fix what it exposes. I stay on for the first rounds of feedback.",
  },
];

export default function Process() {
  return (
    <section id="process" className="py-16" aria-labelledby="process-heading">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <SectionHead
            id="process-heading"
            eyebrow="HOW IT WORKS"
            title="From brief to launch"
            lede="Three steps, no agency layers in between."
          />
        </Reveal>

        <ol className="grid gap-4 md:grid-cols-3">
          {STEPS.map((step, index) => (
            <Reveal key={step.title} delay={index * 80} as="li" className="h-full">
              <div className="h-full rounded-card border border-line bg-surface p-6">
                <span className="mb-6 block font-mono text-3xl font-semibold text-line-hi">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold text-hi">{step.title}</h3>
                <p className="mt-2 text-sm text-pretty text-mid">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
