import type { NextApiRequest, NextApiResponse } from 'next';
import { serialize } from 'cookie';

export default function handler(req:NextApiRequest, res:NextApiResponse) {
  const cookie = serialize('st_auth', '', { httpOnly:true, path:'/', maxAge:0 });
  res.setHeader('Set-Cookie', cookie);
  res.json({ ok:true });
}
