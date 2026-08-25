import { TrendingDown, Leaf, Users, CalendarClock } from "lucide-react";
import { SectionHead } from "./section-head";

const METRICS = [
  { value: "↓40%", label: "Stock-outs", note: "Fewer dishes 86'd mid-service", gain: true, Icon: TrendingDown },
  { value: "↓15%", label: "Food waste", note: "Less product into the bin", gain: true, Icon: Leaf },
  { value: "11", label: "In pipeline", note: "Restaurants queued to onboard", gain: false, Icon: Users },
  { value: "3", label: "Months live", note: "Continuous service data", gain: false, Icon: CalendarClock },
];

export function Metrics() {
  return (
    <section id="proof" aria-labelledby="metrics-heading" className="border-b hair">
      <SectionHead
        id="metrics-heading"
        index="002 — Evidence"
        title="What the pilot moved"
        aside="Lisbon · three months of service"
      />

      <div className="grid border-t hair sm:grid-cols-2 lg:grid-cols-4">
        {METRICS.map((m) => (
          <article
            key={m.label}
            className="border-b hair px-6 py-14 text-center sm:px-8 lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <m.Icon
              aria-hidden
              strokeWidth={1.25}
              className={`mx-auto mb-7 size-7 ${
                m.gain ? "text-lime" : "text-bone-soft"
              }`}
            />
            <p
              className={`display text-[clamp(3rem,6vw,4.75rem)] ${
                m.gain ? "text-lime" : "text-bone"
              }`}
            >
              {m.value}
            </p>
            <h3 className="mt-6 display-caps text-base tracking-[0.16em]">
              {m.label}
            </h3>
            <p className="mx-auto mt-4 max-w-[24ch] text-sm leading-relaxed text-bone-soft">
              {m.note}
            </p>
          </article>
        ))}
      </div>

      {/* One pilot, still being validated — stated plainly rather than
          letting the big numbers imply proof. */}
      <p className="border-t hair px-5 py-6 text-center label text-bone-soft sm:px-8">
        Source: K—System Lisbon pilot · Independent validation in progress
      </p>
    </section>
  );
}
