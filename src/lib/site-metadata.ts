import type { Metadata } from 'next';
import type { Locale } from '@/types/expedition';
import { resolveSiteOrigin } from './site-origin';
export const site = resolveSiteOrigin({ SITE_URL:process.env.SITE_URL, VERCEL_ENV:process.env.VERCEL_ENV, VERCEL_URL:process.env.VERCEL_URL, SITE_INDEXING:process.env.SITE_INDEXING });
export const configuredSite = site.origin;
export const metadataBase = new URL(site.origin ?? 'http://localhost:3000');
const titles = {
  home: {zh:'冰封之路 · ENDURANCE 1914',en:'ENDURANCE 1914 — An Antarctic expedition'},
  story: {zh:'冰封之路 — 十二章交互纪录片',en:'ENDURANCE 1914 — A twelve-chapter interactive documentary'},
  explore:{zh:'远征地图 · 冰封之路',en:'Expedition atlas — ENDURANCE 1914'},
  science:{zh:'冰与海洋 · 冰封之路',en:'Ice and ocean — ENDURANCE 1914'},
  archive:{zh:'历史影像档案 · 冰封之路',en:'Photographic archive — ENDURANCE 1914'},
  about:{zh:'故事与证据 · 冰封之路',en:'Story and evidence — ENDURANCE 1914'},
};
export function siteMetadata(locale: Locale, section: keyof typeof titles = 'home'): Metadata {
  const title=titles[section][locale], description=locale==='zh'?'从横贯南极的梦想，到28人全部生还。以真实摄影、现代地形地图与十二章互动叙事，走进1914—1916年的坚忍号远征。':'A continental crossing became a struggle to bring twenty-eight people home. Real photography, modern relief maps and twelve interactive chapters tell the Endurance expedition of 1914–1916.';
  const suffix=section==='home'?'':`${section}/`,image=`/social/og-${locale}.jpg`;
  return {metadataBase,title,description,alternates:site.origin?{canonical:`/${locale}/${suffix}`,languages:{en:`/en/${suffix}`,zh:`/zh/${suffix}`}}:undefined,openGraph:{title,description,type:'website',locale:locale==='zh'?'zh_CN':'en_GB',siteName:'ENDURANCE 1914 · EARTH NOTES',images:[{url:image,width:1200,height:630,alt:locale==='zh'?'冰封之路：28人归来的故事，配现代南极地形参照':'Endurance: twenty-eight people returned, with modern Antarctic relief'}]},twitter:{card:'summary_large_image',title,description,images:[image]},robots:{index:site.index,follow:site.index}};
}
