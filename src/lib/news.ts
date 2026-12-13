import { XMLParser } from 'fast-xml-parser';
import { z } from 'zod';
import type { Database } from '@/integrations/supabase/types';
export type Article = Database['public']['Tables']['articles']['Row'];
export type Source = Database['public']['Tables']['sources']['Row'];
export const feedConnectors = {
  mizzima: { url: 'https://eng.mizzima.com/feed', label: 'Mizzima', hosts: ['eng.mizzima.com'] },
  dvb: { url: 'https://english.dvb.no/feed', label: 'Democratic Voice of Burma', hosts: ['english.dvb.no'] },
  irrawaddy: { url: 'https://www.irrawaddy.com/feed', label: 'The Irrawaddy', hosts: ['www.irrawaddy.com', 'irrawaddy.com'] },
  bbc: { url: 'https://feeds.bbci.co.uk/news/world/rss.xml', label: 'BBC World', hosts: ['feeds.bbci.co.uk'] },
};
export const categories = ['Conflict', 'Politics', 'Humanitarian', 'Economy', 'Environment', 'Other'] as const;
export const regions = ['Sagaing', 'Mandalay', 'Yangon', 'Rakhine', 'Shan', 'Kachin', 'Chin', 'Kayin', 'Kayah', 'Mon', 'Magway', 'Bago', 'Ayeyarwady', 'Tanintharyi', 'Naypyidaw', 'Unspecified'] as const;
export const analysisSchema = z.object({ category: z.enum(categories), region: z.enum(regions), summary_en: z.string().min(1).max(4000), summary_my: z.string().min(1).max(4000) });
export function canEdit(roles: readonly string[]) { return roles.includes('admin') || roles.includes('editor'); }
export function canNotify(roles: readonly string[], status: string) { return canEdit(roles) && status === 'approved'; }
export function canonicalUrl(value: string) {
  const url = new URL(value);
  if (url.protocol !== 'https:' && url.protocol !== 'http:') throw new Error('Invalid article URL');
  url.hash = ''; for (const k of [...url.searchParams.keys()]) if (k.startsWith('utm_') || k === 'fbclid') url.searchParams.delete(k);
  url.searchParams.sort(); return url.toString();
}
export function cleanText(value: unknown): string { return typeof value === 'string' ? value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim() : ''; }
const rssItem = z.object({ title: z.union([z.string(),z.number()]).optional(), link: z.string().optional(), description: z.string().optional(), 'content:encoded': z.string().optional(), pubDate: z.string().optional() }).passthrough();
export function parseFeed(xml: string, connector: string) {
  const raw: unknown = new XMLParser({ ignoreAttributes: false, processEntities: false, trimValues: true }).parse(xml);
  const root = z.object({ rss: z.object({ channel: z.object({ item: z.unknown().optional() }) }) }).safeParse(raw);
  if (!root.success) throw new Error('Source did not return a supported RSS feed');
  const data = root.data.rss.channel.item;
  const items = Array.isArray(data) ? data : data ? [data] : [];
  return items.flatMap(item => {
    const parsed = rssItem.safeParse(item); if (!parsed.success) return [];
    const x = parsed.data; const title = cleanText(String(x.title ?? '')); const content = cleanText(x['content:encoded'] || x.description || '');
    if (!title || !x.link || (connector === 'bbc' && !/myanmar|burma|burmese/i.test(title+' '+content))) return [];
    try { const url=canonicalUrl(x.link); const published=x.pubDate ? new Date(x.pubDate) : null;
      return [{title,content:content.slice(0,20000),url,published_at:published && Number.isFinite(published.getTime()) ? published.toISOString() : null}];
    } catch { return []; }
  }).slice(0,20);
}
export const locationPoints = [
 { name:'Sagaing',lat:22.0,lon:95.7 },{name:'Mandalay',lat:21.98,lon:96.08},{name:'Yangon',lat:16.86,lon:96.2},
 {name:'Rakhine',lat:20.15,lon:93.0},{name:'Shan',lat:21.3,lon:98.0},{name:'Kachin',lat:25.38,lon:97.4},
 {name:'Chin',lat:22.65,lon:93.6},{name:'Kayin',lat:16.9,lon:97.6},{name:'Kayah',lat:19.7,lon:97.2},
 {name:'Mon',lat:16.3,lon:97.6},{name:'Magway',lat:20.15,lon:94.9},{name:'Bago',lat:18.1,lon:96.5},
 {name:'Ayeyarwady',lat:16.8,lon:95.0},{name:'Tanintharyi',lat:12.0,lon:98.8},{name:'Naypyidaw',lat:19.76,lon:96.08},
];
export function pageHead(title:string,description:string) { return {meta:[{title:`${title} · Mizzima Intelligence`},{name:'description',content:description},{property:'og:title',content:`${title} · Mizzima Intelligence`},{property:'og:description',content:description},{property:'og:type',content:'website'},{name:'twitter:card',content:'summary_large_image'}]}; }
