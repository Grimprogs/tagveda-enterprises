import type { Metadata } from "next";
import Link from "next/link";
import { Server, Code2, Cpu, ArrowRight, CheckCircle2 } from "lucide-react";
import { SERVICE_SECTIONS } from "@/lib/site-data";
import { ContactBanner } from "@/components/ContactBanner";
import { RevealBlock } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore IT services, custom web and mobile application development, backend APIs, database integration, and custom AI solutions offered by TAGVEDA ENTERPRISES in Navi Mumbai.",
  alternates: {
    canonical: "/services",
  },
};

const SECTION_ICONS = {
  "it-services": Server,
  "web-app-development": Code2,
  "ai-solutions": Cpu,
} as const;

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#0A2342] text-white border-b border-[#D3AF3E]/30">
        <div className="bg-arch-grid">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
                SERVICE CAPABILITIES
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                IT Services, Software Engineering &amp; Applied AI Solutions
              </h1>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Structured capabilities spanning technology consulting, full-stack
                web and mobile application development, and custom AI systems.
              </p>

              {/* Quick Anchor Pills */}
              <div className="flex flex-wrap gap-2.5 pt-3">
                {SERVICE_SECTIONS.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="rounded-sm border border-[#D3AF3E]/40 bg-[#071930] px-4 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-[#D3AF3E] hover:text-[#D3AF3E]"
                  >
                    {section.title}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capability Sections */}
      <div className="divide-y divide-slate-200/80">
        {SERVICE_SECTIONS.map((section, sectionIndex) => {
          const Icon = SECTION_ICONS[section.id];
          const isAltBg = sectionIndex % 2 === 1;

          return (
            <section
              key={section.id}
              id={section.id}
              className={`scroll-mt-24 py-18 sm:py-22 ${
                isAltBg ? "bg-[#F8FAFC]" : "bg-white"
              }`}
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <RevealBlock className="flex flex-col justify-between gap-6 border-b border-slate-200/80 pb-8 lg:flex-row lg:items-end">
                  <div className="max-w-2xl space-y-3">
                    <div className="inline-flex items-center gap-2.5">
                      <span className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
                        {section.code}
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl">
                      {section.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                      {section.lead}
                    </p>
                  </div>

                  <Link
                    href={`/contact?service=${encodeURIComponent(section.title)}`}
                    className="inline-flex shrink-0 items-center gap-2 rounded-md bg-[#0A2342] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#113057]"
                  >
                    <span>Enquire About {section.title}</span>
                    <ArrowRight className="h-4 w-4 text-[#D3AF3E]" />
                  </Link>
                </RevealBlock>

                <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                  {section.items.map((item, idx) => (
                    <RevealBlock key={item.title} delay={idx * 0.04}>
                      <article className="flex h-full flex-col rounded-lg border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7818]" />
                          <div>
                            <h3 className="text-base font-semibold text-[#0A2342]">
                              {item.title}
                            </h3>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </article>
                    </RevealBlock>
                  ))}
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ContactBanner
        eyebrow="PROJECT SCOPING"
        headline="Need a clear technical scope for your next initiative?"
        description="Share your requirements and we will outline an architecture, implementation plan, and practical path to delivery."
      />
    </>
  );
}
