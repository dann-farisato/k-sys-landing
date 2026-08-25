"use client";

import { useState } from "react";

type Status = "idle" | "sending" | "sent" | "error";

const COVERS = ["Under 40", "40–80", "80–150", "150+"];

export function DemoForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);

    const data = Object.fromEntries(new FormData(e.currentTarget));

    try {
      const res = await fetch("/api/demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error ?? "Something went wrong. Try again.");
      }

      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[30rem] flex-col items-center justify-center px-6 py-20 text-center">
        <p className="display text-[clamp(2rem,4.5vw,3.2rem)]">
          Request <span className="italic text-lime">received.</span>
        </p>
        <div className="mx-auto mt-12 w-full max-w-xs ornament">
          <span />
        </div>
        <p className="mt-12 max-w-[36ch] editorial text-lg leading-relaxed text-bone/80">
          You&apos;ll hear back within one working day — usually between
          service.
        </p>
        <p className="mt-10 label text-bone-soft">Ref // K-SYS-DEMO</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="px-6 py-16 sm:px-12">
      <div className="grid gap-x-10 sm:grid-cols-2">
        <Field name="name" label="Your name" required autoComplete="name" />
        <Field
          name="restaurant"
          label="Restaurant"
          required
          autoComplete="organization"
        />
        <Field
          name="email"
          label="Email"
          type="email"
          required
          autoComplete="email"
        />
        <Field
          name="city"
          label="City"
          required
          autoComplete="address-level2"
        />
      </div>

      <fieldset className="mt-12">
        <legend className="label text-bone-soft">Covers per night</legend>
        <div className="mt-5 flex flex-wrap gap-3">
          {COVERS.map((c, i) => (
            <label
              key={c}
              className="cursor-pointer border hair px-6 py-3.5 label text-bone-soft transition-colors hover:border-bone/40 has-[:checked]:border-orange has-[:checked]:bg-orange has-[:checked]:text-night"
            >
              <input
                type="radio"
                name="covers"
                value={c}
                defaultChecked={i === 1}
                className="sr-only"
              />
              {c}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="mt-12 block">
        <span className="label text-bone-soft">
          What&apos;s hurting right now?
        </span>
        <textarea
          name="message"
          rows={3}
          maxLength={1000}
          placeholder="Ordering, waste, costing, all of it…"
          className="mt-4 w-full border-b hair bg-transparent pb-3 text-base text-bone placeholder:text-bone-soft/50 focus:border-orange focus:outline-none"
        />
      </label>

      {error && (
        <p role="alert" className="mt-8 border-l-2 border-orange pl-4 label text-orange">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="fill mt-14 w-full border border-orange bg-orange px-8 py-6 text-night label disabled:cursor-wait disabled:opacity-60"
      >
        {status === "sending" ? "[ Sending… ]" : "[ Request a demo ]"}
      </button>

      <p className="mt-6 text-center label text-bone-soft">
        No sales sequence. One reply.
      </p>
    </form>
  );
}

function Field({
  name,
  label,
  ...props
}: {
  name: string;
  label: string;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="mt-8 block first:mt-0 sm:[&:nth-child(2)]:mt-0">
      <span className="label text-bone-soft">
        {label}
        {props.required && <span className="text-orange"> *</span>}
      </span>
      <input
        name={name}
        {...props}
        className="mt-4 w-full border-b hair bg-transparent pb-3 text-base text-bone transition-colors focus:border-orange focus:outline-none"
      />
    </label>
  );
}
