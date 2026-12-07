import type { CSSProperties } from "react";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { skillIcons } from "./icons";
import { profile } from "@/data/profile";

export default function Skills() {
  const techs = profile.skillGroups
    .filter((g) => g.title !== "Working style")
    .flatMap((g) => g.skills);
  const strip = [...techs, ...techs];

  return (
    <Section id="skills" heading={profile.sections.skills}>
      {/* Infinite logo strip */}
      <div
        data-reveal
        className="relative -mx-5 mb-16 overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)] sm:-mx-8"
      >
        <div className="marquee-track flex w-max gap-12" style={{ ["--marquee-speed" as string]: "35s" }}>
          {strip.map((s, i) => {
            const meta = skillIcons[s.icon];
            if (!meta) return null;
            const { Icon, color } = meta;
            return (
              <span key={i} className="flex items-center gap-3 text-muted">
                <Icon className="text-3xl" style={{ color }} />
                <span className="font-mono text-sm whitespace-nowrap">{s.name}</span>
              </span>
            );
          })}
        </div>
      </div>

      <div className="space-y-14">
        {profile.skillGroups.map((group) => (
          <div key={group.title}>
            <h3
              data-reveal
              className="mb-5 flex items-center gap-4 font-mono text-xs uppercase tracking-[0.3em] text-muted"
            >
              {group.title}
              <span className="h-px flex-1 bg-line" />
              <span className="text-accent">{String(group.skills.length).padStart(2, "0")}</span>
            </h3>
            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {group.skills.map((skill) => {
                const meta = skillIcons[skill.icon];
                const Icon = meta?.Icon;
                const color = meta?.color ?? "#22d3ee";
                return (
                  <li key={skill.name} data-reveal>
                    <TiltCard
                      glow={color}
                      max={12}
                      className="panel group flex h-full min-h-36 flex-col items-center justify-center gap-4 p-5 text-center"
                      style={{ "--brand": color } as CSSProperties}
                    >
                      <span className="relative flex h-14 w-14 items-center justify-center">
                        <span className="absolute inset-0 rounded-full bg-[var(--brand)] opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-40" />
                        {Icon && (
                          <Icon className="relative text-[2.6rem] text-[var(--brand)] opacity-85 drop-shadow-[0_0_12px_color-mix(in_srgb,var(--brand)_35%,transparent)] transition duration-500 group-hover:scale-115 group-hover:-rotate-6 group-hover:opacity-100" />
                        )}
                      </span>
                      <span className="text-sm font-medium">{skill.name}</span>
                    </TiltCard>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
