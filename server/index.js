import 'dotenv/config';
import express from 'express';
import nodemailer from 'nodemailer';

const app = express();
const PORT = Number(process.env.PORT || 5000);
const RECEIVER_EMAIL =
  process.env.CONTACT_RECEIVER_EMAIL || 'narayanansankar026@gmail.com';

app.use(express.json({ limit: '64kb' }));

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function isSmtpConfigured() {
  const user = (process.env.SMTP_USER || '').trim();
  const pass = (process.env.SMTP_PASS || '').trim();
  return Boolean(user && pass && !pass.includes('your_16_char'));
}

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    smtpConfigured: isSmtpConfigured(),
    receiver: RECEIVER_EMAIL,
  });
});

app.post('/api/contact', async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return res.status(400).json({
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Please fill in Name, Email, Subject, and Message.',
    });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(cleanEmail)) {
    return res.status(400).json({
      ok: false,
      code: 'INVALID_EMAIL',
      message: 'Please enter a valid email address.',
    });
  }

  if (
    cleanName.length > 120 ||
    cleanEmail.length > 160 ||
    cleanSubject.length > 200 ||
    cleanMessage.length > 5000
  ) {
    return res.status(400).json({
      ok: false,
      code: 'PAYLOAD_TOO_LARGE',
      message: 'One or more fields exceed the allowed character limit.',
    });
  }

  if (!isSmtpConfigured()) {
    return res.status(503).json({
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      message:
        'SMTP credentials are not configured yet. Add your Gmail App Password to SMTP_PASS in .env and restart the server.',
    });
  }

  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465;
  const smtpUser = process.env.SMTP_USER.trim();
  const smtpPass = process.env.SMTP_PASS.replace(/\s+/g, '');

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(cleanMessage).replaceAll('\n', '<br />');

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: RECEIVER_EMAIL,
      replyTo: `${cleanName} <${cleanEmail}>`,
      subject: `[Portfolio Contact] ${cleanSubject}`,
      text: [
        'New message from your Developer Portfolio:',
        '',
        `Name: ${cleanName}`,
        `Email: ${cleanEmail}`,
        `Subject: ${cleanSubject}`,
        '',
        'Message:',
        cleanMessage,
      ].join('\n'),
      html: `
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0b122b; color: #f8fafc; border-radius: 16px;">
          <h2 style="margin: 0 0 16px; color: #38bdf8;">New Portfolio Contact Message</h2>
          <p style="margin: 6px 0;"><strong>Name:</strong> ${safeName}</p>
          <p style="margin: 6px 0;"><strong>Email:</strong> ${safeEmail}</p>
          <p style="margin: 6px 0;"><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border: 0; border-top: 1px solid rgba(148,163,184,0.25); margin: 18px 0;" />
          <p style="margin: 0 0 8px;"><strong>Message:</strong></p>
          <div style="line-height: 1.6; color: #e2e8f0;">${safeMessage}</div>
        </div>
      `,
    });

    return res.status(200).json({
      ok: true,
      message: `Your message has been sent to ${RECEIVER_EMAIL}!`,
    });
  } catch (error) {
    console.error('SMTP send failed:', error?.message || error);
    return res.status(500).json({
      ok: false,
      code: 'SMTP_SEND_FAILED',
      message:
        'SMTP delivery failed. Verify your Gmail App Password (SMTP_PASS) and SMTP settings in .env.',
    });
  }
});

app.listen(PORT, '127.0.0.1', () => {
  console.log(
    `SMTP contact server listening on http://127.0.0.1:${PORT} (receiver: ${RECEIVER_EMAIL}, configured: ${isSmtpConfigured()})`
  );
});
