import 'dotenv/config';
import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function json(res, status, body) {
  res.setHeader('Content-Type', 'application/json');
  res.status(status).json(body);
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return json(res, 405, { ok: false, code: 'METHOD_NOT_ALLOWED' });
  }

  const { name, email, subject, message } = req.body || {};
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanEmail = typeof email === 'string' ? email.trim() : '';
  const cleanSubject = typeof subject === 'string' ? subject.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (!cleanName || !cleanEmail || !cleanSubject || !cleanMessage) {
    return json(res, 400, {
      ok: false,
      code: 'VALIDATION_ERROR',
      message: 'Please fill in Name, Email, Subject, and Message.',
    });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return json(res, 400, {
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
    return json(res, 400, {
      ok: false,
      code: 'PAYLOAD_TOO_LARGE',
      message: 'One or more fields exceed the allowed character limit.',
    });
  }

  const smtpUser = (process.env.SMTP_USER || '').trim();
  const smtpPass = (process.env.SMTP_PASS || '').trim();
  const receiver =
    (process.env.CONTACT_RECEIVER_EMAIL || '').trim() || smtpUser;

  if (!smtpUser || !smtpPass) {
    return json(res, 503, {
      ok: false,
      code: 'SMTP_NOT_CONFIGURED',
      message: 'SMTP credentials are not configured.',
    });
  }

  const smtpHost = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const smtpPort = Number(process.env.SMTP_PORT || 465);
  const smtpSecure =
    process.env.SMTP_SECURE !== undefined
      ? process.env.SMTP_SECURE === 'true'
      : smtpPort === 465;

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpSecure,
    auth: {
      user: smtpUser,
      pass: smtpPass.replace(/\s+/g, ''),
    },
  });

  const safeName = escapeHtml(cleanName);
  const safeEmail = escapeHtml(cleanEmail);
  const safeSubject = escapeHtml(cleanSubject);
  const safeMessage = escapeHtml(cleanMessage).replaceAll('\n', '<br />');

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${smtpUser}>`,
      to: receiver,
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
        <div style="font-family: Inter, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
          <h2>New Portfolio Contact Message</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr />
          <p><strong>Message:</strong></p>
          <div>${safeMessage}</div>
        </div>
      `,
    });

    return json(res, 200, {
      ok: true,
      message: `Your message has been sent to ${receiver}!`,
    });
  } catch (error) {
    console.error('SMTP send failed:', error?.message || error);
    return json(res, 500, {
      ok: false,
      code: 'SMTP_SEND_FAILED',
      message: 'SMTP delivery failed. Verify the server environment settings.',
    });
  }
}