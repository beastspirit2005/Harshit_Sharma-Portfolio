import { contactSchema } from '../validators/contact.js';

/**
 * POST /api/contact
 *
 * Validates incoming submissions, filters automated honeypot traffic,
 * and dispatches email via Resend when RESEND_API_KEY is configured.
 * Explicitly returns `delivered: false` when email relay is not configured
 * so the frontend never claims an email was delivered when it was only logged.
 */
export async function handleContact(req, res, next) {
  try {
    const data = contactSchema.parse(req.body);

    // Silent drop if hidden honeypot field is populated
    if (data.website && data.website.trim().length > 0) {
      return res.status(200).json({ ok: true, delivered: true });
    }

    const recipient = process.env.CONTACT_RECIPIENT_EMAIL || 'harshit2500sharma@gmail.com';
    const fromAddress = process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>';

    if (process.env.RESEND_API_KEY) {
      const { Resend } = await import('resend').catch(() => {
        throw new Error('resend package is not installed — run: npm -w apps/api add resend');
      });
      const resend = new Resend(process.env.RESEND_API_KEY);
      const { error } = await resend.emails.send({
        from: fromAddress,
        to: recipient,
        replyTo: data.email,
        subject: data.subject
          ? `[Portfolio] ${data.subject}`
          : `[Portfolio] New message from ${data.name}`,
        text: `From: ${data.name} <${data.email}>\n\n${data.message}`,
      });

      if (error) {
        console.error('[contact-resend-error]', error);
        return res.status(502).json({
          ok: false,
          delivered: false,
          error: 'Email relay failed to deliver message.',
        });
      }

      return res.status(200).json({
        ok: true,
        delivered: true,
        message: 'Message delivered. I will reply shortly.',
      });
    }

    // Structured fallback log when relay key is not yet configured
    console.log(
      '[contact-unconfigured]',
      JSON.stringify({ recipient, name: data.name, email: data.email, ts: new Date().toISOString() })
    );

    return res.status(200).json({
      ok: true,
      delivered: false,
      message: 'Message validated, but email delivery is not yet configured on the server.',
    });
  } catch (err) {
    if (err.name === 'ZodError') {
      return res.status(400).json({ ok: false, errors: err.flatten().fieldErrors });
    }
    next(err);
  }
}
