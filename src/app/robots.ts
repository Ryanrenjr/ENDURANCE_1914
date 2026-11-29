import type { MetadataRoute } from 'next';
import { site } from '@/lib/site-metadata';
export const dynamic = 'force-static';
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent:'*', ...(site.index ? {allow:'/'} : {disallow:'/'}) }, ...(site.origin ? {sitemap:`${site.origin}/sitemap.xml`} : {}) };
}
