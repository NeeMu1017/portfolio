import Section from "./Section";
import TiltCard from "./TiltCard";
import { physicsIcons } from "./icons";
import { profile } from "@/data/profile";

export default function Physics() {
  return (
    <Section id="physics" heading={profile.sections.physics}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {profile.physics.map((item, i) => {
          const Icon = physicsIcons[item.icon];
          return (
            <li key={item.title} data-reveal className="h-full">
              <TiltCard className="panel group relative h-full overflow-hidden p-6">
                <span className="display outline-text pointer-events-none absolute -top-3 right-3 text-7xl transition-colors duration-500 group-hover:text-accent/10">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-accent/30 bg-accent/10 text-2xl text-accent transition duration-500 group-hover:scale-110 group-hover:rotate-[-8deg] group-hover:bg-accent group-hover:text-bg group-hover:shadow-[0_0_30px_-4px_var(--accent)]">
                  {Icon && <Icon />}
                </span>
                <h3 className="relative mt-6 text-lg leading-snug font-semibold">{item.title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
              </TiltCard>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
