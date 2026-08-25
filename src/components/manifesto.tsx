export function Manifesto() {
  return (
    <section className="relative overflow-hidden border-b hair px-5 py-32 text-center sm:px-8 lg:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 size-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.13] blur-[130px]"
        style={{
          background:
            "radial-gradient(circle, var(--color-lemon) 0%, transparent 70%)",
        }}
      />

      <p className="relative mx-auto max-w-4xl display text-[clamp(2rem,5.4vw,4.25rem)]">
        Built for <span className="italic text-orange">service.</span>
        <br />
        Not for spreadsheets.
      </p>

      <div className="relative mx-auto mt-14 w-full max-w-xs ornament">
        <span />
      </div>

      <p className="relative mx-auto mt-14 max-w-[46ch] editorial text-lg leading-relaxed text-bone/80 sm:text-xl">
        Most kitchen software was drawn for a chain — four hundred covers a
        night and a central buyer. Fine dining does not work that way. The menu
        changes, the supplier is a boat, and the head chef is the buyer.
        K—System was built inside that reality, on a working pass.
      </p>
    </section>
  );
}
