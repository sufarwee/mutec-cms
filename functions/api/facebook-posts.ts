// Cloudflare Pages Function: GET /api/facebook-posts -> โพสต์ล่าสุดของเพจ (ผ่าน Facebook Graph API)
// ตั้งค่าใน Cloudflare Pages > Settings > Environment variables:
//   FB_PAGE_ID     = ID หรือชื่อเพจ (เช่น mutec.ac.th)
//   FB_PAGE_TOKEN  = Page Access Token (แบบไม่หมดอายุ) — เก็บเป็น Secret
//   FB_GRAPH_VERSION (ไม่บังคับ) เช่น v21.0
// หรือแบบไม่ต้องใช้ token: FB_RSS_URL = ลิงก์ RSS ของเพจที่สร้างจาก rss.app / fetchrss.com
// token อยู่ฝั่งเซิร์ฟเวอร์เท่านั้น ผลลัพธ์ถูก cache 30 นาทีเพื่อไม่ให้ยิง API บ่อย
interface Env { FB_PAGE_ID?: string; FB_PAGE_TOKEN?: string; FB_GRAPH_VERSION?: string; FB_RSS_URL?: string }
type Ctx = { request: Request; env: Env; waitUntil: (p: Promise<unknown>) => void };

export const onRequestGet = async ({ request, env, waitUntil }: Ctx): Promise<Response> => {
  const json = (body: unknown, status = 200, maxAge = 1800) =>
    new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${maxAge}` } });
  if (!(env.FB_PAGE_ID && env.FB_PAGE_TOKEN) && !env.FB_RSS_URL) return json({ error: 'not_configured', posts: [] }, 503, 60);

  const cache = (caches as unknown as { default: Cache }).default;
  const key = new Request(new URL('/api/facebook-posts?v=1', request.url).toString());
  const hit = await cache.match(key);
  if (hit) return hit;

  if (!(env.FB_PAGE_ID && env.FB_PAGE_TOKEN) && env.FB_RSS_URL) {
    const rr = await fetch(env.FB_RSS_URL, { headers: { 'user-agent': 'MUTEC-website' } });
    if (!rr.ok) return json({ error: 'rss_error', status: rr.status, posts: [] }, 502, 60);
    const res = json({ posts: parseRss(await rr.text()).slice(0, 6) });
    waitUntil(cache.put(key, res.clone()));
    return res;
  }

  const v = env.FB_GRAPH_VERSION || 'v21.0';
  const url = `https://graph.facebook.com/${v}/${encodeURIComponent(env.FB_PAGE_ID)}/posts?fields=message,full_picture,permalink_url,created_time,status_type&limit=10&access_token=${encodeURIComponent(env.FB_PAGE_TOKEN)}`;
  const r = await fetch(url);
  if (!r.ok) return json({ error: 'graph_error', status: r.status, posts: [] }, 502, 60);
  const data = (await r.json()) as { data?: { message?: string; full_picture?: string; permalink_url: string; created_time: string }[] };
  const posts = (data.data ?? [])
    .filter((p) => p.message || p.full_picture)
    .slice(0, 6)
    .map((p) => ({ text: (p.message ?? '').slice(0, 400), image: p.full_picture ?? null, url: p.permalink_url, date: p.created_time }));
  const res = json({ posts });
  waitUntil(cache.put(key, res.clone()));
  return res;
};

// อ่าน RSS (rss.app / fetchrss) -> โพสต์
function parseRss(xml: string) {
  const dec = (t: string) => t.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  const tag = (s: string, n: string) => { const m = s.match(new RegExp(`<${n}[^>]*>([\\s\\S]*?)</${n}>`)); return m ? dec(m[1]).trim() : ''; };
  return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map(([, it]) => {
    const desc = tag(it, 'description');
    const img = it.match(/<(?:media:content|enclosure)[^>]*url="([^"]+)"/)?.[1] || desc.match(/<img[^>]+src="([^"]+)"/)?.[1] || null;
    const text = (desc.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim() || tag(it, 'title')).slice(0, 400);
    const d = tag(it, 'pubDate');
    return { text, image: img ? dec(img) : null, url: tag(it, 'link'), date: d ? new Date(d).toISOString() : new Date().toISOString() };
  });
}
