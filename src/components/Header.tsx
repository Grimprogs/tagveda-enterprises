"use client";
import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";

const pages = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Projects", "/#projects"],
  ["About", "/about"],
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open]);
  // Next can skip a repeated navigation to the URL already in the address bar.
  function revisit(href: string) {
    return (event: { preventDefault: () => void }) => {
      if (location.pathname + location.search + location.hash !== href) return;
      event.preventDefault();
      if (location.hash === "#projects")
        document
          .getElementById("projects")
          ?.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: 0, behavior: "instant" });
    };
  }
  const home = path === "/" ? "/#content" : "/";
  return (
    <header className="site-head" ref={header}>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <div className="shell topbar">
        <Link
          className="identity"
          href={home}
          onNavigate={revisit(home)}
          onClick={() => setOpen(false)}
        >
          <Image
            src="/logo.png"
            alt=""
            width={54}
            height={54}
            unoptimized
            priority
          />
          <span>
            Tagveda<small>Enterprises</small>
          </span>
        </Link>
        <div className="head-actions">
          <Link
            href="/contact"
            onNavigate={revisit("/contact")}
            className="pill"
            onClick={() => setOpen(false)}
          >
            Let’s talk <ArrowUpRight size={18} />
          </Link>
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-controls="navigation"
            aria-expanded={open}
            ref={toggle}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        <nav aria-label="Main" id="navigation" data-open={open}>
          {pages.map(([label, href]) => (
            <Link
              key={href}
              href={href === "/" ? home : href}
              onNavigate={revisit(href === "/" ? home : href)}
              aria-current={path === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
