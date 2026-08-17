import { NextResponse } from "next/server";

export const runtime = "edge";

const attempts = new Map<string, { count: number; resetAt: number }>();
const MAX_BODY_BYTES = 30_000;
const RATE_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT = 5;

type Inquiry = Record<string, unknown>;

function clean(value: unknown, max = 1800) {
  return typeof value === "string" ? value.replace(/[\u0000-\u001F\u007F]/g, " ").trim().slice(0, max) : "";
}

function clientIp(request: Request) {
  return request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function rateLimited(ip: string) {
  const now = Date.now();
  const current = attempts.get(ip);
  if (!current || current.resetAt <= now) {
    attempts.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  current.count += 1;
  return current.count > RATE_LIMIT;
}

async function verifyTurnstile(token: string, ip: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim();
  if (!secret) return true;
  if (!token) return false;
  const body = new FormData();
  body.set("secret", secret);
  body.set("response", token);
  if (ip !== "unknown") body.set("remoteip", ip);
  const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body });
  const result = await response.json() as { success?: boolean };
  return result.success === true;
}

export async function POST(request: Request) {
  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > MAX_BODY_BYTES) return NextResponse.json({ message: "The inquiry is too large." }, { status: 413 });

  const ip = clientIp(request);
  if (rateLimited(ip)) return NextResponse.json({ message: "Too many attempts. Please wait before trying again." }, { status: 429 });

  let raw: Inquiry;
  try {
    raw = await request.json() as Inquiry;
  } catch {
    return NextResponse.json({ message: "The inquiry could not be read." }, { status: 400 });
  }

  if (clean(raw.website, 200)) return NextResponse.json({ ok: true });
  const startedAt = Number(raw.startedAt || 0);
  if (!startedAt || Date.now() - startedAt < 1500) return NextResponse.json({ message: "Please review the form and submit again." }, { status: 400 });

  const inquiry = {
    name: clean(raw.name, 120),
    organization: clean(raw.organization, 180),
    email: clean(raw.email, 180).toLowerCase(),
    phone: clean(raw.phone, 60),
    building: clean(raw.building),
    notWorking: clean(raw.notWorking),
    changed: clean(raw.changed),
    destination: clean(raw.destination),
    decision: clean(raw.decision),
    support: clean(raw.support),
    details: clean(raw.details, 3000),
    receivedAt: new Date().toISOString(),
  };

  if (inquiry.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiry.email) || inquiry.decision.length < 10) {
    return NextResponse.json({ message: "Please provide your name, a valid email and the decision or situation you want to discuss." }, { status: 422 });
  }

  if (!await verifyTurnstile(clean(raw.turnstileToken, 2048), ip)) {
    return NextResponse.json({ message: "The anti-spam check was not completed. Please try again." }, { status: 422 });
  }

  const destination = process.env.WSP_CONTACT_WEBHOOK_URL?.trim();
  if (!destination || !destination.startsWith("https://")) {
    return NextResponse.json({ message: "Online inquiry delivery is being configured. Please email WSP directly for now." }, { status: 503 });
  }

  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ source: "Wallace Strategic Partners website", inquiry }),
    });
    if (!response.ok) throw new Error(`Delivery returned ${response.status}`);
    return NextResponse.json({ ok: true, message: "Your inquiry has been sent to Wallace Strategic Partners." });
  } catch {
    return NextResponse.json({ message: "The inquiry could not be delivered. Please try again or email WSP directly." }, { status: 502 });
  }
}
