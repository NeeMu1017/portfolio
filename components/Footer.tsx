import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="relative z-10 overflow-hidden border-t border-line px-5 pt-16 pb-8 sm:px-8">
      <p
        aria-hidden
        className="display outline-text pointer-events-none text-center text-[17vw] leading-none whitespace-nowrap italic select-none"
      >
        {profile.name}
      </p>
      <div className="mx-auto mt-8 flex max-w-6xl flex-wrap justify-between gap-4 font-mono text-xs text-muted">
        <span>© {profile.name}</span>
        <span>Physics × Code · Built with Next.js & Three.js</span>
      </div>
    </footer>
  );
}
