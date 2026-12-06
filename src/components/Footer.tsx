import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { COMPANY, NAV_LINKS, SERVICES_OVERVIEW } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="bg-[#0A2342] text-white border-t border-[#D3AF3E]/30">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="h-11 w-11 overflow-hidden rounded-md border border-white/20 bg-white p-1">
                <Image
                  src="/logo.png"
                  alt="TAGVEDA ENTERPRISES Logo"
                  width={44}
                  height={44}
                  unoptimized
                  className="h-full w-full object-contain"
                />
              </div>
              <div>
                <p className="text-base font-bold tracking-[0.06em] text-white">
                  {COMPANY.name}
                </p>
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#D3AF3E] uppercase">
                  {COMPANY.type} Solutions
                </p>
              </div>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              Engineering dependable digital platforms, full-stack software systems,
              and practical AI solutions for modern businesses from Navi Mumbai,
              India.
            </p>

            <p className="font-mono text-xs text-slate-400">
              CEO: <span className="text-slate-200">{COMPANY.ceo}</span> &bull;{" "}
              CTO: <span className="text-slate-200">{COMPANY.cto}</span>
            </p>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#D3AF3E]">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-300 transition-colors hover:text-[#D3AF3E]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#D3AF3E]">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_OVERVIEW.map((service) => (
                <li key={service.id}>
                  <Link
                    href={service.href}
                    className="inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-[#D3AF3E]"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="text-slate-300 transition-colors hover:text-[#D3AF3E]"
                >
                  Full-Stack &amp; Custom Software
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#D3AF3E]">
              Direct Contact
            </h2>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>
                <a
                  href={`mailto:${COMPANY.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-[#D3AF3E]"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D3AF3E]" />
                  <span className="break-all">{COMPANY.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={COMPANY.phoneHref}
                  className="flex items-start gap-2.5 transition-colors hover:text-[#D3AF3E]"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D3AF3E]" />
                  <span>{COMPANY.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D3AF3E]" />
                <span className="leading-relaxed">{COMPANY.location.full}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/15 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 {COMPANY.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/privacy-policy"
              className="transition-colors hover:text-[#D3AF3E]"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="transition-colors hover:text-[#D3AF3E]"
            >
              Terms of Service
            </Link>
            <a
              href={COMPANY.domain}
              className="font-mono text-slate-400 transition-colors hover:text-[#D3AF3E]"
            >
              tagveda.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
