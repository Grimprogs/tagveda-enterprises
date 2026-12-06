import Link from "next/link";
import { Server, Code2, Cpu, ArrowRight, Check } from "lucide-react";
import { SERVICES_OVERVIEW } from "@/lib/site-data";
import { RevealBlock } from "@/components/MotionPrimitives";

const ICON_MAP = {
  server: Server,
  code: Code2,
  cpu: Cpu,
} as const;

export function ServicesOverviewSection() {
  return (
    <section className="bg-white py-18 sm:py-22 border-b border-[#DCE2EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
              CORE CAPABILITIES
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl lg:text-4xl">
              Focused Technology Services Built for Reliability
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A2342] transition-colors hover:text-[#9A7818]"
          >
            <span>Explore Full Service Scope</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {SERVICES_OVERVIEW.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];

            return (
              <RevealBlock key={service.id} delay={index * 0.05}>
                <article className="group flex h-full flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-7 transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342] transition-colors group-hover:border-[#D3AF3E]/50 group-hover:bg-[#0A2342]/5">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-xs font-medium text-slate-400">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-semibold text-[#0A2342]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.summary}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                      {service.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-[#172334]"
                        >
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7818]" strokeWidth={2.2} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold text-[#0A2342] transition-colors hover:text-[#9A7818]"
                    >
                      <span>View {service.title}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#9A7818] transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </article>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
