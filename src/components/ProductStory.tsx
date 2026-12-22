import { Particles } from "./Particles";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { SERVICES_OVERVIEW } from "@/lib/site-data";
import { ProductCanvas } from "./ProductCanvas";
import s from "./ProductStory.module.css";

const examples: Record<string, string> = {
  "it-services":
    "A warehouse operator scans a parcel. The packing screen checks the order, stock levels update and dispatch sees what’s ready to leave. We connect the devices, network and software behind each step.",
  "web-app-development":
    "Give customers a website to book services and a mobile app to track requests. Your staff can manage both from one place.",
  "ai-solutions":
    "Turn recordings into searchable transcripts, answer questions from your documents or flag safety issues in camera feeds.",
};

export function ProductStory() {
  return (
    <section
      data-product-story=""
      className={s.story}
      aria-label="What we build"
    >
      <Particles />
      <div className={s.layout}>
        <ProductCanvas />
        <div className={s.copy}>
          <div
            className={s.intro}
            data-guide="Hey! Welcome to Tagveda! You can mute me anytime. We connect hardware with software, from barcode scanners to mobile apps and AI dashboards. Scroll down to try our projects right inside the laptop."
          >
            <p className={s.kicker}>Your technology partner · Navi Mumbai</p>
            <h1>
              Hardware.<br/>Software.<br/><em>One partner.</em>
            </h1>
            <p className={s.lead}>
              Tagveda connects cameras, scanners and sensors to custom software. We build the websites, apps and AI dashboards your team uses to act on that data.
            </p>
            <div className={s.actions}>
              <Link href="/contact">
                Start a project <ArrowUpRight size={18} />
              </Link>
              <a href="#projects">
                View projects <ArrowDown size={17} />
              </a>
            </div>
            <a href="#expertise" className={s.scroll}>
              <ArrowDown size={16} /> Explore services
            </a>
          </div>
          {SERVICES_OVERVIEW.map((service, index) => (
            <article
              key={service.id}
              id={index === 0 ? "expertise" : undefined}
              className={s.chapter}
              data-guide={service.summary}
            >
              <p className={s.kicker}>
                Our services &nbsp; / &nbsp; 0{index + 1}
              </p>
              <h2>{service.title}</h2>
              <p className={s.lead}>{examples[service.id]}</p>
              <ul>
                {service.highlights.map((item) => (
                  <li key={item}>
                    <Check size={17} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link href={service.href}>
                Explore {service.title} <ArrowUpRight size={17} />
              </Link>
            </article>
          ))}
          <a className={s.more} href="#solutions">
            See live examples <ArrowDown size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
