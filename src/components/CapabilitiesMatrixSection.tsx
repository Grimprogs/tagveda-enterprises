import { MonitorSmartphone, Database, BrainCircuit, CloudCog } from "lucide-react";
import { CAPABILITY_MATRIX } from "@/lib/site-data";
import { RevealBlock } from "@/components/MotionPrimitives";

const MATRIX_ICONS = [
  MonitorSmartphone,
  Database,
  BrainCircuit,
  CloudCog,
] as const;

export function CapabilitiesMatrixSection() {
  return (
    <section className="bg-[#F3F5F8] bg-arch-grid-light py-18 sm:py-22 border-b border-[#DCE2EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
            TECHNOLOGY &amp; CAPABILITIES MATRIX
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl lg:text-4xl">
            Full-Stack &amp; AI Engineering Stack
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            Core technologies actively applied across client software systems,
            AI orchestration engines, and cloud deployments.
          </p>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {CAPABILITY_MATRIX.map((group, index) => {
            const Icon = MATRIX_ICONS[index];

            return (
              <RevealBlock key={group.category} delay={index * 0.05}>
                <div className="flex h-full flex-col rounded-lg border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <span className="font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-[#9A7818]">
                        {group.tag}
                      </span>
                      <h3 className="mt-1 text-base font-semibold text-[#0A2342]">
                        {group.category}
                      </h3>
                    </div>
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342]">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2.5">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm text-slate-700"
                      >
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D3AF3E]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
