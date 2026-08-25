const ITEMS = [
  "Stock-outs ↓40%",
  "Food waste ↓15%",
  "Recipe costing to the gram",
  "Par levels that learn",
  "Supplier prices tracked daily",
  "Built on a working pass",
];

export function Ticker() {
  return (
    <div className="overflow-hidden border-b hair py-5">
      {/* Two identical runs; the track shifts exactly -50% so the seam
          always lands on a duplicate. */}
      <div className="marquee-track flex w-max">
        {[0, 1].map((run) => (
          <ul key={run} className="flex shrink-0" aria-hidden={run === 1}>
            {ITEMS.map((item) => (
              <li key={item} className="flex items-center label text-bone-soft">
                <span className="px-9">{item}</span>
                <span className="text-lime">✳</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
