export default async function handler(req, res) {
  // CORS headers - allow any origin so mobile browsers work
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { prompt, count } = req.body;
  if (!prompt || !count) return res.status(400).json({ error: 'Missing prompt or count' });

  // Rate limit: max 10 requests per IP per hour (simple in-memory, resets on cold start)
  // For production scale, replace with Upstash Redis
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || 'unknown';
  if (!global._rateLimit) global._rateLimit = {};
  const now = Date.now();
  const window = 60 * 60 * 1000; // 1 hour
  if (!global._rateLimit[ip]) global._rateLimit[ip] = { count: 0, reset: now + window };
  if (now > global._rateLimit[ip].reset) global._rateLimit[ip] = { count: 0, reset: now + window };
  global._rateLimit[ip].count++;
  if (global._rateLimit[ip].count > 10) {
    return res.status(429).json({ error: 'Too many requests. Please try again in an hour.' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 4000,
        system: `You are an expert JNVST exam question creator for Class 6 Navodaya Vidyalaya entrance exam. Always return ONLY valid JSON array, no markdown, no explanation, no backticks.`,
        messages: [{ role: 'user', content: `${prompt}\n\nGenerate exactly ${count} questions. Return ONLY the JSON array.` }],
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      return res.status(500).json({ error: 'AI generation failed', detail: err });
    }

    const data = await response.json();
    const text = data.content.filter(b => b.type === 'text').map(b => b.text).join('');
    const clean = text.replace(/```json|```/g, '').trim();

    let questions;
    try {
      questions = JSON.parse(clean);
    } catch (e) {
      return res.status(500).json({ error: 'Failed to parse AI response', raw: clean.slice(0, 200) });
    }

    if (!Array.isArray(questions)) return res.status(500).json({ error: 'AI did not return an array' });

    return res.status(200).json({ questions });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
