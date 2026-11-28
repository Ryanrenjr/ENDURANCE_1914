import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { Foundation } from '@/components/layout/foundation';
export default async function Home({ params }: { params: Promise<{ locale: string }> }) { const { locale } = await params; if (!isLocale(locale)) notFound(); return <Foundation locale={locale} />; }
