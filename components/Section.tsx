import type { ReactNode } from "react";

type Props = {
  id: string;
  heading: { eyebrow: string; title: string; accent: string };
  children: ReactNode;
};

/** Shared wrapper: consistent spacing + editorial heading for every section. */
export default function Section({ id, heading, children }: Props) {
  return (
    <section id={id} className="relative scroll-mt-24 px-5 py-28 sm:px-8 md:py-40">
      <div className="mx-auto max-w-6xl">
        <p
          data-reveal
          className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-accent"
        >
          <span className="h-px w-10 bg-accent/60" />
          {heading.eyebrow}
        </p>
        <h2 data-reveal className="display mt-6 text-5xl sm:text-6xl md:text-7xl">
          {heading.title} <span className="text-gradient pr-1">{heading.accent}</span>
        </h2>
        <div className="mt-14 md:mt-20">{children}</div>
      </div>
    </section>
  );
}
