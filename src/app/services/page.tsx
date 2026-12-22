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
    "Explore hardware integration, IT services, custom web and mobile application development, backend APIs, database integration, and custom AI solutions offered by Tagveda in Navi Mumbai.",
  alternates: {
    canonical: "/services",
  },
};

const leads = [
  "Connect scanners, sensors and cameras to your business systems. We check device compatibility, plan the network and test what happens when a connection drops.",
  "Build a customer website, a mobile product or a dashboard that brings your operations together.",
  "Search company documents, process audio or analyse images using models suited to your data.",
];
export default function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Our services"
        title="From equipment to"
        accent="everyday apps."
      >
        Bring us a device, a manual process or an idea for a product. We’ll work
        out how the equipment, software and people fit together.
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
            className="band split-page service-section"
            data-guide={leads[i]}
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
              <p className="eyebrow">Example project</p>
              <p
                style={{
                  fontSize: "18px",
                  lineHeight: 1.6,
                  marginBottom: "18px",
                }}
              >
                {
                  [
                    "At an event gate, a phone scans a QR code. Staff see whether the ticket is valid, and the organiser sees attendance by entry point.",
                    "A customer books a service online. Staff assign a technician, who can update the job on a phone while the customer tracks progress.",
                    "A support agent searches recorded calls for a delivery promise. The tool returns a timestamp so the agent can check the original conversation.",
                  ][i]
                }
              </p>
              <Link
                className="inline-action"
                href={["/#hardware", "/ztasks-demo.html", "/#solutions"][i]}
              >
                {
                  [
                    "Try a device simulation",
                    "Try the dashboard",
                    "Explore the AI tour",
                  ][i]
                }{" "}
                <ArrowUpRight size={17} />
              </Link>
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
