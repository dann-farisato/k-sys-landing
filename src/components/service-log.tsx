import { SectionHead } from "./section-head";

const LOG = [
  { n: "05", entry: "Margins — plate-level gross profit", state: "Building" },
  { n: "04", entry: "Dublin onboarding — first Irish kitchen", state: "Next" },
  { n: "03", entry: "Forecasting engine — 14-day horizon", state: "Live" },
  { n: "02", entry: "Closed beta — 11 restaurants queued", state: "Full" },
  { n: "01", entry: "Lisbon pilot — first service on K—System", state: "Live" },
];

const STATE: Record<string, string> = {
  Live: "text-orange",
  Building: "text-lemon",
  Next: "text-bone-soft",
  Full: "text-bone-soft line-through",
};

export function ServiceLog() {
  return (
    <section aria-labelledby="log-heading" className="border-b hair">
      <SectionHead
        id="log-heading"
        index="004 — Record"
        title="Service log"
        aside="Updated weekly"
      />

      <ul className="border-t hair">
        {LOG.map((row) => (
          <li
            key={row.n}
            className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-5 border-b hair px-5 py-6 transition-colors duration-500 last:border-b-0 hover:bg-night-2 sm:grid-cols-[4rem_1fr_9rem] sm:px-8"
          >
            <span className="label text-bone-soft">{row.n}</span>
            <span className="display-caps text-base tracking-[0.08em] sm:text-xl">
              {row.entry}
            </span>
            <span className={`text-right label ${STATE[row.state]}`}>
              {row.state}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
