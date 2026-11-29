import type { MetadataRoute } from 'next';
import { site } from '@/lib/site-metadata';
export const dynamic = 'force-static';
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.origin) return [];
  return ['en','zh'].flatMap(locale => ['','story/','explore/','science/','archive/','about/'].map(section => ({url:`${site.origin}/${locale}/${section}`,alternates:{languages:{en:`${site.origin}/en/${section}`,zh:`${site.origin}/zh/${section}`}}})));
}
