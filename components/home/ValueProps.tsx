import { Reveal } from "@/components/primitives/Reveal";
import { SectionHead } from "@/components/primitives/SectionHead";

const VALUE_PROPS = [
  {
    title: "One person, whole stack",
    body: "Interface, API, database and deploy handled together, so nothing gets lost between the design and the thing that runs.",
  },
  {
    title: "Built for real traffic",
    body: "Server rendering, caching and rate limits from the first commit. The page stays fast when people actually show up.",
  },
  {
    title: "Design that earns its keep",
    body: "Layout, type and copy aimed at the one action that matters, instead of decoration layered on afterwards.",
  },
  {
    title: "Ships, then stays shipped",
    body: "Typed end to end, with empty, loading and error states treated as part of the product rather than polish.",
  },
];

export default function ValueProps() {
  return (
    <section id="what-you-get" className="py-16" aria-labelledby="value-props-heading">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <SectionHead
            id="value-props-heading"
            eyebrow="WHAT YOU GET"
            title="One developer, the whole product"
            lede="From the first sketch to the deploy that stays up, the same person owns the decisions."
          />
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PROPS.map((item, index) => (
            <Reveal key={item.title} delay={index * 80} className="h-full">
              <div className="h-full rounded-card border border-line bg-surface p-6">
                <span className="mb-4 block font-mono text-xs text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-lg font-semibold text-balance text-hi">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-pretty text-mid">{item.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
