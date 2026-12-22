import { Particles } from "./Particles";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import { SERVICES_OVERVIEW } from "@/lib/site-data";
import { ProductCanvas } from "./ProductCanvas";
import s from "./ProductStory.module.css";

const examples: Record<string, string> = {
  "it-services":
    "Connect the tools your team already uses. Bring orders, inventory and reports into one dashboard, with access tailored to each role.",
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
            data-guide="Hey! Welcome to Tagveda! You can mute me anytime. We build websites, mobile apps and AI tools. Scroll down to try our projects right inside the laptop."
          >
            <p className={s.kicker}>Software studio · Navi Mumbai</p>
            <h1>
              Websites, apps
              <br />
              and <em>practical AI.</em>
            </h1>
            <p className={s.lead}>
              Tagveda builds customer portals, mobile apps and AI tools that
              help your team handle orders, answer questions and automate
              routine work.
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
