import Section from "./Section";
import { profile } from "@/data/profile";

export default function Physics() {
  return (
    <Section id="physics" eyebrow="02 · Knowledge" title="Physics & Measurement">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profile.physics.map((item, i) => (
          <li key={item.title} className="panel p-6">
            <span className="font-mono text-xs text-accent">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-3 font-semibold leading-snug">{item.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
