import { ArrowRight, MapPin } from "lucide-react";
import { ScrollBadge } from "./scroll-badge";

const SPEC = [
  ["Deployment", "Multi-tenant"],
  ["Kitchen", "Fine dining"],
  ["Pilot", "Lisbon"],
  ["From", "€299 / mo"],
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[92svh] flex-col justify-between overflow-hidden border-b hair"
    >
      {/* A single soft ember bloom behind the type — the only depth
          cue on the page, standing in for the reference's photography. */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.16] blur-[120px]"
        style={{
          background:
            "radial-gradient(circle, var(--color-orange) 0%, transparent 68%)",
        }}
      />

      <div className="relative flex flex-1 flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
        <span className="fade label text-bone-soft" style={{ animationDelay: "150ms" }}>
          Restaurant Intelligence
        </span>

        <h1 className="rise mt-10 display text-[clamp(3rem,9.5vw,8rem)]">
          <span className="block">Run the pass.</span>
          <span className="block italic text-lemon">Not the guesswork.</span>
        </h1>

        <div className="rise mt-12 w-full max-w-xs ornament" style={{ animationDelay: "400ms" }}>
          <span />
        </div>

        <p
          className="rise mt-12 max-w-[34ch] editorial text-[clamp(1.05rem,1.9vw,1.45rem)] text-bone/85"
          style={{ animationDelay: "520ms" }}
        >
          One system for the recipe bible, live inventory, and the forecast that
          tells you what to order — built inside a working kitchen, where every
          gram is costed.
        </p>

        <div
          className="rise mt-14 flex flex-col items-center gap-4 sm:flex-row"
          style={{ animationDelay: "640ms" }}
        >
          <a
            href="#demo"
            className="fill group flex items-center gap-3 border border-orange bg-orange px-10 py-5 text-night label"
          >
            [ Book a demo ]
            <ArrowRight
              aria-hidden
              strokeWidth={1.5}
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </a>
          <a href="#modules" className="fill border hair px-10 py-5 label">
            [ See the modules ]
          </a>
        </div>
      </div>

      {/* Foot rail: spec strip on the left, scroll mark on the right —
          the brutalist data plate, thinned to hairlines. */}
      <div className="relative flex flex-col items-center gap-8 border-t hair px-5 py-6 sm:px-8 lg:flex-row lg:justify-between lg:py-0">
        <dl className="grid w-full grid-cols-2 lg:flex lg:w-auto">
          {SPEC.map(([k, v]) => (
            <div
              key={k}
              className="flex flex-col gap-2 border-b hair py-5 lg:border-b-0 lg:border-r lg:py-8 lg:pl-0 lg:pr-10 lg:[&:not(:first-child)]:pl-10"
            >
              <dt className="label text-bone-soft">{k}</dt>
              <dd className="label">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="flex items-center gap-8">
          <span className="hidden items-center gap-2.5 label text-bone-soft sm:flex">
            <MapPin aria-hidden strokeWidth={1.5} className="size-3.5 text-lime" />
            <span className="blink inline-block size-1.5 rounded-full bg-lime" />
            Live in Lisbon
          </span>
          <ScrollBadge />
        </div>
      </div>
    </section>
  );
}
