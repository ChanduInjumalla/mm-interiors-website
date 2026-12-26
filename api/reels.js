/**
 * GET /api/reels: the newest videos from the business Instagram account.
 *
 * The access key stays on the server, in the INSTAGRAM_ACCESS_TOKEN setting on
 * Vercel. Answers are kept for 15 minutes, so a new video shows up by itself.
 */
const MEDIA_URL = 'https://graph.instagram.com/v27.0/me/media';
const FIELDS = 'id,media_type,media_url,thumbnail_url,permalink,caption,timestamp';
const MAX_REELS = 7;

/* First line of the caption, without its hashtags */
const toTitle = (caption = '') => {
  const line = caption.split('\n').map((l) => l.replace(/#\S+/g, '').trim()).find(Boolean) || '';
  return line.length > 90 ? `${line.slice(0, 87).trimEnd()}...` : line;
};

export default async function handler(req, res) {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  if (!token) {
    res.setHeader('Cache-Control', 'public, s-maxage=60');
    return res.status(200).json({ reels: [] });
  }

  try {
    const query = new URLSearchParams({ fields: FIELDS, limit: '40', access_token: token });
    const answer = await fetch(`${MEDIA_URL}?${query}`, { signal: AbortSignal.timeout(8000) });
    const body = await answer.json();
    if (!answer.ok) throw new Error(body.error?.message || `Instagram answered ${answer.status}`);

    const reels = body.data
      .filter((m) => m.media_type === 'VIDEO' && m.thumbnail_url && m.permalink)
      .slice(0, MAX_REELS)
      .map((m) => ({
        id: m.id,
        title: toTitle(m.caption),
        date: new Date(m.timestamp).toISOString(),
        cover: m.thumbnail_url,
        // Instagram leaves the file out when a video uses licensed music
        video: m.media_url || null,
        link: m.permalink,
      }));

    res.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    return res.status(200).json({ reels });
  } catch (error) {
    console.error('Instagram videos could not be loaded:', error.message);
    res.setHeader('Cache-Control', 'public, s-maxage=60');
    return res.status(200).json({ reels: [] });
  }
}
