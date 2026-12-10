import { NextResponse } from "next/server";

/*
  Receives the "Free project plan" form and delivers the lead.
  Configure one or more destinations in the environment (see .env.example):
    RESEND_API_KEY + LEAD_TO_EMAIL (+ LEAD_FROM_EMAIL)  -> email through Resend
    LEAD_TO_EMAIL only                                  -> email through FormSubmit (no account needed)
    LEAD_WEBHOOK_URL                                    -> JSON POST to Google Sheets, Zapier, Make, a CRM, etc.
  The request succeeds if at least one destination accepts the lead.
*/

export const runtime = "nodejs";

type Lead = {
  name: string;
  company: string;
  phone: string;
  budget: string;
  message: string;
  source: Record<string, string>;
  page: string;
  submittedAt: string;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

function rows(lead: Lead): [string, string][] {
  const s = lead.source || {};
  return [
    ["Name", lead.name],
    ["Company", lead.company || "Not given"],
    ["Phone", lead.phone],
    ["Budget", lead.budget],
    ["Project", lead.message],
    ["UTM source", s.utm_source || ""],
    ["UTM medium", s.utm_medium || ""],
    ["UTM campaign", s.utm_campaign || ""],
    ["UTM term", s.utm_term || ""],
    ["UTM content", s.utm_content || ""],
    ["gclid", s.gclid || ""],
    ["fbclid", s.fbclid || ""],
    ["Referrer", s.referrer || "Direct"],
    ["Landing page", s.landing || ""],
    ["Submitted at", lead.submittedAt],
  ];
}

const esc = (t: string) =>
  t.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);

async function viaResend(lead: Lead, subject: string) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  if (!key || !to) return null;
  const from = process.env.LEAD_FROM_EMAIL || "Fivegrids Leads <leads@fivegrids.tech>";
  const html =
    `<h2 style="font-family:Arial,sans-serif">New lead from fivegrids.tech</h2><table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">` +
    rows(lead)
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="border:1px solid #ddd;background:#f6f6f6"><b>${esc(k)}</b></td><td style="border:1px solid #ddd">${esc(v)}</td></tr>`)
      .join("") +
    `</table>`;
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from, to: to.split(",").map((x) => x.trim()), subject, html }),
  });
  return r.ok;
}

async function viaFormSubmit(lead: Lead, subject: string) {
  const to = process.env.LEAD_TO_EMAIL;
  if (!to || process.env.RESEND_API_KEY) return null;
  const site = process.env.NEXT_PUBLIC_SITE_URL || "https://fivegrids.tech";
  const r = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(to)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json", Referer: site + "/", Origin: site },
    body: JSON.stringify({ _subject: subject, _template: "table", _captcha: "false", ...Object.fromEntries(rows(lead)) }),
  });
  if (!r.ok) return false;
  const j = (await r.json().catch(() => ({}))) as { success?: string | boolean };
  return String(j.success) === "true";
}

async function viaWebhook(lead: Lead) {
  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return null;
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...lead, ...Object.fromEntries(rows(lead)) }),
  });
  return r.ok;
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Spam trap: real visitors never fill the hidden "website" field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const src = (body.source && typeof body.source === "object" ? body.source : {}) as Record<string, unknown>;
  const lead: Lead = {
    name: clean(body.name, 120),
    company: clean(body.company, 160),
    phone: clean(body.phone, 30),
    budget: clean(body.budget, 60) || "Not decided yet",
    message: clean(body.message, 3000),
    source: Object.fromEntries(Object.entries(src).map(([k, v]) => [k.slice(0, 40), clean(v, 300)])),
    page: clean(body.page, 200),
    submittedAt: new Date().toISOString(),
  };

  const digits = lead.phone.replace(/\D/g, "");
  if (lead.name.length < 2 || digits.length < 10 || digits.length > 13 || lead.message.length < 10) {
    return NextResponse.json({ ok: false, error: "Please check your details and try again." }, { status: 422 });
  }

  const subject = `New Fivegrids lead: ${lead.name}${lead.company ? ` (${lead.company})` : ""}`;
  const results = await Promise.allSettled([viaResend(lead, subject), viaFormSubmit(lead, subject), viaWebhook(lead)]);
  const outcomes = results.map((r) => (r.status === "fulfilled" ? r.value : false));
  const configured = outcomes.filter((v) => v !== null);

  if (configured.length === 0) {
    console.error("[lead] No lead destination configured. Set LEAD_TO_EMAIL and/or LEAD_WEBHOOK_URL.");
    return NextResponse.json({ ok: false, error: "Lead delivery is not configured." }, { status: 500 });
  }
  if (!configured.some(Boolean)) {
    console.error("[lead] Every configured destination failed", outcomes);
    return NextResponse.json({ ok: false, error: "Delivery failed" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
