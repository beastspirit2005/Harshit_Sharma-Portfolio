import { contactSchema } from '../validators/contact.js';

/**
 * POST /api/contact
 *
 * Validates incoming message and either:
 *   - Calls the configured email service (Resend / SMTP — to be wired by user)
 *   - Falls back to logging to stdout for development
 */
export async function handleContact(req, res, next) {
  try {
    const data = contactSchema.parse(req.body);

    // ── Email delivery ───────────────────────────────────────────────────────
    // Wire this once the user selects an email provider:
    //   RESEND_API_KEY  → Resend (npm i resend)
    //   SMTP_*          → Nodemailer
    // For now we log to stdout so the endpoint is fully functional end-to-end.
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'harshit2005sharma@gmail.com';

    if (process.env.RESEND_API_KEY) {
      // Lazy import — only resolves if the user has installed the `resend` package
      const { Resend } = await import('resend').catch(() => {
        throw new Error('resend package is not installed — run: npm -w apps/api add resend');
      });
      const resend = new Resend(process.env.RESEND_API_KEY);
      await resend.emails.send({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to:   recipient,
        replyTo: data.email,
        subject: data.subject
          ? `[Portfolio] ${data.subject}`
          : `[Portfolio] New message from ${data.name}`,
        text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
      });
    } else {
      // Development fallback — structured log
      console.log('[contact]', JSON.stringify({ recipient, ...data, ts: new Date().toISOString() }));
    }

    return res.status(200).json({ ok: true, message: 'Message received. I will reply shortly.' });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ ok: false, errors: err.flatten().fieldErrors });
    }
    next(err);
  }
}
