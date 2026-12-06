import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield, MapPin } from "lucide-react";
import { HorizontalSolutionsShowcase } from "@/components/HorizontalSolutionsShowcase";
import { ServicesOverviewSection } from "@/components/ServicesOverviewSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { WhyChooseSection } from "@/components/WhyChooseSection";
import { CapabilitiesMatrixSection } from "@/components/CapabilitiesMatrixSection";
import { ProcessSection } from "@/components/ProcessSection";
import { ContactBanner } from "@/components/ContactBanner";
import { COMPANY } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      {/* Hero Section (#0A2342 Navy with warm radial depth & clean grid) */}
      <section className="relative overflow-hidden bg-[#0A2342] text-white border-b border-white/10">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(28, 69, 120, 0.55) 0%, rgba(10, 35, 66, 0.92) 60%, #071930 100%)",
          }}
        />
        <div className="bg-arch-grid relative">
          <div className="mx-auto max-w-5xl px-4 py-18 text-center sm:px-6 sm:py-22 lg:px-8 lg:py-26">
            {/* Clean TAGVEDA Brand Lockup */}
            <div className="mx-auto inline-flex items-center gap-3.5 rounded-full border border-white/15 bg-[#071930]/80 py-2 pr-5 pl-2.5 shadow-sm backdrop-blur-xs">
              <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full bg-white p-1">
                <Image
                  src="/logo.png"
                  alt="TAGVEDA ENTERPRISES emblem"
                  width={32}
                  height={32}
                  unoptimized
                  priority
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="text-left">
                <p className="text-xs font-bold tracking-[0.16em] text-white">
                  {COMPANY.name}
                </p>
                <p className="text-[10px] font-medium tracking-[0.1em] text-[#D3AF3E] uppercase">
                  IT Services &bull; Software &bull; Applied AI
                </p>
              </div>
            </div>

            {/* Simple, Clear Explanation of What We Do */}
            <h1 className="mt-8 text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Simple, Reliable{" "}
              <span className="text-[#D3AF3E]">Websites, Apps &amp; AI</span>{" "}
              Built for Your Business.
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              TAGVEDA ENTERPRISES helps businesses turn ideas into working
              software—from clean company websites and mobile apps to custom
              dashboards, automation, and practical AI tools.
            </p>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#D3AF3E] px-6 py-3.5 text-sm font-semibold text-[#0A2342] shadow-sm transition-colors hover:bg-[#C29D2E] sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#projects"
                className="inline-flex w-full items-center justify-center rounded-md border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#D3AF3E] hover:text-[#D3AF3E] sm:w-auto"
              >
                See Our Work
              </a>
            </div>

            {/* Clean Metadata Footer */}
            <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#D3AF3E]" />
                {COMPANY.location.full}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Shield className="h-3.5 w-3.5 text-[#D3AF3E]" />
                CEO: {COMPANY.ceo} &bull; CTO: {COMPANY.cto}
              </span>
            </div>
          </div>
        </div>
      </section>

      <HorizontalSolutionsShowcase />
      <ServicesOverviewSection />
      <ProjectsShowcase />
      <WhyChooseSection />
      <CapabilitiesMatrixSection />
      <ProcessSection />
      <ContactBanner />
    </>
  );
}
