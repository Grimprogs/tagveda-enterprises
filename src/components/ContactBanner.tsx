import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function ContactBanner() {
  return (
    <section className="invite" data-guide="Have a project in mind? Tell us who it’s for and what you’d like to improve.">
      <div className="shell">
        <h2>
          Your idea. Our engineering. <em>Let’s team up.</em>
        </h2>
        <Link className="pill" href="/contact">
          Start a project <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
