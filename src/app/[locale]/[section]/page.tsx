import { notFound } from 'next/navigation';
import { isLocale, pages } from '@/lib/i18n';
import { Foundation } from '@/components/layout/foundation';
export function generateStaticParams() { return pages.map((section) => ({ section })); }
export const dynamicParams = false;
export default async function Page({ params }: { params: Promise<{ locale: string; section: string }> }) { const { locale, section } = await params; if (!isLocale(locale)) notFound(); const page = pages.find((value) => value === section); if (!page) notFound(); return <Foundation locale={locale} section={page} />; }
