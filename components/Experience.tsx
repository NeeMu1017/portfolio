import Section from "./Section";
import Timeline from "./Timeline";
import { profile } from "@/data/profile";

export default function Experience() {
  return (
    <Section id="experience" heading={profile.sections.experience}>
      <div className="max-w-4xl">
        <Timeline items={profile.experience} />
      </div>
    </Section>
  );
}
