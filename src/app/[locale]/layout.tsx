import '../globals.css';
export const metadata = { title: 'ENDURANCE 1914 ? EARTH NOTES', icons: { icon: '/icon.svg' } };
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/i18n';
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export const dynamicParams = false;
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) { const { locale } = await params; if (!isLocale(locale)) notFound(); return <html lang={locale === 'zh' ? 'zh-CN' : 'en'} data-scroll-behavior="smooth"><body>{children}</body></html>; }
