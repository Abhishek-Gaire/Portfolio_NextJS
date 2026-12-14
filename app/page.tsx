import type { Metadata } from "next";
import { headers } from "next/headers";

import Architecture from "../components/home/Architecture";
import ContactCta from "../components/home/ContactCta";
import Faq from "../components/home/Faq";
import FeaturedProjects from "../components/home/FeaturedProjects";
import Hero from "../components/home/Hero";
import Process from "../components/home/Process";
import Skills from "../components/home/Skills";
import TaglineReveal from "../components/home/TaglineReveal";
import ValueProps from "../components/home/ValueProps";
import { KineticDivider } from "@/components/home/KineticDivider";
import { HOME_FAQ } from "@/lib/faq";

const HOME_DESCRIPTION =
  "Abhishek Gaire is a full-stack developer in Pokhara, Nepal. He designs, builds and ships web products end to end with React, Next.js, Node and PostgreSQL.";

export const metadata: Metadata = {
  title: "Abhishek Gaire | Full Stack Developer",
  description: HOME_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Home | Abhishek Gaire",
    description: HOME_DESCRIPTION,
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Home | Abhishek Gaire",
    description: HOME_DESCRIPTION,
  },
};

export const revalidate = 300;

export default async function HomePage() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
    "https://www.abhishekgaire.com.np";
  const nonce = (await headers()).get("x-nonce") ?? "";

  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: "Abhishek Gaire | Full Stack Developer",
    url: siteUrl,
    mainEntity: {
      "@type": "Person",
      name: "Abhishek Gaire",
      jobTitle: "Full Stack Developer",
      url: siteUrl,
      sameAs: [
        "https://github.com/Abhishek-Gaire",
        "https://www.linkedin.com/in/abhisek-gaire-359294219/",
        "https://x.com/GaireAbhishek44",
      ],
    },
  };

  // Built from the same array the accordion renders, so the schema can never
  // describe an answer that is not on the page.
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQ.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: {
        "@type": "Answer",
        text: answer,
      },
    })),
  };

  return (
    <main className="min-h-screen">
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <script
        type="application/ld+json"
        nonce={nonce}
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <Hero />
      <ValueProps />
      <TaglineReveal />
      <FeaturedProjects />
      <Skills />
      <Architecture />
      <KineticDivider />
      <Process />
      <Faq />
      <ContactCta />
    </main>
  );
}
