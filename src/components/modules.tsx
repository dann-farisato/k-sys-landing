import {
  BookOpen,
  Package,
  TrendingUp,
  Trash2,
  Truck,
  PieChart,
} from "lucide-react";
import { SectionHead } from "./section-head";

const MODULES = [
  {
    n: "01",
    Icon: BookOpen,
    title: "Recipe Bible",
    desc: "Every dish costed to the gram. Change a supplier price and each plate that uses it re-costs itself.",
    specs: [["Costing", "Per gram"], ["Yields", "Tracked"], ["Allergens", "Flagged"]],
    accent: "lemon",
  },
  {
    n: "02",
    Icon: Package,
    title: "Inventory",
    desc: "Live levels across walk-in, dry store and freezer. Counts take minutes, not a closed Monday.",
    specs: [["Counts", "Mobile"], ["Par levels", "Adaptive"], ["Suppliers", "Multi"]],
    accent: "bone",
  },
  {
    n: "03",
    Icon: TrendingUp,
    title: "Forecasting",
    desc: "Covers, season and your own service history become tomorrow's order sheet — before the rep calls.",
    specs: [["Engine", "Claude"], ["Horizon", "14 days"], ["Signal", "Covers + history"]],
    accent: "orange",
  },
  {
    n: "04",
    Icon: Trash2,
    title: "Waste Log",
    desc: "Trim, spoilage and comps captured at the bin. The number that never reached a P&L, finally visible.",
    specs: [["Capture", "At source"], ["Reporting", "Per station"], ["Trend", "Weekly"]],
    accent: "bone",
  },
  {
    n: "05",
    Icon: Truck,
    title: "Suppliers",
    desc: "Price lists tracked daily. When cod moves €2/kg you hear it from the system, not from the invoice.",
    specs: [["Price watch", "Daily"], ["Orders", "One tap"], ["History", "Full"]],
    accent: "bone",
  },
  {
    n: "06",
    Icon: PieChart,
    title: "Margins",
    desc: "Plate-level profitability across the menu. Know which dish is quietly funding the others.",
    specs: [["View", "Per plate"], ["GP target", "Per section"], ["Alerts", "On drift"]],
    accent: "lime",
  },
];

const ACCENT: Record<string, string> = {
  lemon: "text-lemon",
  orange: "text-orange",
  lime: "text-lime",
  bone: "text-bone-soft",
};

export function Modules() {
  return (
    <section id="modules" aria-labelledby="modules-heading" className="border-b hair">
      <SectionHead
        id="modules-heading"
        index="003 — The system"
        title="Six modules, one login"
        aside="Built for kitchens that change the menu"
      />

      <div className="grid border-t hair md:grid-cols-2 xl:grid-cols-3">
        {MODULES.map((m) => (
          <article
            key={m.n}
            className="group flex flex-col border-b hair px-6 py-12 transition-colors duration-500 hover:bg-night-2 sm:px-8 md:border-r md:[&:nth-child(2n)]:border-r-0 xl:[&:nth-child(2n)]:border-r xl:[&:nth-child(3n)]:border-r-0"
          >
            {/* Numeral and icon share a rail, the way the app pairs
                them on its module cards. */}
            <div className="flex items-start justify-between">
              <span className={`display text-5xl ${ACCENT[m.accent]}`}>
                {m.n}
              </span>
              <m.Icon
                aria-hidden
                strokeWidth={1.25}
                className={`size-8 transition-colors duration-500 ${ACCENT[m.accent]} group-hover:text-orange`}
              />
            </div>

            <h3 className="mt-8 display-caps text-2xl">{m.title}</h3>

            <p className="mt-5 max-w-[38ch] leading-relaxed text-bone-soft">
              {m.desc}
            </p>

            {/* The spec plate survives from the brutalist pass, reduced
                to hairlines so it reads as a menu, not a data table. */}
            <dl className="mt-10 border-t hair pt-1">
              {m.specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-4 border-b hair py-3.5 last:border-b-0"
                >
                  <dt className="label text-bone-soft">{k}</dt>
                  <dd className="label">{v}</dd>
                </div>
              ))}
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
}
