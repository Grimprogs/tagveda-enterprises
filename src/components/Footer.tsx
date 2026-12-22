import Link from "next/link";
import { COMPANY, NAV_LINKS, SERVICES_OVERVIEW } from "@/lib/site-data";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export function Footer() {
  return (
    <footer
      className="base"
      data-guide="You can call or email Tagveda directly using the links here."
    >
      <div className="shell">
        <div className="foot-grid">
          <div>
            <Link href="/" className="foot-brand">
              Tagveda
            </Link>
            <p>Tag us in. Let’s build together.</p><p>{COMPANY.location.full}</p>
            <a href={"mailto:" + COMPANY.email}>
              {COMPANY.email} <ArrowUpRight size={15} />
            </a>
            <a href={COMPANY.phoneHref}>{COMPANY.phone}</a>
          </div>
          <div>
            <h2>Explore</h2>
            {NAV_LINKS.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label}
              </Link>
            ))}
            <Link href="/#projects">Projects</Link><Link href="/#hardware">Device simulations</Link><a href="/ztasks-demo.html">ZTasks test login ↗</a>
          </div>
          <div>
            <h2>Services</h2>
            {SERVICES_OVERVIEW.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.title}
              </Link>
            ))}
          </div>
        </div>
        <div className="credits">
          <span>© {new Date().getFullYear()} Tagveda</span>
          <a href="/guide/credits.txt">Avatar by pixiv VRoid Project</a>
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms">Terms of service</Link>
          <a href="#content">
            Back to top <ArrowUp size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
