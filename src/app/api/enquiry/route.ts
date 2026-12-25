import { NextResponse } from "next/server";
import { appointmentEnquirySchema } from "@/lib/validation/enquiry";
import {
  EmailConfigError,
  EmailDeliveryError,
  sendEnquiryEmail,
} from "@/lib/mail/sendEnquiryEmail";

// Ensure Node.js runtime so Nodemailer SMTP works cleanly in all deployments.
export const runtime = "nodejs";

// In-memory rate limiter (per server instance). Configured via env vars.
const RATE_LIMIT_MAX = Number(process.env.ENQUIRY_RATE_LIMIT_MAX || 5);
const RATE_LIMIT_WINDOW_MS = Number(
  process.env.ENQUIRY_RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000
);

const ipRequests = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW_MS;
  const recent = (ipRequests.get(ip) ?? []).filter((ts) => ts > windowStart);

  if (recent.length >= RATE_LIMIT_MAX) {
    ipRequests.set(ip, recent);
    return true;
  }

  recent.push(now);
  ipRequests.set(ip, recent);
  return false;
}

/**
 * POST /api/enquiry
 * Validates appointment enquiries server-side, checks honeypot & rate limit,
 * and sends notification email using RESEND_API_KEY (preferred) or SMTP_*.
 *
 * Reliability guarantee:
 * Never fakes success. Missing env vars or delivery errors are logged server-side
 * and return HTTP 500 with a clear user-facing error message.
 */
export async function POST(request: Request) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        error:
          "Too many enquiry requests from this device. Please wait a few minutes and try again, or call us directly at 056-590772, 9855013794, or 9855014531.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please check your details and try again." },
      { status: 400 }
    );
  }

  const parsed = appointmentEnquirySchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }

    return NextResponse.json(
      {
        error: "Please correct the highlighted fields and try again.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Reject spam if honeypot was filled
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Submission could not be processed." },
      { status: 400 }
    );
  }

  try {
    await sendEnquiryEmail(data);

    return NextResponse.json(
      {
        message:
          "Your consultation enquiry has been sent to Study Quest. Our team will follow up directly to confirm availability.",
      },
      { status: 200 }
    );
  } catch (err) {
    if (err instanceof EmailConfigError) {
      console.error("[/api/enquiry] Email configuration error:", err.message);
    } else if (err instanceof EmailDeliveryError) {
      console.error("[/api/enquiry] Email delivery error:", err.message);
    } else {
      console.error(
        "[/api/enquiry] Unexpected email error:",
        err instanceof Error ? err.message : "Unknown error"
      );
    }

    return NextResponse.json(
      {
        error:
          "We could not deliver your enquiry because the server email service is unavailable or not configured. Please try again later or contact Study Quest directly at 056-590772, 9855013794, or 9855014531, or email info@studyquest.com.np.",
      },
      { status: 500 }
    );
  }
}
