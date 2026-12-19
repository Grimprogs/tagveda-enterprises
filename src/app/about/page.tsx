import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import Link from "next/link";
import { COMPANY } from "@/lib/site-data";
import { ContactBanner } from "@/components/ContactBanner";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TAGVEDA ENTERPRISES, an Indian IT & ITES technology firm led by CEO Anurag Gupta and CTO Aniket Patil in Navi Mumbai, focused on practical software engineering and AI solutions.",
  alternates: {
    canonical: "/about",
  },
};

const principles = [
  [
    "Start with the people doing the work",
    "We map the steps your customers and staff take today. That shows us what to simplify first.",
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
        title="A software team in"
        accent="Navi Mumbai."
      >
        Tagveda Enterprises builds websites, mobile apps and AI tools for
        businesses. Our work ranges from managing team tasks to analysing live
        camera feeds.
      </PageIntro>
      <section className="shell band split-page" data-guide="Anurag Gupta and Aniket Patil lead our software team in Navi Mumbai.">
        <div>
          <p className="eyebrow">Leadership</p>
          <h2 className="display">Meet the team</h2>
          <Link className="inline-action" href="/#projects">
            Explore our work <ArrowUpRight size={18} />
          </Link>
        </div>
        <div className="team">
          {[
            [COMPANY.ceo, "Chief Executive Officer"],
            [COMPANY.cto, "Chief Technology Officer"],
          ].map(([name, role]) => (
            <article key={name}>
              <span aria-hidden="true">
                {name
                  .split(" ")
                  .map((word) => word[0])
                  .join("")}
              </span>
              <div>
                <h3>{name}</h3>
                <p>{role}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="soft" data-guide="We start by understanding how your team works before choosing the technology.">
        <div className="shell band">
          <p className="eyebrow">Working together</p>
          <h2 className="display">How we make decisions</h2>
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
