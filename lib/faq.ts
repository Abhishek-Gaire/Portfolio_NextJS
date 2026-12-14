export type FaqItem = {
  question: string;
  answer: string;
};

/**
 * Home page FAQ copy.
 *
 * Kept out of the component because the same list feeds two places: the
 * accordion a visitor reads, and the FAQPage JSON-LD in app/page.tsx. If the
 * two were written separately they would drift, and a schema that disagrees
 * with the visible answer is worse than no schema at all.
 *
 * No prices, timelines or client counts here on purpose. Those are facts about
 * the business that have to come from Abhishek, not from a component.
 */
export const HOME_FAQ: FaqItem[] = [
  {
    question: "What do you build?",
    answer:
      "Web products: marketing sites, portfolios, dashboards and internal tools. Anything where the interface and the data behind it both matter.",
  },
  {
    question: "What is your stack?",
    answer:
      "React, Next.js and TypeScript with Tailwind CSS on the front. Node.js, Express or NestJS, PostgreSQL, MongoDB, Supabase and Redis behind it.",
  },
  {
    question: "Can you join an existing codebase?",
    answer:
      "Yes. I start by reading what is there, then work in the patterns the codebase already uses instead of rewriting it around my preferences.",
  },
  {
    question: "Do you design as well as build?",
    answer:
      "Yes. Layout, typography and interaction are part of the work, not a handoff. This site is one example of both halves done together.",
  },
  {
    question: "Where are you based, and do you work remotely?",
    answer:
      "Pokhara, Nepal, at UTC+05:45. I work remotely and overlap with your team's hours where it matters.",
  },
  {
    question: "How long does a project take?",
    answer:
      "It depends on scope. After a short brief I send a plan with milestones and a timeline, so you can decide before any work starts.",
  },
  {
    question: "What does it cost?",
    answer:
      "Every project gets a fixed quote after a short brief, so you know the number up front. Send the scope and I will come back with one.",
  },
  {
    question: "What happens after launch?",
    answer:
      "You get the code and the deploy. I can also stay on for fixes, monitoring and new features, either on a retainer or per piece of work.",
  },
];
