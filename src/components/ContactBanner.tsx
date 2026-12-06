import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ContactBannerProps {
  eyebrow?: string;
  headline?: string;
  description?: string;
  ctaLabel?: string;
}

export function ContactBanner({
  eyebrow = "START A CONVERSATION",
  headline = "Have an idea? Let's build something meaningful.",
  description = "Share your project goals, technical requirements, or operational challenges. We respond directly with practical next steps.",
  ctaLabel = "Discuss Your Project",
}: ContactBannerProps) {
  return (
    <section className="bg-[#0A2342] text-white border-t border-[#D3AF3E]/20">
      <div className="bg-arch-grid">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="flex flex-col justify-between gap-8 rounded-md border border-[#D3AF3E]/30 bg-[#071930]/80 p-8 sm:p-10 lg:flex-row lg:items-center lg:p-12">
            <div className="max-w-2xl space-y-3">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
                {eyebrow}
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
                {headline}
              </h2>
              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col sm:flex-row gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#D3AF3E] px-6 py-3.5 text-sm font-semibold text-[#0A2342] transition-colors hover:bg-[#C29D2E]"
              >
                <span>{ctaLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center justify-center rounded-sm border border-white/25 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D3AF3E] hover:text-[#D3AF3E]"
              >
                View Services
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
