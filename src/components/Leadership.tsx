"use client";
import { Particles } from "./Particles";
import { SiteGuide } from "./SiteGuide";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Code2, Compass } from "lucide-react";
import { COMPANY } from "@/lib/site-data";
import s from "./Leadership.module.css";

const profiles = [
  {
    id: "anurag",
    name: COMPANY.ceo,
    role: "Chief Executive Officer",
    focus: "Product & strategy",
    icon: Compass,
    bio: "Anurag leads Tagveda’s business and product direction. His background in full-stack development helps him translate a client’s day-to-day problem into a first release their team can try.",
    details:
      "Anurag studies Information Technology at Thakur College of Engineering and Technology in Mumbai. His work spans web and mobile development, voice interfaces and AI-assisted tools. He also brings experience leading student initiatives as Vice President of SORT.",
    ask: "What should the first version do, and how will we know it helps?",
  },
  {
    id: "aniket",
    name: COMPANY.cto,
    role: "Chief Technology Officer",
    focus: "Engineering & architecture",
    icon: Code2,
    bio: "Aniket leads technology at Tagveda. His focus is how each part of a product fits together, from the screens people use to the services and databases running behind them.",
    details:
      "For a team adopting new software, the engineering questions often start with the tools already in place. Aniket’s role covers how those systems connect, who can access the data and how the team can maintain the product after launch.",
    ask: "How can we connect this to our existing systems and handle more users?",
  },
];
const cases = [
  [
    "ZTasks",
    "Task approvals",
    "A manager needs to see which assignments are waiting for approval without checking a group chat.",
    "Give each person a task list and show managers the items that need a decision.",
    "Use database permissions to limit access by role and trigger a notification when a task is ready.",
    "https://project-lilt.vercel.app",
  ],
  [
    "DevInterview.AI",
    "Voice interviews",
    "A developer wants to practice explaining their solution while writing code.",
    "Keep the editor and the interviewer together so the candidate can talk without leaving the exercise.",
    "Connect browser audio to the voice model, animate the avatar and provide a fallback if the live session drops.",
    "https://devinterviewbot.vercel.app",
  ],
  [
    "Builder ID",
    "Event registration",
    "An event team wants to keep the registration line moving while attendees upload photos.",
    "Let attendees choose a frame and review a preview before sharing their badges.",
    "Queue large image uploads so the next registration can start while the previous photo is processed.",
    "https://goa-beige.vercel.app",
  ],
  [
    "Attendance",
    "Previous role · Attendance and reporting",
    "How can staff check people in on different phones and review attendance later?",
    "Contributions included mobile check-in and a reporting dashboard so staff could see attendance patterns after each session.",
    "The work covered scanner support for QR codes and barcodes across devices, persistent sessions and dashboard charts.",
    "",
  ],
];
export function Leadership() {
  const [index, setIndex] = useState(0);
  const [name, topic, need, product, engineering, url] = cases[index];
  return (
    <>
      <section
        className="band"
        data-team=""
        data-guide="Anurag plans what to build. Aniket designs how it works. Open either profile to learn more."
      >
        <Particles light />
        <div className="shell">
          <div className={s.intro}>
            <div>
              <p className="eyebrow">Leadership</p>
              <h2 className="display">The people behind Tagveda</h2>
            </div>
            <div className={s.dock}>
              <SiteGuide inline />
            </div>
          </div>
          <div className={s.people}>
            {profiles.map(
              ({ name, id, role, focus, icon: Icon, bio, details, ask }) => (
                <article key={id}>
                  <div className={s.identity}>
                    <div className={s.picture} data-person={id}>
                      <Image
                        src={"/team/" + id + ".webp"}
                        alt={name}
                        width={id === "aniket" ? 200 : 800}
                        height={id === "aniket" ? 200 : 800}
                        unoptimized
                      />
                    </div>
                    <div>
                      <span className={s.focus}>
                        <Icon size={16} />
                        {focus}
                      </span>
                      <h3>{name}</h3>
                      <strong>{role}</strong>
                    </div>
                  </div>
                  <div className={s.bio}>
                    <p>{bio}</p>
                    <details>
                      <summary>More about {name.split(" ")[0]}</summary>
                      <p>{details}</p>
                      <blockquote>
                        <b>Ask {name.split(" ")[0]}</b>
                        {ask}
                      </blockquote>
                      <Link href="/contact" className="inline-action">
                        Discuss your project <ArrowUpRight size={17} />
                      </Link>
                    </details>
                  </div>
                </article>
              ),
            )}
          </div>
        </div>
      </section>
      <section className={s.cases} data-guide={need + " " + product}>
        <div className="shell band">
          <p className="eyebrow">Inside our work</p>
          <h2 className="display">One problem, two perspectives</h2>
          <div className={s.tabs}>
            {cases.map(([title], i) => (
              <button
                key={title}
                aria-pressed={i === index}
                onClick={() => setIndex(i)}
              >
                {title}
              </button>
            ))}
          </div>
          <div className={s.example} key={name} aria-live="polite">
            <div>
              <small>{topic}</small>
              <h3>{need}</h3>
              {url && (
                <a href={url} target="_blank" rel="noopener noreferrer">
                  Explore {name} <ArrowUpRight size={17} />
                </a>
              )}
            </div>
            <div>
              <h4>Product decision</h4>
              <p>{product}</p>
              <h4>Engineering decision</h4>
              <p>{engineering}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
