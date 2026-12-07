import TiltCard from "./TiltCard";
import type { TimelineItem } from "@/data/profile";

/** Vertical timeline used by Experience and Education. The line fills as you scroll. */
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative">
      <span className="absolute top-0 bottom-0 left-[7px] w-px bg-line" />
      <span
        data-line
        className="absolute top-0 bottom-0 left-[7px] w-px origin-top bg-gradient-to-b from-accent via-accent to-accent-2 shadow-[0_0_12px_var(--accent)]"
      />
      <ol className="space-y-10">
        {items.map((item) => (
          <li key={item.title + item.period} data-reveal className="relative pl-10">
            <span className="absolute top-7 left-0 flex h-[15px] w-[15px] items-center justify-center">
              <span className="absolute h-full w-full animate-ping rounded-full bg-accent/40" />
              <span className="h-[15px] w-[15px] rounded-full border-2 border-accent bg-bg" />
            </span>
            <TiltCard max={4} className="panel p-6 sm:p-8">
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="display text-3xl sm:text-4xl">{item.title}</h3>
                <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 font-mono text-xs text-accent">
                  {item.period}
                </span>
              </div>
              <p className="mt-2 text-muted">{item.place}</p>
              {item.points && (
                <ul className="mt-6 grid gap-3 text-sm leading-relaxed text-muted sm:grid-cols-2">
                  {item.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </TiltCard>
          </li>
        ))}
      </ol>
    </div>
  );
}
