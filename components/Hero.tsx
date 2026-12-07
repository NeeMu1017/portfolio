import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section
      id="top"
      className="flex min-h-svh items-center px-5 pt-24 pb-16 sm:px-8"
    >
      <div className="mx-auto w-full max-w-6xl">
        <p className="font-mono text-xs uppercase tracking-[0.35em] text-accent">
          Physics × Code
        </p>
        <h1 className="mt-5 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
        <p className="mt-5 max-w-2xl text-lg text-text/90 sm:text-xl">{profile.title}</p>
        <p className="mt-4 max-w-xl text-muted">{profile.tagline}</p>

        <div className="mt-10 flex flex-wrap gap-4">
          <a
            href="#experience"
            className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-bg transition hover:brightness-110"
          >
            View Work
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="rounded-full border border-accent/60 px-6 py-3 text-sm font-semibold text-accent transition hover:bg-accent/10"
          >
            Download Resume
          </a>
        </div>
      </div>
    </section>
  );
}
