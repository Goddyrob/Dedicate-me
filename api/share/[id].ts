import type { VercelRequest, VercelResponse } from '@vercel/node';

const UPSTASH_REST_URL = process.env.UPSTASH_REST_URL;
const UPSTASH_REST_TOKEN = process.env.UPSTASH_REST_TOKEN;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { id } = req.query as { id: string };

  if (!UPSTASH_REST_URL || !UPSTASH_REST_TOKEN) {
    res.status(500).json({ error: 'Upstash not configured' });
    return;
  }

  try {
    const getUrl = `${UPSTASH_REST_URL}/get/${id}`;
    const resp = await fetch(getUrl, {
      headers: {
        'Authorization': `Bearer ${UPSTASH_REST_TOKEN}`
      }
    });

    if (!resp.ok) {
      return res.status(404).json({ error: 'not found' });
    }

    const json = await resp.json();
    const value = json?.result?.value || null;
    if (!value) return res.status(404).json({ error: 'not found' });

    const payload = JSON.parse(value);
    res.status(200).json(payload);
  } catch (err) {
    res.status(500).json({ error: 'failed to read', detail: String(err) });
  }
}
