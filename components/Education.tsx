import Section from "./Section";
import Timeline from "./Timeline";
import { profile } from "@/data/profile";

export default function Education() {
  return (
    <Section id="education" eyebrow="06 · Education" title="Education">
      <div className="max-w-3xl">
        <Timeline items={profile.education} />
      </div>
    </Section>
  );
}
