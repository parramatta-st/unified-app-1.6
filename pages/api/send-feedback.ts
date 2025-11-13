import type { NextApiRequest, NextApiResponse } from 'next';
import nodemailer from 'nodemailer';

async function getEmailByName(name:string): Promise<string|undefined> {
  try {
    const url = process.env.NEXT_PUBLIC_CONTACTS_CSV_URL as string | undefined;
    if (!url) return undefined;
    const res = await fetch(url, { cache:'no-store' });
    const text = await res.text();
    // simple CSV scan
    const lines = text.split(/\r?\n/);
    const header = (lines.shift() || '').split(',');
    const nameIdx = header.findIndex(h => /name/i.test(h));
    const emailIdx = header.findIndex(h => /email/i.test(h));
    for (const ln of lines) {
      if (!ln.trim()) continue;
      const cols = ln.split(',');
      const n = (cols[nameIdx]||'').trim();
      const e = (cols[emailIdx]||'').trim();
      if (n.toLowerCase() === name.toLowerCase()) return e;
    }
  } catch {}
  return undefined;
}

export default async function handler(req:NextApiRequest, res:NextApiResponse){
  if (req.method !== 'POST') return res.status(405).end();
  const { toName, toEmail, subject, text } = req.body || {};
  if (!toName && !toEmail) return res.status(400).json({ ok:false, error:'Missing recipient' });

  const smtpUser = process.env.MAIL_USER || '';
  const smtpPass = process.env.MAIL_PASS || '';
  const replyTo = process.env.REPLY_TO || smtpUser;
  const fromName = process.env.NEXT_PUBLIC_CAMPUS_NAME || 'Success Tutoring Parramatta';

  if (!smtpUser || !smtpPass) return res.status(500).json({ ok:false, error:'MAIL_USER/PASS not configured' });

  let recipient = toEmail;
  if (!recipient && toName) recipient = await getEmailByName(toName);
  if (!recipient) return res.status(400).json({ ok:false, error:'Could not resolve student email' });

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: { user: smtpUser, pass: smtpPass }
  });

  try {
    const info = await transporter.sendMail({
      from: `${fromName} <${smtpUser}>`,
      to: recipient,
      replyTo,
      subject: subject || `${fromName} Feedback`,
      text: text || '',
    });
    res.json({ ok:true, id: info.messageId });
  } catch (e:any) {
    res.status(500).json({ ok:false, error: e?.message || 'send failed' });
  }
}
