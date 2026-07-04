import { Resend } from "resend";

export function isResendConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

export function getResendClient() {
  if (!isResendConfigured()) {
    throw new Error("Resend is not configured.");
  }

  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendContactEmail({ fullname, email, message }) {
  const resend = getResendClient();
  const toEmail = process.env.RESEND_TO_EMAIL || "info@visionaryedits.com";
  const fromEmail =
    process.env.RESEND_FROM_EMAIL || "VisionaryEdits <info@visionaryedits.com>";

  const { error } = await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    replyTo: email,
    subject: `New project inquiry from ${fullname}`,
    html: `
      <h2>New Contact Form Message</h2>
      <p><strong>Name:</strong> ${fullname}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Message:</strong></p>
      <p>${message.replace(/\n/g, "<br>")}</p>
    `,
  });

  if (error) {
    throw error;
  }

  return { success: true };
}
