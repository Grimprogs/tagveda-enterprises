const examples = [
  "Map how a manager assigns work today and where requests get lost.",
  "Sketch the task board and agree on who can edit, approve and close a task.",
  "Test the first version with a manager and a team member using different permissions.",
  "Check notifications on real devices and give the team a guide to managing accounts.",
];
const phases = [
  [
    "Discovery",
    "Show us where work slows down. We’ll identify the users, the problem and a way to measure improvement.",
  ],
  [
    "Planning",
    "Review the key screens, project scope and milestones before development starts.",
  ],
  [
    "Development",
    "Try working features, share feedback and check how the software fits your workflow.",
  ],
  [
    "Launch",
    "We deploy the software, check that it runs correctly and hand over the documentation.",
  ],
];
export function ProcessSection() {
  return (
    <section
      className="shell band"
      data-guide="First, we map out how your team works. Then we agree on the screens, build a version you can test, and help your team launch. Open any task app example to see what happens at that stage."
    >
      <p className="eyebrow">Our process</p>
      <h2 className="display">From first call to launch</h2>
      <ol className="phases">
        {phases.map(([title, description], i) => (
          <li key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <details>
              <summary>Task app example</summary>
              <p>{examples[i]}</p>
            </details>
          </li>
        ))}
      </ol>
    </section>
  );
}
