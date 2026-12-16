import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const runtime = "nodejs";

interface ContactPayload {
  name?: string;
  email?: string;
  service?: string;
  budget?: string;
  timeline?: string;
  message?: string;
  source?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const service = (body.service ?? "").trim();
  const budget = (body.budget ?? "").trim();
  const timeline = (body.timeline ?? "").trim();
  const message = (body.message ?? "").trim();
  const source = (body.source ?? "Website Inquiry").trim();

  if (!name || !email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: "Please provide a valid name and work email." },
      { status: 400 }
    );
  }

  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPortRaw = process.env.SMTP_PORT?.trim() || "465";
  const smtpPort = Number.parseInt(smtpPortRaw, 10);
  const smtpSecureRaw = process.env.SMTP_SECURE?.trim().toLowerCase();
  const smtpSecure =
    smtpSecureRaw !== undefined ? smtpSecureRaw === "true" : smtpPort === 465;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS;
  const mailFrom = process.env.MAIL_FROM?.trim() || smtpUser;
  const mailTo = process.env.MAIL_TO?.trim() || smtpUser;
  const mailCc = process.env.MAIL_CC?.trim();

  if (
    !smtpHost ||
    Number.isNaN(smtpPort) ||
    !smtpUser ||
    !smtpPass ||
    !mailFrom ||
    !mailTo
  ) {
    return NextResponse.json(
      { error: "Email service is not configured on the server." },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const rows: Array<[string, string]> = [
    ["Source", source],
    ["Name", name],
    ["Email", email],
    ...(service ? [["Service / Platform", service] as [string, string]] : []),
    ...(budget ? [["Estimated Budget", budget] as [string, string]] : []),
    ...(timeline ? [["Project Timeline", timeline] as [string, string]] : []),
    ...(message ? [["Project Details", message] as [string, string]] : []),
  ];

  const textLines = rows.map(([label, val]) => `${label}: ${val}`).join("\n");
  const htmlRows = rows
    .map(
      ([label, val]) =>
        `<tr><td style="padding:8px 12px;border:1px solid #e2e8f0;font-weight:600;background:#f8fafc;">${escapeHtml(
          label
        )}</td><td style="padding:8px 12px;border:1px solid #e2e8f0;white-space:pre-wrap;">${escapeHtml(
          val
        )}</td></tr>`
    )
    .join("");

  try {
    await transporter.sendMail({
      from: mailFrom,
      to: mailTo,
      ...(mailCc ? { cc: mailCc } : {}),
      replyTo: email,
      subject: `[${source}] New Inquiry from ${name}`,
      text: textLines,
      html: `<div style="font-family:Arial,sans-serif;color:#0f172a;"><h2 style="margin-bottom:16px;">New Project Inquiry</h2><table style="border-collapse:collapse;width:100%;max-width:640px;">${htmlRows}</table></div>`,
    });

    return NextResponse.json({
      ok: true,
      message: "Inquiry dispatched successfully.",
    });
  } catch (err) {
    console.error("SMTP sendMail failed:", err);
    return NextResponse.json(
      { error: "Failed to send inquiry email. Please try again later." },
      { status: 502 }
    );
  }
}
