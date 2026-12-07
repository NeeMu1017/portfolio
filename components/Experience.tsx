import Section from "./Section";
import Timeline from "./Timeline";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="04 · Experience" title="Where I've worked">
      <div className="max-w-3xl">
        <Timeline items={profile.experience} />
      </div>
    </Section>
  );
}
