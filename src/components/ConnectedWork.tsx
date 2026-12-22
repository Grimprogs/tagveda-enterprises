"use client";
import { useState } from "react";
import {
  ArrowUpRight,
  ScanBarcode,
  Camera,
  Thermometer,
  Server,
  MonitorCheck,
  RotateCcw,
} from "lucide-react";
import Link from "next/link";
import s from "./ConnectedWork.module.css";

const cases = [
  {
    name: "Warehouse",
    title: "Scan a parcel. Update the order.",
    icon: ScanBarcode,
    device: "Barcode scanner",
    rule: "Match order ID",
    result: "Dispatch board",
    count: "Parcels packed",
    unit: "of 40",
    start: 27,
    action: "Scan next parcel",
    event: "Parcel matched · ready for dispatch",
    copy: "A packing station sends each barcode to the order system. The software checks the item against the packing list and updates dispatch. A repeated scan should never add a second parcel.",
    test: "Scan one label twice, then disconnect the scanner. Check that the count stays correct and the operator sees how to reconnect.",
  },
  {
    name: "Production",
    title: "Count what crosses the line.",
    icon: Camera,
    device: "Line camera",
    rule: "Track each box",
    result: "Shift report",
    count: "Boxes counted",
    unit: "this shift",
    start: 126,
    action: "Move a box",
    event: "Tracked box crossed the line",
    copy: "A camera watches a conveyor. A computer processes the video and follows each box across frames. The shift supervisor sees the count and can review uncertain crossings.",
    test: "Compare the count with a manual tally while the belt stops, starts and carries two boxes close together.",
  },
  {
    name: "Equipment",
    title: "Catch a change in temperature.",
    icon: Thermometer,
    device: "Temperature sensor",
    rule: "Check threshold",
    result: "Operator alerts",
    count: "Sensor reading",
    unit: "°C",
    start: 23,
    action: "Raise temperature",
    event: "Reading logged · within range",
    copy: "A sensor sends readings to a local gateway. When a reading crosses the configured limit, the dashboard flags the equipment for inspection. This simulation uses an example limit of 25°C.",
    test: "Simulate a high reading and a missing signal. Verify that the operator can tell a temperature alert from a disconnected sensor.",
  },
];
export function ConnectedWork() {
  const [selected, choose] = useState(0),
    [events, set] = useState(0);
  const item = cases[selected],
    value = item.start + events;
  const alert = selected === 2 && value > 25;
  return (
    <section
      id="hardware"
      className={"shell band " + s.section}
      data-guide={item.title + " " + item.copy}
    >
      <p className="eyebrow">Hardware integration · Software development</p>
      <h2 className="display">From the device to the dashboard</h2>
      <p className={s.intro}>
        Try a sample workflow. Choose a setting, trigger an event and see what
        your team would see on screen.
      </p>
      <div className={s.tabs}>
        {cases.map(({ name, icon: Icon }, i) => (
          <button
            key={name}
            aria-pressed={selected === i}
            onClick={() => {
              choose(i);
              set(0);
            }}
          >
            <Icon size={20} />
            {name}
          </button>
        ))}
      </div>
      <div className={s.layout}>
        <article>
          <h3>{item.title}</h3>
          <p>{item.copy}</p>
          <h4>What we test on site</h4>
          <p>{item.test}</p>
          <Link href="/contact?service=Hardware%20%26%20IT%20Services">
            Plan a hardware integration <ArrowUpRight size={18} />
          </Link>
        </article>
        <div className={s.panel}>
          <small>Interactive simulation</small>
          <ol key={selected + "-" + events}>
            {[item.icon, Server, MonitorCheck].map((Icon, i) => (
              <li key={i}>
                <span>
                  <Icon strokeWidth={1.6} />
                </span>
                {[item.device, item.rule, item.result][i]}
              </li>
            ))}
          </ol>
          <div className={s.output} aria-live="polite">
            <div>
              {item.count}
              <div>
                <strong>{value}</strong> {item.unit}
              </div>
            </div>
            <span data-alert={alert}>
              {alert
                ? "Above 25°C · inspect equipment"
                : events
                  ? item.event
                  : "Waiting for input"}
            </span>
          </div>
          <div className={s.controls}>
            <button disabled={events >= 13} onClick={() => set(events + 1)}>
              {item.action}
            </button>
            <button onClick={() => set(0)}>
              <RotateCcw size={16} />
              Reset
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
