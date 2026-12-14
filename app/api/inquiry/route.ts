import { NextResponse } from "next/server";
import { restaurant } from "@/lib/data";
import { getTransporter, mailConfigured } from "@/lib/mailer";
import { clientIp, oneLine, rateLimit, sameOrigin } from "@/lib/security";

export const runtime = "nodejs";

/**
 * Large-order / catering inquiries, emailed to the restaurant through Gmail SMTP.
 * If GMAIL_USER / GMAIL_APP_PASSWORD aren't set, this returns 501 and the form opens
 * the customer's email app with the request pre-filled instead.
 */
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const EMAIL_RE = /^[^\s@<>()",;:\\]+@[^\s@<>()",;:\\]+\.[^\s@<>()",;:\\]{2,}$/;
const MAX_BODY = 16_000;

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  if (!rateLimit(`inquiry:${clientIp(req)}`, 5, 15 * 60_000)) {
    return NextResponse.json({ error: "Too many requests. Please try again later or email us directly." }, { status: 429 });
  }
  if (!mailConfigured()) return NextResponse.json({ error: "Email service not configured" }, { status: 501 });
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ error: "Invalid request" }, { status: 415 });
  }

  let d: Record<string, unknown>;
  try {
    const raw = await req.text();
    if (raw.length > MAX_BODY) return NextResponse.json({ error: "Request too large" }, { status: 413 });
    d = JSON.parse(raw);
    if (!d || typeof d !== "object" || Array.isArray(d)) throw new Error();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const s = (k: string, max = 200) => (typeof d[k] === "string" ? (d[k] as string) : "").trim().slice(0, max);
  const line = (k: string, max = 200) => oneLine(s(k, max));
  if (s("website")) return NextResponse.json({ ok: true }); // spam trap

  const name = line("name", 100), email = line("email", 254), details = s("details", 4000);
  if (!name || !details || !EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Please fill in your name, a valid email and what you'd like to order." }, { status: 400 });
  }
  const company = line("company", 120), date = line("date", 20);

  const rows: [string, string][] = [
    ["Name", name],
    ["Company / organization", company],
    ["Email", email],
    ["Phone", line("phone", 40)],
    ["Type of order", line("orderType", 60)],
    ["Date needed", [date, line("time", 10)].filter(Boolean).join(" at ")],
    ["Number of people", line("headcount", 10)],
  ].filter(([, v]) => v) as [string, string][];

  const html = `<h2>New large order inquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
    .join("")}</table><h3>What they'd like to order</h3><p style="white-space:pre-wrap">${esc(details)}</p><p>Reply to this email to answer ${esc(name)} directly.</p>`;
  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nWhat they'd like to order:\n${details}`;

  const user = process.env.GMAIL_USER!;
  try {
    await getTransporter().sendMail({
      from: { name: "One West Kitchen Website", address: user }, // Gmail only sends as the signed-in account
      to: process.env.INQUIRY_TO || restaurant.email,
      replyTo: { name, address: email },
      subject: oneLine(`Large order inquiry — ${company || name}${date ? ` (${date})` : ""}`).slice(0, 180),
      html,
      text,
    });
  } catch (err) {
    const e = err as { code?: string; responseCode?: number; message?: string };
    // e.g. EAUTH 535 = Gmail rejected GMAIL_USER / GMAIL_APP_PASSWORD (wrong, revoked, or 2-Step Verification off)
    console.error("Inquiry email failed:", e?.code, e?.responseCode, e?.message ?? err);
    return NextResponse.json({ error: "We couldn't send your request right now." }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
