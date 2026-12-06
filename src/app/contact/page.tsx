import type { Metadata } from "next";
import { Mail, Phone, MapPin, User, Building2 } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact TAGVEDA ENTERPRISES in Navi Mumbai for IT services, custom web and mobile application development, software engineering, and AI solutions.",
  alternates: {
    canonical: "/contact",
  },
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      {/* Hero */}
      <section className="bg-[#0A2342] text-white border-b border-[#D3AF3E]/30">
        <div className="bg-arch-grid">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-3xl space-y-4">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
                CONTACT TAGVEDA ENTERPRISES
              </p>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Discuss Your Project or Technical Requirements
              </h1>
              <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                Reach out directly via email or phone, or submit your project
                details below to start a focused technical conversation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-[#F3F5F8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Direct Contact Card */}
            <aside className="lg:col-span-5 space-y-6">
              <div className="rounded-md border border-[#DCE2EA] bg-[#0A2342] p-7 text-white shadow-sm">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#D3AF3E]">
                  DIRECT CONTACT DETAILS
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">
                  {COMPANY.name}
                </h2>
                <p className="mt-1 text-xs font-mono text-slate-300">
                  {COMPANY.type} Solutions
                </p>

                <div className="mt-7 space-y-5 border-t border-white/15 pt-6 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#071930] border border-[#D3AF3E]/40 text-[#D3AF3E]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="mt-0.5 block font-semibold text-white break-all transition-colors hover:text-[#D3AF3E]"
                      >
                        {COMPANY.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#071930] border border-[#D3AF3E]/40 text-[#D3AF3E]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <a
                        href={COMPANY.phoneHref}
                        className="mt-0.5 block font-semibold text-white transition-colors hover:text-[#D3AF3E]"
                      >
                        {COMPANY.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#071930] border border-[#D3AF3E]/40 text-[#D3AF3E]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                        Location
                      </p>
                      <p className="mt-0.5 leading-relaxed text-slate-200">
                        {COMPANY.location.full}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid grid-cols-1 gap-3 border-t border-white/15 pt-5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4 text-[#D3AF3E]" />
                    <span>
                      CEO: {COMPANY.ceo} &bull; CTO: {COMPANY.cto}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Building2 className="h-4 w-4 text-[#D3AF3E]" />
                    <span>Official Domain: tagveda.com</span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm initialService={params.service} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
