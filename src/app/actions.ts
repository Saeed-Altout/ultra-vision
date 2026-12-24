"use server";

import { contactSchema, demoSchema, newsletterSchema } from "@/lib/validations";
import { siteConfig } from "@/config/site";

export type ActionResult = { ok: true } | { ok: false; error: "validation" | "server" };

/**
 * Delivers a lead. Configure ONE of the following in Vercel env vars:
 *  - RESEND_API_KEY (+ LEADS_TO_EMAIL, LEADS_FROM_EMAIL) → email via Resend REST API
 *  - LEADS_WEBHOOK_URL → POST JSON (Zapier / Make / Slack / n8n / Google Apps Script)
 * Without configuration the lead is logged server-side (visible in Vercel logs).
 */
async function deliver(kind: string, data: Record<string, unknown>) {
  const payload = { kind, site: siteConfig.url, receivedAt: new Date().toISOString(), data };

  if (process.env.LEADS_WEBHOOK_URL) {
    const res = await fetch(process.env.LEADS_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Webhook failed: ${res.status}`);
  }

  if (process.env.RESEND_API_KEY && process.env.LEADS_TO_EMAIL) {
    const rows = Object.entries(data)
      .map(([k, v]) => `<tr><td><b>${escapeHtml(k)}</b></td><td>${escapeHtml(String(v))}</td></tr>`)
      .join("");
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.LEADS_FROM_EMAIL ?? "Ultra Vision <onboarding@resend.dev>",
        to: process.env.LEADS_TO_EMAIL.split(","),
        subject: `[Ultra Vision] New ${kind} lead`,
        html: `<table cellpadding="6">${rows}</table>`,
      }),
    });
    if (!res.ok) throw new Error(`Resend failed: ${res.status}`);
  }

  if (!process.env.LEADS_WEBHOOK_URL && !process.env.RESEND_API_KEY) {
    console.info("[lead]", JSON.stringify(payload));
  }
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

export async function submitContact(input: unknown): Promise<ActionResult> {
  const parsed = contactSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "validation" };
  if (parsed.data.website) return { ok: true }; // honeypot: silently accept bots
  try {
    const { website: _w, consent: _c, ...data } = parsed.data;
    await deliver("contact", data);
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "server" };
  }
}

export async function submitDemo(input: unknown): Promise<ActionResult> {
  const parsed = demoSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "validation" };
  if (parsed.data.website) return { ok: true };
  try {
    const { website: _w, consent: _c, products, ...rest } = parsed.data;
    await deliver("demo", { ...rest, products: products.join(", ") });
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "server" };
  }
}

export async function subscribeNewsletter(input: unknown): Promise<ActionResult> {
  const parsed = newsletterSchema.safeParse(input);
  if (!parsed.success) return { ok: false, error: "validation" };
  try {
    await deliver("newsletter", parsed.data);
    return { ok: true };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "server" };
  }
}
