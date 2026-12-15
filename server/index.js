/*
 * Vitality Elite Club — contact server.
 *
 * One endpoint, POST /api/contact, that emails a contact-form message to the clinic team with
 * Nodemailer. The website's server action calls it (server to server), passing a shared key in
 * the `x-contact-key` header, so the endpoint can't be used by anyone else.
 *
 * Settings come from server/.env (see .env.example). Run with `npm run dev` (restarts on change)
 * or `npm start`.
 */
import express from "express";
import nodemailer from "nodemailer";
import { timingSafeEqual } from "node:crypto";

// Load server/.env, if there is one. Values already set in the environment win.
try {
  process.loadEnvFile(new URL(".env", import.meta.url));
} catch {
  // No .env file: use the environment as it is.
}

const env = process.env;
const PORT = Number(env.PORT) || 4000;
const DRY_RUN = env.MAIL_DRY_RUN === "true";

for (const key of ["CONTACT_API_KEY", "MAIL_TO", "MAIL_FROM", ...(DRY_RUN ? [] : ["SMTP_HOST"])]) {
  if (!env[key]) {
    console.error(`[contact] Missing ${key} in server/.env`);
    process.exit(1);
  }
}

/*
 * The mailer. With MAIL_DRY_RUN=true nothing is sent: the message is built and printed instead,
 * which is handy before the real SMTP details are in place.
 */
const transporter = DRY_RUN
  ? nodemailer.createTransport({ jsonTransport: true })
  : nodemailer.createTransport({
      host: env.SMTP_HOST,
      port: Number(env.SMTP_PORT) || 587,
      secure: env.SMTP_SECURE === "true", // true for port 465, false for 587 (STARTTLS)
      auth: env.SMTP_USER ? { user: env.SMTP_USER, pass: env.SMTP_PASS } : undefined,
    });

const SUBJECTS = {
  general: "General enquiry",
  treatments: "Treatments",
  shop: "Shop & products",
  existing: "Existing appointment",
  press: "Press & partnerships",
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d\s-]{7,20}$/;

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Same rules as the website's form, checked again here so the endpoint never trusts its input. */
function validate(body) {
  const v = {};
  for (const k of ["firstName", "surname", "email", "phone", "subject", "message"]) {
    v[k] = typeof body?.[k] === "string" ? body[k].trim() : "";
  }
  const errors = {};
  if (!v.firstName || v.firstName.length > 80) errors.firstName = "Please enter your first name.";
  if (!v.surname || v.surname.length > 80) errors.surname = "Please enter your surname.";
  if (!EMAIL.test(v.email) || v.email.length > 200) errors.email = "Please enter a valid email address.";
  if (v.phone && !PHONE.test(v.phone)) errors.phone = "Please enter a valid phone number.";
  if (!SUBJECTS[v.subject]) errors.subject = "Please choose a subject.";
  if (v.message.length < 10 || v.message.length > 2000) errors.message = "Please enter a message of 10 to 2,000 characters.";
  return { v, errors };
}

/** Constant-time check of the shared key. */
function keyMatches(given) {
  const a = Buffer.from(String(given ?? ""));
  const b = Buffer.from(env.CONTACT_API_KEY);
  return a.length === b.length && timingSafeEqual(a, b);
}

const app = express();
app.disable("x-powered-by");
app.use(express.json({ limit: "20kb" }));

app.get("/health", (_req, res) => res.json({ ok: true }));

app.post("/api/contact", async (req, res) => {
  if (!keyMatches(req.get("x-contact-key"))) return res.status(401).json({ ok: false, error: "Unauthorised" });

  const { v, errors } = validate(req.body);
  if (Object.keys(errors).length) return res.status(422).json({ ok: false, errors });

  const name = `${v.firstName} ${v.surname}`;
  const topic = SUBJECTS[v.subject];
  const rows = [
    ["Name", name],
    ["Email", v.email],
    ["Phone", v.phone || "—"],
    ["Subject", topic],
  ];

  try {
    const info = await transporter.sendMail({
      from: env.MAIL_FROM,
      to: env.MAIL_TO,
      replyTo: { name, address: v.email }, // "Reply" in the inbox answers the visitor
      subject: `Website enquiry — ${topic} — ${name}`,
      text: `${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\n${v.message}\n`,
      html: `
        <table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px;border-collapse:collapse">
          ${rows.map(([k, val]) => `<tr><td style="color:#777">${k}</td><td>${escapeHtml(val)}</td></tr>`).join("")}
        </table>
        <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap">${escapeHtml(v.message)}</p>`,
    });
    if (DRY_RUN) console.info("[contact] dry run — not sent:\n", JSON.parse(info.message));
    else console.info("[contact] sent", info.messageId);
    res.json({ ok: true });
  } catch (err) {
    console.error("[contact] could not send:", err.message);
    res.status(502).json({ ok: false, error: "Could not send the message" });
  }
});

app.use((_req, res) => res.status(404).json({ ok: false, error: "Not found" }));

app.listen(PORT, () => {
  console.info(`[contact] listening on http://localhost:${PORT}${DRY_RUN ? " (dry run: nothing is sent)" : ""}`);
  if (!DRY_RUN) {
    transporter.verify().catch((err) => console.warn("[contact] SMTP not reachable yet:", err.message));
  }
});
