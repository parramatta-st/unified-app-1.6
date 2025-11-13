import type { NextApiRequest, NextApiResponse } from 'next';

const TARGET = process.env.PRINT_API_URL || '';
const TOKEN = process.env.PRINT_API_TOKEN || '';

async function proxy(req: NextApiRequest, res: NextApiResponse) {
  const action = (req.query.action as string) || 'health';
  if (!TARGET) return res.status(503).json({ ok:false, error:'PRINT_API_URL not set' });

  const url = `${TARGET}/api/${action}`;
  const timeoutMs = Number(process.env.PRINT_PROXY_TIMEOUT_MS || 15000);
  const controller = new AbortController();
  const t = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const init: any = {
      method: req.method,
      headers: {
        'X-PRINT-TOKEN': TOKEN,
        'Content-Type': 'application/json'
      },
      signal: controller.signal
    };
    if (req.method !== 'GET') {
      init.body = JSON.stringify(req.body || {});
    }
    const r = await fetch(url, init);
    const text = await r.text();
    clearTimeout(t);

    // try pass-through JSON or text
    try {
      const j = JSON.parse(text);
      res.status(r.status).json(j);
    } catch {
      res.status(r.status).send(text);
    }
  } catch (err:any) {
    clearTimeout(t);
    res.status(502).json({ ok:false, error: err?.message || 'proxy failed'});
  }
}

export default proxy;
