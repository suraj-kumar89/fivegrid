
import { NextResponse } from "next/server";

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

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[char] as string);

// Supabase REST API headers
function supabaseHeaders(key: string) {
  return {
    apikey: key,
    ...(key.startsWith("sb_secret_")
      ? {}
      : { Authorization: `Bearer ${key}` }),
    "Content-Type": "application/json",
  };
}

// Save enquiry in Supabase
async function saveLead(lead: Lead): Promise<string> {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase environment variables missing");
  }

  const response = await fetch(
    `${url.replace(/\/$/, "")}/rest/v1/fivegrids_leads`,
    {
      method: "POST",
      headers: {
        ...supabaseHeaders(key),
        Prefer: "return=representation",
      },
      body: JSON.stringify({
        name: lead.name,
        company: lead.company || null,
        phone: lead.phone,
        budget: lead.budget,
        message: lead.message,
        source: lead.source,
        page: lead.page,
        email_sent: false,
        submitted_at: lead.submittedAt,
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Supabase insert failed: ${response.status} ${await response.text()}`
    );
  }

  const records = await response.json();

  if (!Array.isArray(records) || !records[0]?.id) {
    throw new Error("Supabase did not return the new lead ID");
  }

  return String(records[0].id);
}

// Send notification through Resend
async function sendLeadEmail(lead: Lead) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    throw new Error("Resend environment variables missing");
  }

  const fields = [
    ["Name", lead.name],
    ["Company", lead.company || "Not provided"],
    ["Phone / WhatsApp", lead.phone],
    ["Budget", lead.budget],
    ["Project requirements", lead.message],
    ["Landing page", lead.page],
    ["Submitted at", lead.submittedAt],
    ...Object.entries(lead.source).map(([key, value]) => [
      key,
      value,
    ]),
  ];

  const html = `
    <div style="font-family:Arial,sans-serif;color:#222">
      <h2>New FiveGrids Website Enquiry</h2>
      <p>You have received a new project enquiry.</p>

      <table cellpadding="10" cellspacing="0"
        style="border-collapse:collapse;width:100%">
        ${fields.map(([label, value]) => `
          <tr>
            <td style="border:1px solid #ddd;background:#f5f5f5">
              <strong>${escapeHtml(label)}</strong>
            </td>
            <td style="border:1px solid #ddd">
              ${escapeHtml(value)}
            </td>
          </tr>
        `).join("")}
      </table>

      <p>FiveGrids Technologies</p>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((email) => email.trim()),
      subject: `New FiveGrids Lead: ${lead.name}`,
      html,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(
      `Resend failed: ${response.status} ${await response.text()}`
    );
  }
}

// Update email delivery status in Supabase
async function updateEmailStatus(id: string, sent: boolean) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !key) {
    throw new Error("Supabase credentials missing");
  }

  const response = await fetch(
    `${url.replace(/\/$/, "")}/rest/v1/fivegrids_leads?id=eq.${encodeURIComponent(id)}`,
    {
      method: "PATCH",
      headers: {
        ...supabaseHeaders(key),
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        email_sent: sent,
        updated_at: new Date().toISOString(),
      }),
      cache: "no-store",
    }
  );

  if (!response.ok) {
    throw new Error(
      `Email status update failed: ${response.status} ${await response.text()}`
    );
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Honeypot spam protection
    if (clean(body.website, 200)) {
      return NextResponse.json({ ok: true });
    }

    const rawSource =
      body.source && typeof body.source === "object" &&
      !Array.isArray(body.source)
        ? body.source
        : {};

    const source = Object.fromEntries(
      Object.entries(rawSource)
        .slice(0, 20)
        .map(([key, value]) => [
          key.slice(0, 40),
          clean(value, 300),
        ])
    ) as Record<string, string>;

    const lead: Lead = {
      name: clean(body.name, 120),
      company: clean(body.company, 160),
      phone: clean(body.phone, 30),
      budget: clean(body.budget, 60) || "Not decided yet",
      message: clean(body.message, 3000),
      source,
      page: clean(body.page, 200),
      submittedAt: new Date().toISOString(),
    };

    // Validate required fields
    const digits = lead.phone.replace(/\D/g, "");

    if (
      lead.name.length < 2 ||
      digits.length < 10 ||
      digits.length > 13 ||
      lead.message.length < 10
    ) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please check your details and try again.",
        },
        { status: 422 }
      );
    }

    // 1. Save enquiry first
    const leadId = await saveLead(lead);

    // 2. Send email notification
    try {
      await sendLeadEmail(lead);
      await updateEmailStatus(leadId, true);

      return NextResponse.json({
        ok: true,
        emailSent: true,
      });
    } catch (emailError) {
      console.error("[FiveGrids] Email error:", emailError);

      // Lead remains safely stored in Supabase
      return NextResponse.json({
        ok: true,
        emailSent: false,
      });
    }
  } catch (error) {
    console.error("[FiveGrids] Lead submission error:", error);

    return NextResponse.json(
      {
        ok: false,
        error: "Unable to process your enquiry. Please try again.",
      },
      { status: 500 }
    );
  }
}
