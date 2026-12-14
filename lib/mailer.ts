import nodemailer, { type Transporter } from "nodemailer";

/**
 * Gmail SMTP transport. Needs, in Vercel env vars (never in code):
 *   GMAIL_USER          the Gmail address that sends (onewestkitchen@gmail.com)
 *   GMAIL_APP_PASSWORD  a 16-character Google App Password for that account (not the normal password)
 */
let transporter: Transporter | null = null;

export function mailConfigured() {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

export function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true, // TLS from the first byte
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, ""),
      },
      tls: { minVersion: "TLSv1.2", rejectUnauthorized: true },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
  }
  return transporter;
}
