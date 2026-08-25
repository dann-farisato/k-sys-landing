import { ArrowUpRight, Mail } from "lucide-react";
import { Wordmark } from "./wordmark";

const COLUMNS = [
  {
    title: "System",
    links: [
      { label: "Modules", href: "#modules" },
      { label: "Pricing", href: "#pricing" },
      { label: "Book a demo", href: "#demo" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@k-system.io", href: "mailto:hello@k-system.io" },
      { label: "Pitch deck", href: "https://ksys-pitch-deck.web.app" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer>
      {/* Oversized wordmark marquee — the reference's closing move. */}
      <div className="overflow-hidden border-b hair py-10">
        <div className="marquee-track flex w-max">
          {[0, 1].map((run) => (
            <div key={run} className="flex shrink-0" aria-hidden={run === 1}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="display-caps whitespace-nowrap px-8 text-[clamp(3rem,8vw,7rem)] text-bone/25"
                >
                  <Wordmark /> <span className="text-orange/50">·</span>{" "}
                  Restaurant Intelligence{" "}
                  <span className="text-orange/50">·</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-14 px-5 py-20 sm:px-8 lg:grid-cols-[1.6fr_1fr_1fr]">
        <div>
          <Wordmark className="block text-3xl" />
          <p className="mt-7 max-w-sm editorial text-lg leading-relaxed text-bone-soft">
            Restaurant intelligence for fine dining.
          </p>
          <p className="mt-10 label text-bone-soft">
            Lisbon <span className="text-orange">→</span> Dublin{" "}
            <span className="text-orange">→</span> London{" "}
            <span className="text-orange">→</span> EU
          </p>
        </div>

        {COLUMNS.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="label text-bone-soft">{col.title}</h2>
            <ul className="mt-8 space-y-5">
              {col.links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="group inline-flex items-center gap-2 display-caps text-sm tracking-[0.12em] transition-colors hover:text-orange"
                    {...(l.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                  >
                    {l.href.startsWith("mailto:") && (
                      <Mail aria-hidden strokeWidth={1.5} className="size-4" />
                    )}
                    <span className="draw">{l.label}</span>
                    {l.href.startsWith("http") && (
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.5}
                        className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>

      <div className="flex flex-col gap-3 border-t hair px-5 py-7 label text-bone-soft sm:flex-row sm:justify-between sm:px-8">
        <span>© {new Date().getFullYear()} K—System</span>
        <span>Multi-tenant restaurant management system</span>
      </div>
    </footer>
  );
}
