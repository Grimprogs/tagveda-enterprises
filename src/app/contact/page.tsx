import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { COMPANY } from "@/lib/site-data";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";
export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Tagveda in Navi Mumbai for hardware integration, IT services, custom web and mobile application development, software engineering, and AI solutions.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  return (
    <>
      <PageIntro
        label="Contact Tagveda"
        title="Tell us about"
        accent="your project."
      >
        Tell us what your team does today and what you want to make easier. A
        short example is enough to start.
      </PageIntro>
      <section
        className="soft"
        data-guide="Use the form, call us or send an email. You can leave the budget open for discussion."
      >
        <div className="shell band contact-layout">
          <aside>
            <h2>Get in touch</h2>
            <a href={COMPANY.phoneHref}>
              <Phone />
              {COMPANY.phone}
            </a>
            <a href={"mailto:" + COMPANY.email}>
              <Mail />
              {COMPANY.email}
            </a>
            <p>
              <MapPin />
              {COMPANY.location.full}
            </p>
            <h3 style={{ marginTop: 28, fontSize: 22, fontWeight: 700 }}>
              What to include
            </h3>
            <ul
              style={{
                listStyle: "disc",
                paddingLeft: 20,
                lineHeight: 1.7,
                marginTop: 12,
              }}
            >
              <li>
                For hardware, mention the device model, quantity and how it
                connects.
              </li>
              <li>For software, describe one task and who needs access.</li>
              <li>
                For AI, explain what a correct result looks like and who will
                check it.
              </li>
            </ul>
            <p>Please leave out passwords and private customer data.</p>
          </aside>
          <ContactForm initialService={service} key={service} />
        </div>
      </section>
    </>
  );
}
