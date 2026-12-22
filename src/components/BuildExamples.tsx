"use client";
import { useState } from "react";
import {
  CalendarDays,
  ClipboardCheck,
  AudioLines,
  ScanLine,
  ArrowUpRight,
  Check,
} from "lucide-react";
import Link from "next/link";
import s from "./BuildExamples.module.css";

const examples = [
  {
    name: "Bookings",
    icon: CalendarDays,
    goal: "Let customers book without a phone call",
    problem:
      "A customer asks for a Saturday appointment. Your receptionist checks a spreadsheet, messages a colleague and calls back. By then the slot is gone.",
    flow: ["Choose a service", "Reserve a time", "Send confirmation"],
    first:
      "Start with one location. Customers see available times and can reschedule. Staff can block a holiday or add a walk-in from the same calendar.",
    test: "Try booking the last slot from two phones at once. Only one customer should get a confirmation.",
  },
  {
    name: "Operations",
    icon: ClipboardCheck,
    goal: "See which orders need attention",
    problem:
      "Sales takes an order over chat. The warehouse packs it, but the delivery team never sees the address change. Everyone has a different version of the order.",
    flow: ["Record the order", "Assign a driver", "Confirm delivery"],
    first:
      "Give sales, warehouse staff and drivers one order history. Each role sees the fields it needs. A manager can filter by owner, delivery date or overdue status.",
    test: "Change the address after packing. Check that the driver sees the latest address and the manager can see who changed it.",
  },
  {
    name: "Voice AI",
    icon: AudioLines,
    goal: "Find the promise in a long call",
    problem:
      "A customer remembers a delivery promise from last week. Support has the recording, but listening to an entire call takes time.",
    flow: ["Transcribe audio", "Find the promise", "Review the clip"],
    first:
      "Start with a set of approved recordings. A search result links to the matching timestamp, so a reviewer can hear the original words before replying.",
    test: "Use calls with background noise, mixed languages and similar dates. Compare each result against a human review and flag uncertain matches.",
  },
  {
    name: "Computer vision",
    icon: ScanLine,
    goal: "Count packages as they leave the line",
    problem:
      "A package can appear in dozens of camera frames. If you add every detection together, one shipment looks much larger than it is.",
    flow: ["Detect a package", "Track its ID", "Count a crossing"],
    first:
      "Test one camera angle on recorded footage. Show a count alongside the video and let a supervisor review crossings where packages overlap.",
    test: "Compare the total with a manual count. Include a stopped belt, two touching boxes and a package that moves backwards.",
  },
];
const questions = [
  [
    "Can we start with just one feature?",
    "Yes. Pick one task that costs your team time and one person who can test it. For an order dashboard, that might mean helping a dispatcher spot late deliveries before adding route planning.",
  ],
  [
    "Can you connect software we already use?",
    "We first check which systems offer an API, a file export or a test environment. A sample spreadsheet with fictional data is often enough to map fields and decide how updates should move between systems.",
  ],
  [
    "What determines the cost and timeline?",
    "The number of user roles, integrations, platforms and approval steps all affect the scope. For AI features, the quality of example data and the amount of review needed also matter. We can separate the first release from later additions.",
  ],
  [
    "What should I bring to the first call?",
    "Bring an example of the task, a list of the people involved and what a good result looks like. A sketch or a short walkthrough works well. Remove customer details, passwords and private records first.",
  ],
  [
    "What happens after launch?",
    "We walk through the main workflows with your team and share documentation. Before launch, agree on who manages hosting, accounts, backups and follow-up changes so each responsibility has an owner.",
  ],
];
export function BuildExamples() {
  const [active, set] = useState(0);
  const item = examples[active];
  return (
    <>
      <section
        className={"shell band " + s.wrap}
        data-guide={item.goal + ". " + item.first + " " + item.test}
      >
        <p className="eyebrow">Project planning</p>
        <h2 className="display">What could we build for you?</h2>
        <div className={s.layout}>
          <div className={s.tabs}>
            {examples.map(({ icon: Icon, name }, i) => (
              <button
                key={name}
                aria-pressed={active === i}
                onClick={() => set(i)}
              >
                <Icon size={20} />
                {name}
              </button>
            ))}
          </div>
          <article key={active} className={s.story}>
            <h3>{item.goal}</h3>
            <p>{item.problem}</p>
            <ol>
              {item.flow.map((text, i) => (
                <li key={text}>
                  <b>0{i + 1}</b>
                  {text}
                </li>
              ))}
            </ol>
            <div className={s.columns}>
              <div>
                <h4>First release</h4>
                <p>{item.first}</p>
              </div>
              <div>
                <h4>
                  <Check size={18} />
                  How to test it
                </h4>
                <p>{item.test}</p>
              </div>
            </div>
            <Link href="/contact">
              Discuss a similar project <ArrowUpRight size={18} />
            </Link>
          </article>
        </div>
      </section>
      <section
        className={"shell band " + s.faq}
        data-guide="Planning a project? A sketch or a short walkthrough is enough for a first conversation. These answers cover integrations, costs and what happens after launch."
      >
        <div>
          <p className="eyebrow">Before we start</p>
          <h2 className="display">Common questions</h2>
        </div>
        <div>
          {questions.map(([q, a]) => (
            <details name="planning" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
