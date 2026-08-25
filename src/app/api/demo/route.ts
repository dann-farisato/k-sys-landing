import { NextResponse } from "next/server";

/* Demo requests land here. Nothing is wired to a store yet — see the
   TODO below for the two lines that send these to Supabase or email.
   Until then a request is validated and logged server-side, so the
   form is honest about succeeding rather than faking it. */

const MAX = { name: 120, restaurant: 160, email: 200, city: 100, message: 1000 };

type Payload = Record<string, unknown>;

function str(v: unknown): string {
  return typeof v === "string" ? v.trim() : "";
}

export async function POST(request: Request) {
  let body: Payload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Malformed request." }, { status: 400 });
  }

  const name = str(body.name);
  const restaurant = str(body.restaurant);
  const email = str(body.email);
  const city = str(body.city);
  const covers = str(body.covers);
  const message = str(body.message);

  const missing = Object.entries({ name, restaurant, email, city })
    .filter(([, v]) => !v)
    .map(([k]) => k);

  if (missing.length) {
    return NextResponse.json(
      { error: `Missing required field: ${missing.join(", ")}.` },
      { status: 400 },
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { error: "That email address doesn't look right." },
      { status: 400 },
    );
  }

  const tooLong = Object.entries({ name, restaurant, email, city, message })
    .filter(([k, v]) => v.length > MAX[k as keyof typeof MAX])
    .map(([k]) => k);

  if (tooLong.length) {
    return NextResponse.json(
      { error: `Too long: ${tooLong.join(", ")}.` },
      { status: 400 },
    );
  }

  const lead = {
    name,
    restaurant,
    email,
    city,
    covers,
    message,
    receivedAt: new Date().toISOString(),
  };

  // TODO(k-system): persist the lead. The app already runs Supabase —
  //   const supabase = createClient(process.env.SUPABASE_URL!, process.env.SUPABASE_SERVICE_ROLE_KEY!);
  //   await supabase.from("demo_requests").insert(lead);
  // and/or notify the founders by email. Until one of those is wired,
  // this only reaches the server log.
  console.info("[demo-request]", lead);

  return NextResponse.json({ ok: true }, { status: 201 });
}
