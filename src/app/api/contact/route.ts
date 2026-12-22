import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  service?: unknown;
  budget?: unknown;
  description?: unknown;
  website?: unknown; // honeypot field
}

const ALLOWED_SERVICES = new Set([
  "Hardware & IT Services",
  "IT Services",
  "Web & App Development",
  "AI Solutions",
  "Full-Stack / Custom Software",
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitStore.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitStore.set(ip, timestamps);
  return false;
}

function asTrimmedString(value: unknown, maxLength: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_ALLOWED_REGEX = /^[+\d\s\-()]{7,24}$/;

export async function POST(request: NextRequest) {
  const clientIp = getClientIp(request);

  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      {
        status: "rate_limited",
        message:
          "Too many enquiry requests from this connection. Please wait a few minutes and try again.",
      },
      { status: 429, headers: { "Retry-After": "600" } }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      {
        status: "validation_error",
        message: "Invalid JSON request payload.",
      },
      { status: 400 }
    );
  }

  // Honeypot spam check: real users leave this field empty
  const honeypot = asTrimmedString(body.website, 100);
  if (honeypot.length > 0) {
    return NextResponse.json(
      {
        status: "validation_error",
        message: "Submission rejected by automated spam check.",
      },
      { status: 400 }
    );
  }

  const name = asTrimmedString(body.name, 120);
  const email = asTrimmedString(body.email, 160);
  const phone = asTrimmedString(body.phone, 30);
  const company = asTrimmedString(body.company, 140);
  const service = asTrimmedString(body.service, 80);
  const budget = asTrimmedString(body.budget, 80);
  const description = asTrimmedString(body.description, 4000);

  const errors: Record<string, string> = {};

  if (name.length < 2) {
    errors.name = "Please enter your full name (at least 2 characters).";
  }
  if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid business email address.";
  }
  const digitCount = phone.replace(/\D/g, "").length;
  if (!PHONE_ALLOWED_REGEX.test(phone) || digitCount < 7 || digitCount > 15) {
    errors.phone = "Please enter a valid phone number (7 to 15 digits).";
  }
  if (!ALLOWED_SERVICES.has(service)) {
    errors.service = "Please select a valid service category.";
  }
  if (description.length < 3) {
    errors.description =
      "Please enter a brief message or project description.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      {
        status: "validation_error",
        message: "Please review the highlighted fields and try again.",
        errors,
      },
      { status: 400 }
    );
  }

  // Strictly read SMTP configuration from server environment variables
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const receiverEmail = process.env.CONTACT_RECEIVER_EMAIL?.trim();
  const smtpPort = Number(process.env.SMTP_PORT || "587");
  const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;

  if (!smtpHost || !smtpUser || !smtpPass || !receiverEmail) {
    return NextResponse.json(
      {
        status: "not_configured",
        message:
          "Automated email dispatch is awaiting server SMTP environment configuration. Please use the direct email option below to send your pre-filled enquiry.",
      },
      { status: 503 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: Number.isFinite(smtpPort) ? smtpPort : 587,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const plainTextBody = [
      "New Project Enquiry — Tagveda",
      "----------------------------------------",
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Company: ${company || "Not provided"}`,
      `Service Required: ${service}`,
      `Estimated Budget: ${budget || "Not specified"}`,
      "",
      "Project Description:",
      description,
    ].join("\n");

    await transporter.sendMail({
      from: `"TAGVEDA Website Enquiry" <${smtpUser}>`,
      to: receiverEmail,
      replyTo: email,
      subject: `[TAGVEDA Enquiry] ${service} — ${name}`,
      text: plainTextBody,
    });

    return NextResponse.json(
      {
        status: "sent",
        message:
          "Thank you. Your enquiry has been dispatched to Tagveda.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form SMTP dispatch failed:", error);
    return NextResponse.json(
      {
        status: "delivery_error",
        message:
          "We could not dispatch your enquiry via SMTP at this moment. Please use the direct email button below.",
      },
      { status: 502 }
    );
  }
}
