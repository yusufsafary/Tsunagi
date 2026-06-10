export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const { url } = req.query;
  if (!url) return res.status(400).json({ error: 'Missing tweet URL' });

  const tweetUrlPattern = /https?:\/\/(www\.)?(twitter\.com|x\.com)\/\w+\/status\/(\d+)/i;
  const match = url.match(tweetUrlPattern);
  if (!match) return res.status(400).json({ error: 'Invalid tweet URL' });

  const tweetId = match[3];

  try {
    // Fetch via oEmbed (server-side, no CORS restriction)
    const oembedUrl = `https://publish.twitter.com/oembed?url=${encodeURIComponent(url)}&omit_script=1`;
    const response = await fetch(oembedUrl, {
      redirect: 'follow',
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; TsunagiBot/1.0)' },
    });

    if (!response.ok) {
      return res.status(404).json({ valid: false, error: 'Tweet not found or is private' });
    }

    const data = await response.json();
    const rawHtml = data.html || '';

    // Strip HTML tags and decode entities
    const text = rawHtml
      .replace(/<[^>]+>/g, ' ')
      .replace(/&amp;/g, '&')
      .replace(/&#36;/g, '$')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"')
      .toLowerCase();

    const hasTicker = text.includes('$tsunagi') || text.includes('#tsunagi');

    return res.status(200).json({
      valid: hasTicker,
      tweetId,
      error: hasTicker ? null : 'Tweet does not contain $TSUNAGI',
    });
  } catch (err) {
    return res.status(500).json({ valid: false, error: 'Could not verify tweet. Try again.' });
  }
}
