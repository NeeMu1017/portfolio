import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-line px-5 py-8 text-center text-xs text-muted">
      © {profile.name} · Built with Next.js
    </footer>
  );
}
