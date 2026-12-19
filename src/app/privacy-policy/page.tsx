import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { COMPANY } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for TAGVEDA ENTERPRISES outlining enquiry data collection, usage, security, and contact details in Navi Mumbai, India.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="legal" data-guide="This page covers the information collected when you contact Tagveda.">
      <section className="bg-[#0A2342] text-white border-b border-[#D3AF3E]/30">
        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
            LEGAL &amp; COMPLIANCE
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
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
                  This starter Privacy Policy is structured for an Indian IT
                  &amp; ITES business. Before commercial launch, review and
                  customize data retention periods, applicable Indian statutory
                  references (such as the Digital Personal Data Protection Act,
                  2023), and any third-party analytics or hosting disclosures
                  with qualified legal counsel.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-6 text-sm leading-relaxed text-[#172334]">
            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                1. Data Controller Identity
              </h2>
              <p className="text-[#4A586B]">
                This website ({COMPANY.domain}) is operated by{" "}
                <strong>{COMPANY.name}</strong> (CEO: {COMPANY.ceo}, CTO:{" "}
                {COMPANY.cto}), based in {COMPANY.location.full}.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                2. Information We Collect
              </h2>
              <p className="text-[#4A586B]">
                When you submit an enquiry through our contact page or email us
                directly, we collect the contact and project details you
                voluntarily provide, including your name, business email address,
                phone number, optional company name, selected service, optional
                budget range, and project description.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                3. Purpose of Processing
              </h2>
              <p className="text-[#4A586B]">
                Submitted information is used solely to review your enquiry,
                communicate regarding requested IT, software development, or AI
                services, and prepare project scopes or proposals. We do not sell,
                rent, or trade personal or business contact details to third
                parties.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                4. Data Security &amp; Retention [Review Required]
              </h2>
              <p className="text-[#4A586B]">
                We apply reasonable technical safeguards—including HTTPS
                transport encryption, input validation, and rate limiting—to
                protect submitted enquiries.{" "}
                <em>
                  [Action before launch: Specify your exact email/CRM storage
                  provider and maximum retention period for inactive enquiries.]
                </em>
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="text-lg font-bold text-[#0A2342]">
                5. Your Rights &amp; Grievance Contact
              </h2>
              <p className="text-[#4A586B]">
                You may request access, correction, or deletion of enquiry
                information you have shared with us by contacting{" "}
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="font-semibold text-[#0A2342] underline decoration-[#D3AF3E]"
                >
                  {COMPANY.email}
                </a>{" "}
                or calling {COMPANY.phone}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
