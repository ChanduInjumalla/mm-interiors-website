/**
 * GET /api/reels-refresh: extends the Instagram access key, which otherwise
 * runs out after 60 days. Vercel calls this every week (see vercel.json).
 * The answer never contains the key.
 */
const REFRESH_URL = 'https://graph.instagram.com/refresh_access_token';

export default async function handler(req, res) {
  // One real refresh a day at most, however often the address is opened
  res.setHeader('Cache-Control', 'public, s-maxage=86400');
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) return res.status(200).json({ refreshed: false, reason: 'No access key set' });

  try {
    const query = new URLSearchParams({ grant_type: 'ig_refresh_token', access_token: token });
    const answer = await fetch(`${REFRESH_URL}?${query}`, { signal: AbortSignal.timeout(8000) });
    const body = await answer.json();
    if (!answer.ok) throw new Error(body.error?.message || `Instagram answered ${answer.status}`);
    return res.status(200).json({
      refreshed: true,
      daysLeft: Math.floor(body.expires_in / 86400),
      sameKey: body.access_token === token,
    });
  } catch (error) {
    console.error('The Instagram access key could not be extended:', error.message);
    return res.status(200).json({ refreshed: false, reason: 'Instagram did not extend the key' });
  }
}
