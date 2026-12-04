import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { STUDIO_INFO } from "@/data/studio";

interface ContactPayload {
  topic?: string;
  name?: string;
  email?: string;
  message?: string;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  const topic = (body.topic ?? "General Studio Inquiry").trim();
  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "Name, email, and message are required." },
      { status: 400 }
    );
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const smtpHost = process.env.SMTP_HOST?.trim() || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim() || STUDIO_INFO.email;

  if (!smtpUser || !smtpPass) {
    return NextResponse.json({
      ok: true,
      delivered: false,
      mode: "mailto",
      to: toEmail,
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    await transporter.sendMail({
      from: `"Octopus Games Website" <${smtpUser}>`,
      to: toEmail,
      replyTo: `"${name}" <${email}>`,
      subject: `[Octopus Games] ${topic} — ${name}`,
      text: [
        `Inquiry Category: ${topic}`,
        `Name: ${name}`,
        `Email: ${email}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #111; line-height: 1.5;">
          <h2 style="margin: 0 0 12px;">New Inquiry — Octopus Games</h2>
          <p style="margin: 4px 0;"><strong>Category:</strong> ${escapeHtml(topic)}</p>
          <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p style="margin: 4px 0;"><strong>Reply-To Email:</strong> ${escapeHtml(email)}</p>
          <hr style="margin: 16px 0; border: none; border-top: 1px solid #ddd;" />
          <p style="white-space: pre-wrap; margin: 0;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return NextResponse.json({
      ok: true,
      delivered: true,
      mode: "smtp",
      to: toEmail,
    });
  } catch (err) {
    console.error("Failed to send contact email via SMTP:", err);
    return NextResponse.json(
      {
        ok: false,
        error:
          "Email server delivery failed. Please use Gmail or your mail app below, or email octopusgames2026@gmail.com directly.",
      },
      { status: 502 }
    );
  }
}
