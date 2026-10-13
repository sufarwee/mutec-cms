import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../data/site';
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const GET: APIRoute = async () => {
  const news = (await getCollection('news', (n) => !n.data.draft)).sort((a, b) => +b.data.date - +a.data.date);
  const items = news.map((n) => `<item><title>${esc(n.data.title)}</title><link>${site.url}/news/${n.id}</link><guid>${site.url}/news/${n.id}</guid><pubDate>${n.data.date.toUTCString()}</pubDate><category>${esc(n.data.category)}</category><description>${esc(n.data.summary)}</description></item>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>ข่าวและประกาศ ${esc(site.nameTh)}</title><link>${site.url}/news</link><description>ข่าว ประกาศ และกิจกรรมของ ${site.short}</description><language>th</language>${items}</channel></rss>`, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
