export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(200).json({ status: 'FAIL', reason: 'ANTHROPIC_API_KEY not set' });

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
        max_tokens: 20,
        messages: [{ role: 'user', content: 'Say OK' }],
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return res.status(200).json({ status: 'FAIL', code: response.status, detail: data?.error?.message });
    }
    return res.status(200).json({ status: 'OK', model: data?.model, key_prefix: apiKey.slice(0,12)+'...' });
  } catch (err) {
    return res.status(200).json({ status: 'FAIL', reason: err.message });
  }
}
