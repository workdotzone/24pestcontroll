import nodemailer from "nodemailer";
import { SITE } from "@/lib/site";

/**
 * Emails each website enquiry to the business inbox, sent through a Gmail account.
 *
 * Set in Vercel → Project → Settings → Environment Variables:
 *   GMAIL_USER          the Gmail address that sends (e.g. jitendra.gupta700@gmail.com)
 *   GMAIL_APP_PASSWORD  a Google "App password" for that account (not the normal password)
 *   LEAD_EMAIL_TO       optional, comma-separated recipients (default: SITE.email)
 * Without GMAIL_USER / GMAIL_APP_PASSWORD, enquiries are still saved in Admin → Leads but no email is sent.
 */
export type LeadEmail = {
  name: string;
  phone: string;
  service: string;
  email?: string;
  address?: string;
  message?: string;
  propertyType?: string;
  preferredDate?: string;
  source?: string;
};

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

let transport: nodemailer.Transporter | null = null;

export async function sendLeadEmail(lead: LeadEmail): Promise<boolean> {
  const user = process.env.GMAIL_USER?.trim();
  const pass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!user || !pass) {
    console.warn("Lead email not sent: GMAIL_USER / GMAIL_APP_PASSWORD are not set.");
    return false;
  }
  transport ??= nodemailer.createTransport({ service: "gmail", auth: { user, pass } });

  const rows: [string, string | undefined][] = [
    ["Name", lead.name],
    ["Mobile", lead.phone],
    ["Service", lead.service],
    ["Email", lead.email],
    ["Address", lead.address],
    ["Message", lead.message],
    ["Property type", lead.propertyType],
    ["Preferred date", lead.preferredDate],
    ["Form", lead.source],
  ];
  const filled = rows.filter(([, value]) => value && value !== "Not Specified");
  const phoneDigits = lead.phone.replace(/\D/g, "");

  try {
    await transport.sendMail({
      from: `"${SITE.name} Website" <${user}>`,
      to: process.env.LEAD_EMAIL_TO?.trim() || SITE.email,
      replyTo: lead.email || undefined,
      subject: `New enquiry: ${lead.service} — ${lead.name} (${lead.phone})`,
      text: filled.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `<h2 style="font-family:sans-serif">New website enquiry</h2>
<table style="font-family:sans-serif;border-collapse:collapse">${filled
        .map(([label, value]) => `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top"><b>${label}</b></td><td style="padding:6px 0;white-space:pre-wrap">${escapeHtml(value!)}</td></tr>`)
        .join("")}</table>
<p style="font-family:sans-serif"><a href="tel:+91${phoneDigits.slice(-10)}">Call</a> · <a href="https://wa.me/91${phoneDigits.slice(-10)}">WhatsApp</a></p>`,
    });
    return true;
  } catch (error) {
    console.error("Lead email failed:", error);
    return false;
  }
}
