import { SectionHead } from "./section-head";

const PLANS = [
  {
    n: "01",
    name: "Starter",
    price: "€299",
    period: "per month",
    for: "One kitchen finding its feet",
    specs: [
      ["Sites", "1"],
      ["Modules", "Recipes + Inventory"],
      ["Users", "Up to 5"],
      ["Forecasting", "—"],
      ["Support", "Email"],
    ],
  },
  {
    n: "02",
    name: "Professional",
    price: "€599",
    period: "per month",
    for: "Full service, full stack",
    featured: true,
    specs: [
      ["Sites", "Up to 3"],
      ["Modules", "All six"],
      ["Users", "Unlimited"],
      ["Forecasting", "Included"],
      ["Support", "Priority + onboarding"],
    ],
  },
  {
    n: "03",
    name: "Enterprise",
    price: "Custom",
    period: "",
    for: "Groups and multi-site operators",
    specs: [
      ["Sites", "Unlimited"],
      ["Modules", "All six + custom"],
      ["Users", "Unlimited"],
      ["Forecasting", "Tuned per site"],
      ["Support", "Dedicated"],
    ],
  },
];

export function Pricing() {
  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="border-b hair">
      <SectionHead
        id="pricing-heading"
        index="006 — Terms"
        title="Pricing"
        aside="Per site · billed monthly"
      />

      <div className="grid border-t hair lg:grid-cols-3">
        {PLANS.map((p) => (
          <article
            key={p.name}
            className={`relative flex flex-col border-b hair px-6 py-14 sm:px-10 lg:border-b-0 lg:border-r lg:last:border-r-0 ${
              p.featured ? "bg-night-2" : ""
            }`}
          >
            {p.featured && (
              <span className="absolute right-6 top-14 label text-orange sm:right-10">
                Most kitchens
              </span>
            )}

            <span className="label text-bone-soft">{p.n}</span>
            <h3 className="mt-7 display-caps text-3xl">{p.name}</h3>
            <p className="mt-4 text-sm text-bone-soft">{p.for}</p>

            <p className="mt-12 display text-[3.5rem] leading-none">
              {p.price}
            </p>
            <p className="mt-4 label text-bone-soft">{p.period}</p>

            <dl className="mt-12 border-t hair pt-1">
              {p.specs.map(([k, v]) => (
                <div
                  key={k}
                  className="flex items-baseline justify-between gap-4 border-b hair py-4 last:border-b-0"
                >
                  <dt className="label text-bone-soft">{k}</dt>
                  <dd className="label">{v}</dd>
                </div>
              ))}
            </dl>

            <a
              href="#demo"
              className={`fill mt-12 border px-8 py-5 text-center label ${
                p.featured
                  ? "border-orange bg-orange text-night"
                  : "border-bone/25"
              }`}
            >
              [ Book a demo ]
            </a>
          </article>
        ))}
      </div>

      <p className="border-t hair px-5 py-6 text-center label text-bone-soft sm:px-8">
        Gain-share available in place of a flat fee — a cut of verified savings
        instead
      </p>
    </section>
  );
}
