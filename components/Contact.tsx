import Section from "./Section";
import { profile } from "@/data/profile";

export default function Contact() {
  const { email, github, githubLabel, location } = profile.contact;

  return (
    <Section id="contact" eyebrow="07 · Contact" title="Let's work together">
      <div className="panel grid gap-8 p-8 md:grid-cols-[1.4fr_1fr] md:p-10">
        <div>
          <p className="max-w-md text-muted">
            Open to roles that combine physics, data accuracy and software. The quickest way to
            reach me is email.
          </p>
          <a
            href={`mailto:${email}`}
            className="mt-8 inline-block rounded-full bg-accent px-7 py-3 text-sm font-semibold text-bg transition hover:brightness-110"
          >
            Say hello
          </a>
        </div>
        <dl className="space-y-5 text-sm">
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-accent">Email</dt>
            <dd className="mt-1">
              <a href={`mailto:${email}`} className="hover:text-accent">
                {email}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-accent">GitHub</dt>
            <dd className="mt-1">
              <a href={github} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {githubLabel}
              </a>
            </dd>
          </div>
          <div>
            <dt className="font-mono text-xs uppercase tracking-widest text-accent">Location</dt>
            <dd className="mt-1">{location}</dd>
          </div>
        </dl>
      </div>
    </Section>
  );
}
