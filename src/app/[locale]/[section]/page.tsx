import { notFound } from 'next/navigation';
import { isLocale, pages } from '@/lib/i18n';
import { Foundation } from '@/components/layout/foundation';
export async function generateMetadata({ params }: { params: Promise<{ locale: string; section: string }> }) {
  const { locale, section } = await params;
  if (section !== 'story') return {};
  const title = locale === 'zh' ? '冰封之路 — 八章交互纪录片 · ENDURANCE 1914' : 'ENDURANCE 1914 — An eight-chapter interactive documentary';
  const description = locale === 'zh' ? '从坚忍号驶向南方，到 28 人生还与百年后的沉船重逢。真实摄影、地理地图与原创历史叙事。' : 'From the voyage south to the return of twenty-eight people and the rediscovery of Endurance. Real photography, geography and original historical storytelling.';
  return { title, description, openGraph: { title, description, type: 'website' }, twitter: { card: 'summary', title, description } };
}
export function generateStaticParams() { return pages.map((section) => ({ section })); }
export const dynamicParams = false;
export default async function Page({ params }: { params: Promise<{ locale: string; section: string }> }) { const { locale, section } = await params; if (!isLocale(locale)) notFound(); const page = pages.find((value) => value === section); if (!page) notFound(); return <Foundation locale={locale} section={page} />; }
