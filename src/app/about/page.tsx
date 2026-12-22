import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { Leadership } from "@/components/Leadership";

import { ContactBanner } from "@/components/ContactBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Tagveda, an Indian IT & ITES technology firm led by CEO Anurag Gupta and CTO Aniket Patil in Navi Mumbai, focused on practical software engineering and AI solutions.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  [
    "Walk through one real task",
    "Tell us what happens between an order arriving and a parcel leaving. We trace who scans, checks and signs off, then agree on what should change.",
  ],
  [
    "Prove the hardware fits",
    "Before recommending a rollout, we test one device with the intended software and check connection quality, power requirements and recovery after a restart.",
  ],
  [
    "Design for the operator",
    "A warehouse worker may need a large confirmation on a handheld screen. A supervisor may need an exception list. We design each view around the decision it supports.",
  ],
  [
    "Plan for change",
    "We separate the interface, data and business rules so new features can fit without rebuilding the whole system.",
  ],
  [
    "Keep ownership clear",
    "We document setup, deployment and maintenance so your team can keep the software running.",
  ],
  [
    "Test where AI helps",
    "For tasks like transcription or document search, we check results against real examples and identify what still needs human review.",
  ],
];
export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About Tagveda"
        title="Your engineering team in"
        accent="Navi Mumbai."
      >
        Tagveda brings hardware integration, software development and applied AI
        together. We work with the people using the equipment and the people
        reading the reports, so both can help shape the product.
      </PageIntro>
      <Leadership />
      <section
        className="soft"
        data-guide="We start by understanding how your team works before choosing the technology."
      >
        <div className="shell band">
          <p className="eyebrow">Working together</p>
          <h2 className="display">How we work as your partner</h2>
          <div className="principles">
            {principles.map(([title, description], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}
