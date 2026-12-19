import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export function ContactBanner() {
  return (
    <section className="invite">
      <div className="shell">
        <h2>
          What would you like <em>to build?</em>
        </h2>
        <Link className="pill" href="/contact">
          Start a project <ArrowUpRight size={19} />
        </Link>
      </div>
    </section>
  );
}
