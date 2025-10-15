import type { VercelRequest, VercelResponse } from '@vercel/node';

const UPSTASH_REST_URL = process.env.UPSTASH_REST_URL;
const UPSTASH_REST_TOKEN = process.env.UPSTASH_REST_TOKEN;
const TTL_SECONDS = Number(process.env.SHARE_TTL_SECONDS || 60 * 60 * 24 * 30); // default 30 days

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  if (!UPSTASH_REST_URL || !UPSTASH_REST_TOKEN) {
    res.status(500).json({ error: 'Upstash not configured' });
    return;
  }

  const payload = req.body;
  const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

  try {
    const setUrl = `${UPSTASH_REST_URL}/set/${id}`;
    const body = JSON.stringify({ value: JSON.stringify(payload), ex: TTL_SECONDS });
    const resp = await fetch(setUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${UPSTASH_REST_TOKEN}`,
        'Content-Type': 'application/json'
      },
      body
    });

    if (!resp.ok) {
      const text = await resp.text();
      res.status(500).json({ error: 'Upstash set failed', detail: text });
      return;
    }

    res.status(200).json({ id });
  } catch (err) {
    res.status(500).json({ error: 'failed to store', detail: String(err) });
  }
}
