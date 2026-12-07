import 'dotenv/config';

export default function handler(_req, res) {
  const smtpConfigured = Boolean(
    (process.env.SMTP_USER || '').trim() &&
    (process.env.SMTP_PASS || '').trim()
  );

  res.status(200).json({ ok: true, smtpConfigured });
}