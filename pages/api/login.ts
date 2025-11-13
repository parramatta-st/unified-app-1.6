import type { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';

export default function handler(req:NextApiRequest, res:NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { password } = req.body || {};
  const expected = process.env.TUTOR_PASSWORD || '';
  if (!password || password !== expected) {
    return res.status(401).json({ ok:false, error: 'Invalid password' });
  }
  // store who & campus for reference (non-sensitive, not required for auth)
  const cookie = serialize('st_auth', '1', {
    httpOnly: true,
    path: '/',
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 7
  });
  res.setHeader('Set-Cookie', cookie);
  return res.json({ ok:true });
}
