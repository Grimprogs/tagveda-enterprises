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
    <section className="shell band" data-guide="We plan the scope with you, share working features and help you launch.">
      <p className="eyebrow">Our process</p>
      <h2 className="display">From first call to launch</h2>
      <ol className="phases">
        {phases.map(([title, description], i) => (
          <li key={title}>
            <span>0{i + 1}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
