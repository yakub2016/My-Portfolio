import { FiArrowUp } from "react-icons/fi";
import { profile } from "@/lib/data";
import LocalTime from "./LocalTime";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Integrations", href: "#integrations" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/5">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-10 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div className="max-w-sm">
            <div className="text-2xl font-semibold text-white">
              {profile.firstName}
              <span className="text-primary-400">.</span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-neutral-400">{profile.tagline}</p>
            <div className="mt-5 flex items-center gap-2 font-mono text-xs text-neutral-500">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary-400 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary-400" />
              </span>
              {profile.location} · <LocalTime /> IST
            </div>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-10 gap-y-3 text-sm sm:grid-cols-3">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-neutral-400 transition-colors hover:text-white">
                {l.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 self-start rounded-full px-4 py-2.5 text-sm text-neutral-200 glass transition hover:text-white md:self-auto"
          >
            <FiArrowUp className="transition-transform group-hover:-translate-y-0.5" /> Back to top
          </a>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 text-xs text-neutral-500 sm:flex-row">
          <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
          <span>
            Built with <span className="text-neutral-300">Next.js</span>, <span className="text-neutral-300">TypeScript</span>{" "}
            &amp; <span className="text-neutral-300">Framer Motion</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
