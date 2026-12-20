type FunctionEvent = { httpMethod?: string; body?: string | null; headers?: Record<string, string | undefined> };
type FunctionResponse = { statusCode: number; body: string };

const recentSubmissions = new Map<string, number[]>();

const handler = async (event: FunctionEvent): Promise<FunctionResponse> => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const input = JSON.parse(event.body || "{}");
    const fullName = String(input.fullName || "").trim();
    const phone = String(input.phone || "").trim();
    const email = String(input.email || "").trim();
    const apartmentType = String(input.apartmentType || "").trim();
    const preferredLocation = String(input.preferredLocation || "").trim();
    const clientIp = event.headers?.["x-nf-client-connection-ip"] || event.headers?.["x-forwarded-for"] || "unknown";
    const now = Date.now();
    const timestamps = (recentSubmissions.get(clientIp) || []).filter((timestamp) => now - timestamp < 10 * 60 * 1000);

    if (input.website) return { statusCode: 400, body: JSON.stringify({ ok: false }) };
    if (timestamps.length >= 5) return { statusCode: 429, body: JSON.stringify({ ok: false }) };
    if (fullName.length < 2 || fullName.length > 80) return { statusCode: 400, body: JSON.stringify({ ok: false }) };
    if (!/^\+?91?[-\s]?\d{10}$/.test(phone.replace(/[()]/g, ""))) return { statusCode: 400, body: JSON.stringify({ ok: false }) };
    if (email && (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) return { statusCode: 400, body: JSON.stringify({ ok: false }) };
    if (apartmentType.length > 40 || preferredLocation.length > 120) return { statusCode: 400, body: JSON.stringify({ ok: false }) };

    recentSubmissions.set(clientIp, [...timestamps, now]);
    const form = new URLSearchParams();
    if (process.env.GOOGLE_FORM_FULL_NAME_ENTRY) form.set(process.env.GOOGLE_FORM_FULL_NAME_ENTRY, fullName);
    if (process.env.GOOGLE_FORM_PHONE_ENTRY) form.set(process.env.GOOGLE_FORM_PHONE_ENTRY, phone);
    if (email && process.env.GOOGLE_FORM_EMAIL_ENTRY) form.set(process.env.GOOGLE_FORM_EMAIL_ENTRY, email);
    if (apartmentType && process.env.GOOGLE_FORM_APARTMENT_ENTRY) form.set(process.env.GOOGLE_FORM_APARTMENT_ENTRY, apartmentType);
    if (preferredLocation && process.env.GOOGLE_FORM_LOCATION_ENTRY) form.set(process.env.GOOGLE_FORM_LOCATION_ENTRY, preferredLocation);

    const response = await fetch(process.env.GOOGLE_FORM_RESPONSE_URL || "", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form,
    });

    return { statusCode: response.ok ? 200 : 502, body: JSON.stringify({ ok: response.ok }) };
  } catch {
    return { statusCode: 400, body: JSON.stringify({ ok: false }) };
  }
};

export { handler };
