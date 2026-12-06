"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { COMPANY, NAV_LINKS } from "@/lib/site-data";

export function Header() {
  const pathname = usePathname();
  const [drawerPathname, setDrawerPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const mobileOpen = drawerPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#DCE2EA] shadow-sm"
          : "bg-white border-[#E7ECF2]"
      }`}
    >
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo & Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D3AF3E] rounded-sm"
        >
          <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-md border border-slate-200/90 bg-white p-1 shadow-2xs">
            <Image
              src="/logo.png"
              alt="TAGVEDA ENTERPRISES handshake emblem"
              width={44}
              height={44}
              unoptimized
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-sm sm:text-base font-bold tracking-[0.06em] text-[#0A2342] transition-colors group-hover:text-[#0A2342]/80">
              {COMPANY.name}
            </span>
            <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#4A586B] uppercase">
              {COMPANY.type} Solutions
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-4 py-2 text-sm font-semibold transition-colors rounded-sm ${
                  isActive
                    ? "text-[#0A2342]"
                    : "text-[#4A586B] hover:text-[#0A2342]"
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavUnderline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-4 -bottom-[1px] h-[2px] bg-[#D3AF3E]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary Gold CTA & Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-1.5 rounded-sm bg-[#D3AF3E] px-5 py-2.5 text-sm font-semibold text-[#0A2342] shadow-xs transition-all hover:bg-[#C29D2E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2342]"
          >
            Let&apos;s Talk
            <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
          </Link>

          <button
            type="button"
            onClick={() =>
              setDrawerPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex md:hidden items-center justify-center rounded-sm border border-[#DCE2EA] bg-[#F3F5F8] p-2 text-[#0A2342] hover:border-[#0A2342]/40 transition-colors"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-[#DCE2EA] bg-white md:hidden"
          >
            <nav
              aria-label="Mobile Navigation"
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setDrawerPathname(null)}
                    className={`flex items-center justify-between rounded-sm px-3 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[#F3F5F8] text-[#0A2342] border-l-2 border-[#D3AF3E]"
                        : "text-[#4A586B] hover:bg-[#F3F5F8] hover:text-[#0A2342]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D3AF3E]" />
                    )}
                  </Link>
                );
              })}

              <div className="mt-3 pt-3 border-t border-[#DCE2EA]">
                <Link
                  href="/contact"
                  onClick={() => setDrawerPathname(null)}
                  className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#D3AF3E] px-4 py-3 text-sm font-semibold text-[#0A2342] hover:bg-[#C29D2E] transition-colors"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
