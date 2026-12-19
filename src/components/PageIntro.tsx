import { Particles } from "./Particles";
import { IntroArt } from "./IntroArt";
import type { ReactNode } from "react";
export function PageIntro({
  label,
  title,
  accent,
  children,
}: {
  label: string;
  title: string;
  accent: string;
  children: ReactNode;
}) {
  return (
    <section
      className="page-intro"
      data-guide={typeof children === "string" ? children : label}
    >
      <Particles />
      <div className="shell">
        <p className="eyebrow">{label}</p>
        <h1>
          {title} <em>{accent}</em>
        </h1>
        <p>{children}</p>
        <div className="orbital" aria-hidden="true">
          <IntroArt
            variant={
              label.startsWith("About")
                ? "about"
                : label.startsWith("Contact")
                  ? "contact"
                  : "services"
            }
          />
          <i />
          <i />
          <i />
        </div>
      </div>
    </section>
  );
}
