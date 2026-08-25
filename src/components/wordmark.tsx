/* The app's wordmark, reproduced exactly: Lexend at 800 with the
   app's own -0.02em heading tracking, and an em dash (—), not a
   hyphen. Deliberately NOT the page's Bodoni display face — the
   logo is the one place the product's identity wins over the
   editorial treatment. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-extrabold tracking-[-0.02em] ${className}`}
      style={{ fontFamily: "var(--font-lexend)" }}
    >
      K—System
    </span>
  );
}
