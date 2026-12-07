import type { TimelineItem } from "@/data/profile";

/** Vertical timeline used by Experience and Education. */
export default function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="relative ml-2 border-l border-accent/30">
      {items.map((item) => (
        <li key={item.title + item.period} className="relative mb-10 pl-8 last:mb-0">
          <span className="absolute top-2 -left-[7px] h-3 w-3 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
          <div className="panel p-6">
            <p className="font-mono text-xs text-accent">{item.period}</p>
            <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
            <p className="text-sm text-muted">{item.place}</p>
            {item.points && (
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted marker:text-accent">
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}
