import { Target, Layers3, Wrench, Sparkles } from "lucide-react";
import { VALUE_PILLARS } from "@/lib/site-data";
import { RevealBlock } from "@/components/MotionPrimitives";

const PILLAR_ICONS = [Target, Layers3, Wrench, Sparkles] as const;

export function WhyChooseSection() {
  return (
    <section className="bg-white py-18 sm:py-22 border-b border-[#DCE2EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealBlock className="max-w-2xl space-y-2.5">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7818]">
            WHY CHOOSE TAGVEDA
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-[#0A2342] sm:text-3xl lg:text-4xl">
            Engineering Discipline Grounded in Business Outcomes
          </h2>
          <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
            We partner directly with clients to build clean, understandable, and
            durable software systems without unnecessary agency layers.
          </p>
        </RevealBlock>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUE_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[index];

            return (
              <RevealBlock key={pillar.number} delay={index * 0.05}>
                <div className="h-full rounded-lg border border-slate-200/90 bg-white p-6 transition-all duration-200 hover:border-slate-300 hover:shadow-sm">
                  <div className="flex items-center justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-200/80 bg-slate-50 text-[#0A2342]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <span className="font-mono text-xs font-medium text-[#9A7818]">
                      {pillar.number}
                    </span>
                  </div>
                  <h3 className="mt-5 text-base font-semibold text-[#0A2342]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              </RevealBlock>
            );
          })}
        </div>
      </div>
    </section>
  );
}
