import { PROCESS_STEPS } from "@/lib/site-data";
import { RevealBlock } from "@/components/MotionPrimitives";

export function ProcessSection() {
  return (
    <section className="bg-white py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
            EXECUTION WORKFLOW
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl lg:text-4xl">
            From Discovery to Production Delivery
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            A clear, transparent four-stage delivery framework designed to keep
            architecture aligned with business priorities at every step.
          </p>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => (
            <RevealBlock key={item.step} delay={idx * 0.05}>
              <div className="relative h-full rounded-lg border border-slate-200/90 bg-slate-50/50 p-6 transition-all duration-200 hover:border-slate-300 hover:bg-white hover:shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center rounded-md border border-slate-200/80 bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#0A2342]">
                    {item.step}
                  </span>
                  {idx < PROCESS_STEPS.length - 1 && (
                    <span className="hidden lg:block h-px w-10 bg-slate-200" />
                  )}
                </div>

                <h3 className="mt-5 text-base font-semibold text-[#0A2342]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
