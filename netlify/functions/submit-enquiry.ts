import { getStore } from "@netlify/blobs";
import type { Context } from "@netlify/functions";

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const MAX_BODY_BYTES = 4096;

const NAME_PATTERN = /^[A-Za-z. ]{2,15}$/;
const PHONE_PATTERN = /^\+91 ?\d{10}$/;
const EMAIL_PATTERN = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/;

const json = (status: number, ok: boolean) =>
  new Response(JSON.stringify(ok ? { ok: true } : { ok: false, error: "We couldn't send your enquiry. Please try again or call us." }), {
    status,
    headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
  });

const asText = (value: unknown) => (typeof value === "string" ? value.trim() : "");

async function hashIp(ip: string) {
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(ip));
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

/** Records this attempt and returns false when the IP has already used its allowance in the window. */
async function withinRateLimit(ip: string) {
  const store = getStore({ name: "enquiry-rate-limit", consistency: "strong" });
  const key = await hashIp(ip);
  const now = Date.now();
  const previous = ((await store.get(key, { type: "json" })) as number[] | null) ?? [];
  const recent = previous.filter((timestamp) => typeof timestamp === "number" && now - timestamp < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) return false;
  await store.setJSON(key, [...recent, now]);
  return true;
}

export default async (req: Request, context: Context) => {
  if (req.method !== "POST") {
    return new Response("Method Not Allowed", { status: 405, headers: { Allow: "POST" } });
  }

  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY_BYTES) return json(400, false);

    let input: Record<string, unknown>;
    try {
      const parsed = JSON.parse(raw || "{}");
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return json(400, false);
      input = parsed;
    } catch {
      return json(400, false);
    }

    if (!(await withinRateLimit(context.ip || "unknown"))) return json(429, false);

    // Honeypot: real visitors never see or fill this field.
    if (asText(input.website)) return json(400, false);

    const fullName = asText(input.fullName);
    const phone = asText(input.phone);
    const email = asText(input.email);
    const apartmentType = asText(input.apartmentType);
    const preferredLocation = asText(input.preferredLocation);

    const valid =
      NAME_PATTERN.test(fullName) &&
      PHONE_PATTERN.test(phone) &&
      (email === "" || (email.length <= 120 && EMAIL_PATTERN.test(email))) &&
      apartmentType.length <= 40 &&
      preferredLocation.length <= 120;
    if (!valid) return json(400, false);

    const responseUrl = Netlify.env.get("GOOGLE_FORM_RESPONSE_URL");
    const entries = {
      fullName: Netlify.env.get("GOOGLE_FORM_FULL_NAME_ENTRY"),
      phone: Netlify.env.get("GOOGLE_FORM_PHONE_ENTRY"),
      email: Netlify.env.get("GOOGLE_FORM_EMAIL_ENTRY"),
      apartmentType: Netlify.env.get("GOOGLE_FORM_APARTMENT_ENTRY"),
      preferredLocation: Netlify.env.get("GOOGLE_FORM_LOCATION_ENTRY"),
    };
    if (!responseUrl || Object.values(entries).some((entry) => !entry)) {
      console.error("submit-enquiry: Google Form environment variables are not fully configured");
      return json(500, false);
    }

    const form = new URLSearchParams();
    form.set(entries.fullName!, fullName);
    form.set(entries.phone!, phone);
    form.set(entries.email!, email);
    form.set(entries.apartmentType!, apartmentType);
    form.set(entries.preferredLocation!, preferredLocation);

    const upstream = await fetch(responseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      signal: AbortSignal.timeout(10_000),
    });

    if (!upstream.ok) {
      console.error(`submit-enquiry: Google Forms responded with status ${upstream.status}`);
      return json(502, false);
    }
    return json(200, true);
  } catch (error) {
    console.error("submit-enquiry: unexpected error", error instanceof Error ? error.name : "unknown");
    return json(500, false);
  }
};
