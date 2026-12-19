import type { Metadata } from "next";
import { PageIntro } from "@/components/PageIntro";
import { COMPANY } from "@/lib/site-data";
import { ContactForm } from "@/components/ContactForm";
import { Mail, Phone, MapPin } from "lucide-react";
export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact TAGVEDA ENTERPRISES in Navi Mumbai for IT services, custom web and mobile application development, software engineering, and AI solutions.",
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
        Share the problem you want to solve, who will use the software and any
        deadlines you have in mind.
      </PageIntro>
      <section className="soft" data-guide="Use the form, call us or send an email. You can leave the budget open for discussion.">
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
          </aside>
          <ContactForm initialService={service} key={service} />
        </div>
      </section>
    </>
  );
}
