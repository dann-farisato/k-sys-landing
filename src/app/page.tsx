import { Check } from "lucide-react";
import { SiteNav } from "@/components/site-nav";
import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";
import { Metrics } from "@/components/metrics";
import { Modules } from "@/components/modules";
import { Manifesto } from "@/components/manifesto";
import { ServiceLog } from "@/components/service-log";
import { Craft } from "@/components/craft";
import { Pricing } from "@/components/pricing";
import { DemoForm } from "@/components/demo-form";
import { SectionHead } from "@/components/section-head";
import { SiteFooter } from "@/components/site-footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main id="main">
        <Hero />
        <Ticker />
        <Metrics />
        <Modules />
        <Manifesto />
        <ServiceLog />
        <Craft />
        <Pricing />

        {/* ── Demo ─────────────────────────────────────────── */}
        <section id="demo" aria-labelledby="demo-heading" className="border-b hair">
          <SectionHead
            id="demo-heading"
            index="007 — Next"
            title="Book a demo"
            aside="Thirty minutes · your menu on screen"
          />

          <div className="grid border-t hair lg:grid-cols-[1fr_1.05fr]">
            <div className="flex flex-col justify-center border-b hair px-6 py-20 sm:px-12 lg:border-b-0 lg:border-r">
              <p className="display text-[clamp(2rem,4.4vw,3.4rem)]">
                This is not another{" "}
                <span className="italic text-lemon">dashboard.</span>
              </p>

              <p className="mt-10 max-w-[42ch] editorial text-lg leading-relaxed text-bone/80">
                Screen shared, your menu on it. We cost three of your dishes
                live and show you the order sheet the system would have sent
                last Tuesday.
              </p>

              <ul className="mt-14 space-y-5 border-t hair pt-10">
                {[
                  "No slide deck",
                  "Your recipes, not a sample kitchen",
                  "A straight answer on whether it fits",
                ].map((item) => (
                  <li key={item} className="flex items-center gap-4 label">
                    <Check
                      aria-hidden
                      strokeWidth={1.5}
                      className="size-4 shrink-0 text-orange"
                    />
                    <span className="text-bone-soft">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <DemoForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
