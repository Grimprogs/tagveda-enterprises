import { CAPABILITY_MATRIX } from "@/lib/site-data";
export function CapabilitiesMatrixSection() {
  return (
    <section className="soft" data-guide="Expand a category to see the tools we use for apps, databases, AI and hosting.">
      <div className="shell band split-page">
        <div>
          <p className="eyebrow">Technology</p>
          <h2 className="display">Inside our toolkit</h2>
        </div>
        <div>
          {CAPABILITY_MATRIX.map((group) => (
            <details className="fold" key={group.category}>
              <summary>{group.category}</summary>
              <ul className="chips">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
