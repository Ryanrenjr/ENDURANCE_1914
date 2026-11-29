import '../globals.css';
import { siteMetadata } from '@/lib/site-metadata';
export async function generateMetadata({ params }: { params: Promise<{locale: string}> }) { const {locale}=await params; return {...siteMetadata(locale==='zh'?'zh':'en'),icons:{icon:'/icon.svg'}}; }
import { notFound } from 'next/navigation';
import { isLocale, locales } from '@/lib/i18n';
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }
export const dynamicParams = false;
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) { const { locale } = await params; if (!isLocale(locale)) notFound(); return <html lang={locale === 'zh' ? 'zh-CN' : 'en'} data-scroll-behavior="smooth"><head><link rel="preload" href={locale === 'zh' ? '/fonts/serif-sc.woff2' : '/fonts/serif-latin.woff2'} as="font" type="font/woff2" crossOrigin="anonymous" /></head><body>{children}</body></html>; }
