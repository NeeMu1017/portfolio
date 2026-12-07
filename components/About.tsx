import Section from "./Section";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <Section id="about" eyebrow="01 · About" title="A physicist who writes code">
      <div className="grid gap-8 md:grid-cols-[1.6fr_1fr]">
        <div className="panel space-y-4 p-6 text-muted sm:p-8">
          {profile.about.map((para) => (
            <p key={para} className="leading-relaxed">
              {para}
            </p>
          ))}
        </div>
        <ul className="grid gap-4">
          {profile.highlights.map((h) => (
            <li key={h.label} className="panel p-5">
              <p className="text-2xl font-bold text-accent">{h.value}</p>
              <p className="mt-1 text-sm text-muted">{h.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
