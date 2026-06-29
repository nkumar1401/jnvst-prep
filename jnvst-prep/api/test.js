export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) return res.status(200).json({ status: 'KEY_MISSING', msg: 'Set ANTHROPIC_API_KEY in Vercel env vars' });
  return res.status(200).json({ status: 'OK', msg: 'App running. Question bank loaded — no API needed.' });
}
