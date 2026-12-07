import { LuArrowUpRight, LuGithub, LuMail, LuMapPin } from "react-icons/lu";
import Section from "./Section";
import TiltCard from "./TiltCard";
import { profile } from "@/data/profile";

export default function Contact() {
  const { email, github, githubLabel, location } = profile.contact;
  const links = [
    { label: "Email", value: email, href: `mailto:${email}`, Icon: LuMail },
    { label: "GitHub", value: githubLabel, href: github, Icon: LuGithub },
    { label: "Location", value: location, Icon: LuMapPin },
  ];

  return (
    <Section id="contact" heading={profile.sections.contact}>
      <div className="grid gap-10 md:grid-cols-[1.3fr_1fr] md:gap-16">
        <div data-reveal>
          <p className="max-w-md text-lg leading-relaxed text-muted">{profile.contactIntro}</p>
          <a
            href={`mailto:${email}`}
            className="group mt-10 inline-flex items-center gap-4 rounded-full bg-accent py-3 pr-3 pl-8 text-base font-semibold text-bg shadow-[0_0_50px_-10px_var(--accent)] transition hover:shadow-[0_0_70px_-6px_var(--accent)]"
          >
            Say hello
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-bg text-accent transition-transform duration-300 group-hover:rotate-45">
              <LuArrowUpRight className="text-xl" />
            </span>
          </a>
        </div>

        <ul className="space-y-4">
          {links.map(({ label, value, href, Icon }) => {
            const body = (
              <TiltCard max={5} className="panel group flex items-center gap-5 p-5">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-xl text-accent transition group-hover:bg-accent group-hover:text-bg">
                  <Icon />
                </span>
                <span className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-[0.25em] text-muted">{label}</span>
                  <span className="block truncate text-base">{value}</span>
                </span>
                {href && (
                  <LuArrowUpRight className="ml-auto shrink-0 text-muted transition group-hover:rotate-45 group-hover:text-accent" />
                )}
              </TiltCard>
            );
            return (
              <li key={label} data-reveal>
                {href ? (
                  <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    {body}
                  </a>
                ) : (
                  body
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
