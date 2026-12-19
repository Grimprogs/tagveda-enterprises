import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import Link from "next/link";
import { SERVICE_SECTIONS } from "@/lib/site-data";
import { ContactBanner } from "@/components/ContactBanner";
import { CapabilitiesMatrixSection } from "@/components/CapabilitiesMatrixSection";
import { ArrowUpRight, ArrowDown } from "lucide-react";
export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore IT services, custom web and mobile application development, backend APIs, database integration, and custom AI solutions offered by TAGVEDA ENTERPRISES in Navi Mumbai.",
  alternates: {
    canonical: "/services",
  },
};

const leads = [
  "Choose the right infrastructure and connect the systems your team already uses.",
  "Build a customer website, a mobile product or a dashboard that brings your operations together.",
  "Search company documents, process audio or analyse images using models suited to your data.",
];
export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Our services"
        title="Technology for"
        accent="your business."
      >
        Explore what we can build, from your first website to software that
        connects teams and automates daily tasks.
      </PageIntro>
      <div className="shell">
        <nav className="jump" aria-label="Jump to a service">
          {SERVICE_SECTIONS.map((s) => (
            <a href={"#" + s.id} key={s.id}>
              {s.title}
              <ArrowDown size={16} />
            </a>
          ))}
        </nav>
        {SERVICE_SECTIONS.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            className="band split-page service-section" data-guide={leads[i]}
          >
            <div>
              <p className="eyebrow">Service 0{i + 1}</p>
              <h2 className="display">{s.title}</h2>
              <p>{leads[i]}</p>
              <Link
                className="inline-action"
                href={"/contact?service=" + encodeURIComponent(s.title)}
              >
                Discuss this service <ArrowUpRight size={18} />
              </Link>
            </div>
            <div>
              {s.items.map((item, j) => (
                <details className="fold" key={item.title} open={j === 0}>
                  <summary>{item.title}</summary>
                  <p>{item.description}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>
      <CapabilitiesMatrixSection />
      <ContactBanner />
    </>
  );
}
