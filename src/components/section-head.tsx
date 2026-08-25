/* Every section opens the same way: index label, spaced-caps serif
   title, ornament rule. This is what holds the editorial cadence
   together once the heavy brutalist borders are gone. */
export function SectionHead({
  index,
  title,
  aside,
  id,
}: {
  index: string;
  title: string;
  aside?: string;
  id?: string;
}) {
  return (
    <div className="px-5 pb-14 pt-24 text-center sm:px-8 lg:pt-32">
      <span className="label text-bone-soft">{index}</span>
      <h2
        id={id}
        className="mt-7 display-caps text-[clamp(1.9rem,4.6vw,3.6rem)]"
      >
        {title}
      </h2>
      {aside && (
        <p className="mt-6 label text-bone-soft">{aside}</p>
      )}
      <div className="mx-auto mt-10 w-full max-w-xs ornament">
        <span />
      </div>
    </div>
  );
}
