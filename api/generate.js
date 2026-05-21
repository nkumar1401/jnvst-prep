export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'ANTHROPIC_API_KEY not set in Vercel Environment Variables' });
  }

  const { prompt, count } = req.body || {};
  if (!prompt || !count) return res.status(400).json({ error: 'Missing prompt or count' });

  // Rate limit: 20 tests per IP per hour
  const ip = req.headers['x-forwarded-for']?.split(',')[0].trim() || 'unknown';
  if (!global._rl) global._rl = {};
  const now = Date.now();
  if (!global._rl[ip] || now > global._rl[ip].reset) global._rl[ip] = { n: 0, reset: now + 3600000 };
  global._rl[ip].n++;
  if (global._rl[ip].n > 20) {
    return res.status(429).json({ error: 'Too many requests. Try again in an hour.' });
  }

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-5',
        max_tokens: 4000,
        system: 'You are an expert JNVST exam question creator for Class 6 Navodaya Vidyalaya entrance exam. Always return ONLY a valid JSON array. No markdown, no backticks, no explanation. Start your response with [ and end with ].',
        messages: [{
          role: 'user',
          content: `${prompt}\n\nGenerate exactly ${count} questions. Your entire response must be ONLY the JSON array starting with [ and ending with ]. Nothing else.`
        }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      // Return the exact Anthropic error so we can diagnose
      return res.status(500).json({
        error: `Anthropic API error ${response.status}`,
        detail: data?.error?.message || JSON.stringify(data)
      });
    }

    const text = (data.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('');

    // Strip markdown fences if present
    const clean = text.replace(/^```(?:json)?\s*/m, '').replace(/\s*```$/m, '').trim();

    let questions;
    try {
      questions = JSON.parse(clean);
    } catch (e) {
      // Try extracting JSON array from anywhere in the text
      const match = clean.match(/\[[\s\S]*\]/);
      if (match) {
        try { questions = JSON.parse(match[0]); } catch(e2) {}
      }
      if (!questions) {
        return res.status(500).json({
          error: 'Could not parse AI response as JSON',
          raw: clean.slice(0, 500)
        });
      }
    }

    if (!Array.isArray(questions)) {
      return res.status(500).json({ error: 'AI did not return a JSON array' });
    }

    return res.status(200).json({ questions });

  } catch (err) {
    return res.status(500).json({ error: 'Fetch failed: ' + err.message });
  }
}
