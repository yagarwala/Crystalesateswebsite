import nodemailer from "nodemailer";
import type { Logger } from "pino";
import type { Inquiry } from "@workspace/db";

const DEFAULT_NOTIFY_TO = "admin@crystalestates.us";

function getSmtpSettings() {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS;

  if (!host || !Number.isInteger(port) || port <= 0 || !user || !pass) return null;
  return {
    host,
    port,
    user,
    pass,
    to: process.env.NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO,
  };
}

export async function notifyInquiry(inquiry: Inquiry, requestLogger: Logger): Promise<void> {
  const settings = getSmtpSettings();
  if (!settings) {
    requestLogger.info(
      { event: "inquiry_notification_skipped" },
      "Inquiry email notification skipped because SMTP is not configured",
    );
    return;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: settings.host,
      port: settings.port,
      secure: settings.port === 465,
      auth: { user: settings.user, pass: settings.pass },
      connectionTimeout: 8_000,
      greetingTimeout: 8_000,
      socketTimeout: 10_000,
    });
    const rows = [
      `Form: ${inquiry.formType}`,
      `Purpose: ${inquiry.purpose ?? "—"}`,
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Phone: ${inquiry.phone ?? "—"}`,
      `City: ${inquiry.city ?? "—"}`,
      `Land location: ${inquiry.landLocation ?? "—"}`,
      `Approximate land size: ${inquiry.approximateLandSize ?? "—"}`,
      `Company: ${inquiry.company ?? "—"}`,
      `Discipline: ${inquiry.discipline ?? "—"}`,
      `Website: ${inquiry.website ?? "—"}`,
      `Message:`,
      inquiry.message ?? "—",
      `Source page: ${inquiry.sourcePagePath}`,
    ];
    await transporter.sendMail({
      from: settings.user,
      to: settings.to,
      subject: `Crystal Estates inquiry · ${inquiry.formType}`,
      text: rows.join("\n"),
    });
    requestLogger.info({ event: "inquiry_notification_sent" }, "Inquiry email notification sent");
  } catch {
    requestLogger.warn(
      { event: "inquiry_notification_failed" },
      "Inquiry was saved but its email notification failed",
    );
  }
}
