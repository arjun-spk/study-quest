import nodemailer from "nodemailer";
import type { AppointmentEnquiryInput } from "@/lib/validation/enquiry";

export class EmailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailConfigError";
  }
}

export class EmailDeliveryError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "EmailDeliveryError";
  }
}

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function buildEnquiryEmailContent(data: AppointmentEnquiryInput) {
  const formattedDate = new Date(data.preferredDateTime).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });

  const subject = `Appointment Enquiry: ${data.fullName} (${data.destination})`;

  const text = [
    "New Appointment Enquiry — Study Quest",
    `Full Name: ${data.fullName}`,
    `Email: ${data.email}`,
    `Contact Number: ${data.phone}`,
    `Preferred Destination: ${data.destination}`,
    `Preferred Date/Time: ${formattedDate}`,
    `Message: ${data.message || "None provided"}`,
    "",
    "Note: Sent from the Study Quest website appointment enquiry form. This enquiry does not automatically confirm an appointment.",
  ].join("\n");

  const html = `
    <div style="font-family: Arial, sans-serif; color: #0B1F3A; max-width: 600px; margin: 0 auto; border: 1px solid #E8F1FA; border-radius: 12px; overflow: hidden;">
      <div style="background: #0B1F3A; color: #FFFFFF; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Appointment Enquiry — Study Quest</h2>
      </div>
      <div style="padding: 24px; background: #FFFFFF;">
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; font-weight: bold; width: 170px;">Full Name</td><td>${escapeHtml(data.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Email</td><td>${escapeHtml(data.email)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Contact Number</td><td>${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Preferred Destination</td><td>${escapeHtml(data.destination)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold;">Preferred Date/Time</td><td>${escapeHtml(formattedDate)}</td></tr>
          <tr><td style="padding: 8px 0; font-weight: bold; vertical-align: top;">Message</td><td>${data.message ? escapeHtml(data.message).replaceAll("\n", "<br/>") : "<em>None provided</em>"}</td></tr>
        </table>
      </div>
      <div style="background: #F4F8FC; color: #4A607A; padding: 14px 24px; font-size: 12px;">
        Sent from the Study Quest website appointment enquiry form. This enquiry does not automatically confirm an appointment.
      </div>
    </div>
  `;

  return { subject, text, html };
}

/**
 * Server-only email sender for appointment enquiries.
 * Priority:
 *   1. Resend REST API (`RESEND_API_KEY` + `ENQUIRY_FROM_EMAIL` + `ENQUIRY_RECEIVER_EMAIL`)
 *   2. SMTP via Nodemailer (`SMTP_HOST` + `SMTP_PORT` + `SMTP_USER` + `SMTP_PASS` + `ENQUIRY_RECEIVER_EMAIL`)
 *
 * Keeps all credentials strictly server-side. Throws explicit errors if
 * configuration is incomplete or delivery fails.
 */
export async function sendEnquiryEmail(
  data: AppointmentEnquiryInput
): Promise<{ provider: "resend" | "smtp" }> {
  const receiverEmail =
    process.env.ENQUIRY_RECEIVER_EMAIL?.trim() ||
    process.env.ENQUIRY_TO_EMAIL?.trim();

  if (!receiverEmail) {
    throw new EmailConfigError(
      "Missing ENQUIRY_RECEIVER_EMAIL (or ENQUIRY_TO_EMAIL) environment variable."
    );
  }

  const resendApiKey = process.env.RESEND_API_KEY?.trim();
  const resendFromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    process.env.RESEND_FROM_EMAIL?.trim();

  const { subject, text, html } = buildEnquiryEmailContent(data);

  // 1. Preferred provider: Resend REST API
  if (resendApiKey) {
    if (!resendFromEmail) {
      throw new EmailConfigError(
        "RESEND_API_KEY is set, but ENQUIRY_FROM_EMAIL is missing."
      );
    }

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: resendFromEmail,
        to: [receiverEmail],
        reply_to: data.email,
        subject,
        text,
        html,
      }),
    });

    if (!response.ok) {
      const errorBody = await response.text().catch(() => "");
      throw new EmailDeliveryError(
        `Resend API failed with status ${response.status}${errorBody ? `: ${errorBody.slice(0, 200)}` : ""}`
      );
    }

    return { provider: "resend" };
  }

  // 2. Fallback provider: SMTP (Nodemailer)
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPortRaw = process.env.SMTP_PORT?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpFrom =
    process.env.SMTP_FROM?.trim() ||
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    smtpUser;

  if (smtpHost && smtpUser && smtpPass && smtpFrom) {
    const port = Number(smtpPortRaw || 587);
    if (!Number.isInteger(port) || port <= 0 || port > 65535) {
      throw new EmailConfigError(`Invalid SMTP_PORT value: ${smtpPortRaw}`);
    }

    const secure =
      process.env.SMTP_SECURE?.trim().toLowerCase() === "true" || port === 465;

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port,
      secure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    try {
      await transporter.sendMail({
        from: smtpFrom,
        to: receiverEmail,
        replyTo: data.email,
        subject,
        text,
        html,
      });
    } catch (err) {
      const reason = err instanceof Error ? err.message : "Unknown SMTP error";
      throw new EmailDeliveryError(`SMTP send failed: ${reason}`);
    }

    return { provider: "smtp" };
  }

  throw new EmailConfigError(
    "No email provider configured. Set RESEND_API_KEY (+ ENQUIRY_FROM_EMAIL) or SMTP_HOST/SMTP_USER/SMTP_PASS (+ SMTP_PORT, SMTP_FROM)."
  );
}
