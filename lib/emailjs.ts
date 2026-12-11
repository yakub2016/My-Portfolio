import emailjs from "@emailjs/browser";

/*
 * Sends the contact form through EmailJS (https://www.emailjs.com).
 * The public key, service ID and template ID are safe to expose in the browser.
 * Set them in .env.local (see .env.example), then rebuild or restart the dev server.
 *
 * Template variables your EmailJS template should use:
 *   {{from_name}}  {{from_email}}  {{phone}}  {{message}}  {{reply_to}}  {{time}}
 * In the template's "To" field, set your own inbox. In "Reply To", use {{reply_to}}.
 */

export type ContactFields = { name: string; email: string; phone: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^\+?[0-9 ()-]{7,20}$/;

export function validateContact(f: ContactFields): ContactErrors {
  const errors: ContactErrors = {};
  if (f.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(f.email.trim())) errors.email = "Please enter a valid email address.";
  if (f.phone.trim() && !PHONE_RE.test(f.phone.trim())) errors.phone = "Please enter a valid phone number.";
  if (f.message.trim().length < 10) errors.message = "Message should be at least 10 characters.";
  return errors;
}

export class ContactNotConfiguredError extends Error {}

export async function sendContact(f: ContactFields): Promise<void> {
  const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
  const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
  const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
  if (!publicKey || !serviceId || !templateId) {
    throw new ContactNotConfiguredError("EmailJS is not configured.");
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      from_name: f.name.trim(),
      from_email: f.email.trim(),
      reply_to: f.email.trim(),
      phone: f.phone.trim() || "not provided",
      message: f.message.trim(),
      time: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
    },
    { publicKey },
  );
}
