const CREDENTIALS = [
  {
    k: "The kitchen side",
    v: "Fifteen years on Dublin passes. The workflow K—System runs on was drawn from real service, and is still cooked nightly.",
  },
  {
    k: "The engineering side",
    v: "The platform — FastAPI, Next.js, Supabase, and Claude doing the forecasting. Shipped continuously against the live pilot.",
  },
];

export function Craft() {
  return (
    <section aria-labelledby="craft-heading" className="border-b hair">
      {/* Pull quote — attributed to the role, not to a person. */}
      <figure className="px-5 py-28 text-center sm:px-8 lg:py-40">
        <blockquote className="mx-auto max-w-5xl display text-[clamp(1.7rem,4vw,3.1rem)]">
          &ldquo;Every kitchen I&apos;ve run kept its real numbers on a
          clipboard by the walk-in. K—System is that clipboard —{" "}
          <span className="italic text-lemon">except it counts.</span>&rdquo;
        </blockquote>
        <figcaption className="mt-12 label text-bone-soft">
          Head chef · Lisbon pilot
        </figcaption>
      </figure>

      <h2 id="craft-heading" className="sr-only">
        Who built K—System
      </h2>

      <div className="grid border-t hair md:grid-cols-2">
        {CREDENTIALS.map((c) => (
          <article
            key={c.k}
            className="border-b hair px-6 py-14 sm:px-10 md:border-b-0 md:border-r md:last:border-r-0"
          >
            <h3 className="display-caps text-sm tracking-[0.2em] text-bone-soft">
              {c.k}
            </h3>
            <p className="mt-7 max-w-[42ch] editorial text-xl leading-relaxed text-bone/85">
              {c.v}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
