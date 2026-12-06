import type { Metadata } from "next";
import Link from "next/link";
import {
  Building2,
  UserCheck,
  MapPin,
  Compass,
  Cpu,
  Layers,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import { ContactBanner } from "@/components/ContactBanner";
import { RevealBlock } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about TAGVEDA ENTERPRISES, an Indian IT & ITES technology firm led by CEO Anurag Gupta and CTO Aniket Patil in Navi Mumbai, focused on practical software engineering and AI solutions.",
  alternates: {
    canonical: "/about",
  },
};

const ABOUT_PILLARS = [
  {
    code: "01",
    title: "Our Vision",
    icon: Compass,
    content:
      "To build dependable, transparent software systems and intelligent tools that help businesses operate with greater clarity, speed, and technical resilience—without unnecessary complexity or inflated overhead.",
  },
  {
    code: "02",
    title: "Our Approach",
    icon: Layers,
    content:
      "Every engagement begins by understanding the operational bottleneck first. We map data flows, security boundaries, and maintainability requirements before writing code, ensuring technology serves the business rather than the reverse.",
  },
  {
    code: "03",
    title: "Practical, Scalable Technology",
    icon: ShieldCheck,
    content:
      "We favor proven engineering foundations—strict TypeScript, structured relational schemas, Row-Level Security, and clean REST or real-time APIs—so platforms remain reliable in production and straightforward to extend.",
  },
  {
    code: "04",
    title: "Software & Intelligent Solutions",
    icon: Cpu,
    content:
      "From full-stack web and mobile applications to RAG retrieval pipelines, voice interfaces, and computer vision workflows, our focus lies where solid software engineering meets practical AI automation.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-[#0A2342] text-white border-b border-[#D3AF3E]/30">
        <div className="bg-arch-grid">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
                ABOUT TAGVEDA ENTERPRISES
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Grounded Software Engineering &amp; Intelligent Systems from Navi Mumbai
              </h1>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                TAGVEDA ENTERPRISES is an Indian IT &amp; ITES technology firm
                led by CEO {COMPANY.ceo} and CTO {COMPANY.cto}, focused on
                building reliable web platforms, custom software, and applied AI
                solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Verified Entity Profile Card Strip */}
      <section className="bg-[#F8FAFC] py-12 border-b border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200/90 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342]">
                  <Building2 className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    Business Entity
                  </p>
                  <p className="text-sm font-semibold text-[#0A2342]">
                    {COMPANY.name}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Sector: {COMPANY.type} &bull; Official Domain: tagveda.com
              </p>
            </div>

            <div className="rounded-lg border border-slate-200/90 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342]">
                  <UserCheck className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    Leadership
                  </p>
                  <p className="text-sm font-semibold text-[#0A2342]">
                    CEO: {COMPANY.ceo} &bull; CTO: {COMPANY.cto}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                Direct engineering and executive accountability from architecture
                and development through deployment and support.
              </p>
            </div>

            <div className="rounded-lg border border-slate-200/90 bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-slate-500">
                    Operating Location
                  </p>
                  <p className="text-sm font-semibold text-[#0A2342]">
                    Navi Mumbai, Maharashtra
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600">
                {COMPANY.location.full}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Focus Cards */}
      <section className="bg-white py-18 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealBlock className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
              PRINCIPLES &amp; DIRECTION
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl">
              How We Think About Building Technology
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              We keep our communication direct, our technical choices
              transparent, and our deliverables aligned with real operational
              requirements.
            </p>
          </RevealBlock>

          <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
            {ABOUT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;

              return (
                <RevealBlock key={pillar.code} delay={idx * 0.05}>
                  <article className="h-full rounded-lg border border-slate-200/90 bg-white p-7 transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                    <div className="flex items-center justify-between">
                      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-50 text-[#0A2342] border border-slate-200/80">
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400">
                        {pillar.code}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-semibold text-[#0A2342]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.content}
                    </p>
                  </article>
                </RevealBlock>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-md border border-[#DCE2EA] bg-[#F3F5F8] p-6 sm:p-8">
            <div className="max-w-2xl">
              <h3 className="text-lg font-bold text-[#0A2342]">
                Explore Our Live Engineering Portfolio &amp; Services
              </h3>
              <p className="mt-1 text-sm text-[#4A586B]">
                Review the full-stack and AI systems engineered by the founder, or
                inspect our core service capabilities.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/#projects"
                className="inline-flex items-center gap-2 rounded-sm border border-[#0A2342] bg-white px-5 py-2.5 text-sm font-semibold text-[#0A2342] transition-colors hover:bg-[#0A2342] hover:text-white"
              >
                View Engineering Portfolio
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-sm bg-[#D3AF3E] px-5 py-2.5 text-sm font-semibold text-[#0A2342] transition-colors hover:bg-[#C29D2E]"
              >
                <span>View Services</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <ContactBanner />
    </>
  );
}
