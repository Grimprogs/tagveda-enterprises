import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "Terms of Service governing website usage and project enquiries with TAGVEDA ENTERPRISES, Navi Mumbai, Maharashtra, India.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <div className="legal" data-guide="Read the terms for using this website and how project agreements work.">
      <section className="bg-[#0A2342] text-white border-b border-[#D3AF3E]/30">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
            LEGAL &amp; COMPLIANCE
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Terms of Service
          </h1>
          <p className="mt-2 text-sm text-slate-300">
            Entity: {COMPANY.name} &bull; Last Updated: December 2026
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-18">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Mandatory Legal Review Callout */}
          <div className="rounded-md border border-[#D3AF3E] bg-[#FDF9EC] p-5 text-sm text-[#172334]">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#0A2342]" />
              <div>
                <p className="font-bold text-[#0A2342]">
                  Notice: Pre-Launch Legal &amp; Business Review Required
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A586B]">
                  These starter Terms of Service are provided as a baseline for
                  an Indian IT &amp; ITES business. Before commercial launch,
                  have qualified legal counsel review liability caps,
                  intellectual property assignment clauses, payment/invoicing
                  terms, and Navi Mumbai / Maharashtra jurisdiction wording.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#172334]">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                1. Acceptance of Terms
              </h2>
              <p className="text-[#4A586B]">
                By accessing or using {COMPANY.domain}, operated by{" "}
                <strong>{COMPANY.name}</strong> (CEO: {COMPANY.ceo}, CTO:{" "}
                {COMPANY.cto}), you agree to be bound by these Terms of Service
                and all applicable Indian laws.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                2. Informational Nature &amp; Project Contracts
              </h2>
              <p className="text-[#4A586B]">
                Content on this website describes our IT services, software
                development, and AI capabilities. Submitting an enquiry through
                the website does not constitute a binding service agreement.
                All commercial engagements are governed by a separate written
                Statement of Work (SOW) or service contract executed by both
                parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                3. Intellectual Property
              </h2>
              <p className="text-[#4A586B]">
                All brand marks, text, system architecture diagrams, and code
                presented on this website belong to {COMPANY.name} unless
                otherwise noted. Client deliverable IP ownership and licensing
                terms are defined exclusively in the signed project agreement.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                4. Limitation of Liability [Review Required]
              </h2>
              <p className="text-[#4A586B]">
                This website is provided on an &ldquo;as-is&rdquo; and
                &ldquo;as-available&rdquo; basis without warranties of
                uninterrupted availability.{" "}
                <em>
                  [Action before launch: Confirm exact statutory indemnity and
                  liability limits with legal counsel.]
                </em>
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                5. Governing Law &amp; Jurisdiction [Review Required]
              </h2>
              <p className="text-[#4A586B]">
                These Terms are governed by the laws of India, with exclusive
                jurisdiction subject to the competent courts in Navi Mumbai /
                Thane, Maharashtra, India.{" "}
                <em>
                  [Action before launch: Verify exact preferred court venue.]
                </em>
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                6. Contact Information
              </h2>
              <p className="text-[#4A586B]">
                Questions regarding these Terms may be sent to{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-[#0A2342] underline decoration-[#D3AF3E]"
                >
                  {COMPANY.email}
                </a>{" "}
                or by calling {COMPANY.phone}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
