import { notFound } from 'next/navigation';
import { isLocale, pages } from '@/lib/i18n';
import { Foundation } from '@/components/layout/foundation';
import { siteMetadata } from '@/lib/site-metadata';
export async function generateMetadata({ params }: { params: Promise<{locale:string;section:string}> }) { const {locale,section}=await params; return pages.includes(section as typeof pages[number]) ? siteMetadata(locale==='zh'?'zh':'en',section as typeof pages[number]) : {}; }
export function generateStaticParams() { return pages.map((section) => ({ section })); }
export const dynamicParams = false;
export default async function Page({ params }: { params: Promise<{ locale: string; section: string }> }) { const { locale, section } = await params; if (!isLocale(locale)) notFound(); const page = pages.find((value) => value === section); if (!page) notFound(); return <Foundation locale={locale} section={page} />; }
