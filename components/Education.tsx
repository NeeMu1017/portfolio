import Section from "./Section";
import Timeline from "./Timeline";
import { profile } from "@/data/profile";

export default function Education() {
  return (
    <Section id="education" heading={profile.sections.education}>
      <div className="max-w-4xl">
        <Timeline items={profile.education} />
      </div>
    </Section>
  );
}
