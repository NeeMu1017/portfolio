import Section from "./Section";
import { profile } from "@/data/profile";

export default function Skills() {
  return (
    <Section id="skills" eyebrow="03 · Skills" title="Tools I work with">
      <div className="space-y-10">
        {profile.skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 font-mono text-sm uppercase tracking-widest text-muted">
              {group.title}
            </h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="panel flex min-h-24 items-center justify-center p-4 text-center text-sm font-medium"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
