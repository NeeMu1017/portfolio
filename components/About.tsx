import Section from "./Section";
import TiltCard from "./TiltCard";
import { profile } from "@/data/profile";

export default function About() {
  const [lead, ...rest] = profile.about;

  return (
    <Section id="about" heading={profile.sections.about}>
      <div className="grid gap-12 md:grid-cols-[1.5fr_1fr] md:gap-16">
        <div>
          <p data-reveal className="display text-3xl leading-[1.2] tracking-[-0.02em] text-text sm:text-4xl">
            {lead}
          </p>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted">
            {rest.map((para) => (
              <p key={para} data-reveal>
                {para}
              </p>
            ))}
          </div>
        </div>
        <ul className="grid content-start gap-4">
          {profile.highlights.map((h) => (
            <li key={h.label} data-reveal>
              <TiltCard className="panel p-6">
                <p className="display text-5xl text-gradient">{h.value}</p>
                <p className="mt-2 font-mono text-xs uppercase tracking-widest text-muted">{h.label}</p>
              </TiltCard>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
